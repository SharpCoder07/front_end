import { getUserByToken, isTokenExpired, refreshToken } from "../../utils/TokenUtils";
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const checkToken = createAsyncThunk(
    'auth/checkToken',
    async (_, { rejectWithValue, dispatch, getState }) => {
        const state = getState();
        const token = state.auth.token;
        console.log("Checking token:", token);
        if(token && typeof token !== 'undefined' && token !== null && token !== 'null' && token !== 'undefined'){
            if(isTokenExpired(token)){
                console.log("Token expired, attempting to refresh...");
                try{
                    const refreshedToken = await refreshToken(); // now returns token
                    dispatch(login({ token: refreshedToken, user: null })); // temporarily set token
                    if(refreshedToken && !isTokenExpired(refreshedToken)){
                        dispatch(login({ token: refreshedToken, user: null }));
                        const userData = await getUserByToken(refreshedToken);
                        return { user: userData?.data?.data, auth: true };
                    }else{
                        console.error("Failed to refresh token or token still invalid.");
                        dispatch(logout()); // ✅ Force logout on error
                        return rejectWithValue('Failed to refresh token or token still invalid.');
                    }
                }catch(error){
                    console.error("Error refreshing token:", error);
                    dispatch(logout()); // ✅ Force logout on error
                    return rejectWithValue('Error refreshing token.');
                }
            }else{
                try {
                    const userData = await getUserByToken(token);
                    
                    return { user: userData?.data?.data, auth: true };
                } catch (err) {
                    console.error("Error verifying token:", err);
                    dispatch(logout());
                    return rejectWithValue('Invalid token.');
                }
            }
        }else{
            console.error("Unauthorized.");
            dispatch(logout()); // ✅ Force logout on error
            return rejectWithValue('Unauthorized.');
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
            return {
                token: action.payload.token,
                user: action.payload.user,
                auth: true,
                loading: false,
                error: null,
            }
        },
        logout: (state) => {
            state.user = null;
            state.token = null;
            state.auth = false;
            state.error = null;
        },
        clearError: (state) => {
            state.error = null;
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

export const { login, logout, clearError} = authSlice.actions;
export default authSlice.reducer;