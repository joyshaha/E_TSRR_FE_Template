import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    token: undefined,
    user: undefined,
    refreshToken: undefined,
};

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        // using the authApi endpoints to update the state 
        register: (state, action) => {
            state.token = action.payload.token;
            state.user = action.payload.user;
            state.refreshToken = action.payload.refreshToken;
        },
        // (persistent authentication in redux store)
        login: (state, action) => {
            state.token = action.payload.token;
            state.user = action.payload.user;
            state.refreshToken = action.payload.refreshToken;
        },
        logout: (state) => {
            state.token = undefined;
            state.user = undefined;
            state.refreshToken = undefined;
        },
    }
});

export const { register, login, logout } = authSlice.actions;
export default authSlice.reducer;
