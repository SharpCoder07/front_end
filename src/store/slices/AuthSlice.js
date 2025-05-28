import { getUser, isTokenExpired, refreshToken } from "../../utils/TokenUtils";
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const checkToken = createAsyncThunk(
    'auth/checkToken',
    async (_, { rejectWithValue }) => {
        const token = localStorage.getItem('_token');
        if(token){
            if(isTokenExpired(token)){
                console.log("Token expired, attempting to refresh...");
                try{
                    await refreshToken();
                    const refreshedToken = localStorage.getItem('_token');
                    if(refreshedToken && !isTokenExpired(refreshedToken)){
                        console.log("Token refreshed successfully.");
                        const userData = await getUser();
                        return { user: userData, auth: true };
                    }else{
                        console.error("Failed to refresh token or token still invalid.");
                        return rejectWithValue('Failed to refresh token or token still invalid.');
                    }
                }catch(error){
                    console.error("Error refreshing token:", error);
                    return rejectWithValue('Error refreshing token.');
                }
            }else{
                const userData = await getUser();
                return { user: userData?.data?.data, auth: true };
            }
        }else{
            console.error("No token found.");
            return rejectWithValue('No token found.');
        }
    }
);

const authSlice = createSlice({
    name: 'auth',
    initialState:{
        auth: !!localStorage.getItem('_token'),
        token: localStorage.getItem('_token') || null,
        user: null,
        loading: false,
        error: null,
    },
    reducers: {
        login: (state, action) => {
            localStorage.setItem('_token', action.payload.token);
            state.token = action.payload.token;
            state.user = action.payload.user;
            state.auth = true;
        },
        logout: (state) => {
            localStorage.removeItem('_token');
            state.user = null;
            state.token = null;
            state.auth = false;
        }   
    },
    extraReducers: (builder) => {
        builder
            .addCase(checkToken.pending, (state) => {
                state.loading = true;
            })
            .addCase(checkToken.fulfilled, (state, action) => {
                state.loading = false;
                state.user = action.payload.user;
                state.auth = action.payload.auth;
                state.token = localStorage.getItem('_token');
            })
            .addCase(checkToken.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
                state.auth = false;
                state.user = null; 
            })
    }
})

export const { login, logout } = authSlice.actions;
export default authSlice.reducer;