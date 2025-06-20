import { getUserByToken, isTokenExpired, refreshToken } from "../../utils/TokenUtils";
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const checkToken = createAsyncThunk(
    'auth/checkToken',
    async (_, { rejectWithValue, dispatch, getState }) => {
        const state = getState();
        const token = state.auth.token;
        if(token){
            if(isTokenExpired(token)){
                console.log("Token expired, attempting to refresh...");
                try{
                    const refreshedToken = await refreshToken(); // now returns token
                    dispatch(login({ token: refreshedToken, user: null })); // temporarily set token
                    if(refreshedToken && !isTokenExpired(refreshedToken)){
                        console.log("Token refreshed successfully.");
                        const userData = await getUserByToken(refreshedToken);
                        console.log("User data fetched after token refresh:", userData);
                        return { user: userData?.data?.data, auth: true };
                    }else{
                        console.error("Failed to refresh token or token still invalid.");
                        return rejectWithValue('Failed to refresh token or token still invalid.');
                    }
                }catch(error){
                    console.error("Error refreshing token:", error);
                    return rejectWithValue('Error refreshing token.');
                }
            }else{
                const userData = await getUserByToken(token);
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
        auth: false,
        token: null,
        user: null,
        loading: false,
        error: null,
    },
    reducers: {
        login: (state, action) => {
            state.token = action.payload.token;
            state.user = action.payload.user;
            state.auth = true;
        },
        logout: (state) => {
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