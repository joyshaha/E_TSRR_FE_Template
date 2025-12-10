import { apiSlice } from "../api/apiSlice";
import { register, login, logout } from "../auth/authSlice";
// import {handleApiError} from "../../utils/errorHandler";
// import router from "../../routes";
// import { toast } from "react-toastify";

export const authApi = apiSlice.injectEndpoints({
    tagTypes: [],
    endpoints: (builder) => ({
        register: builder.mutation({
            query: (body) => ({
                url: "/auth/register",
                method: "POST",
                body,
            }),
            async onQueryStarted(args, { dispatch, queryFulfilled }) {
                try {
                    const result = await queryFulfilled;
                    console.log("Register result", result);
                    // save the token in the local storage
                    localStorage.setItem("auth", JSON.stringify(result.data));
                    // dispatch the logIn action with the data
                    dispatch(register({ token: result.data.accessToken, user: result.data.user, refreshToken: result.data.refreshToken }));
                    // save the token in the redux store
                    // dispatch(authApi.endpoints.register.initiate(body));
                    // // save the token in the session storage
                    // sessionStorage.setItem("auth", JSON.stringify(result.data));
                    // save the token in the cookie
                    // document.cookie = "auth=" + JSON.stringify(result.data) + "; path=/";
                } catch (error) {
                    console.log("Register error", error);
                }
            },
        }),
        login: builder.mutation({
            query: (body) => ({
                url: "/auth/login",
                method: "POST",
                body,
            }),
            async onQueryStarted(args, { dispatch, queryFulfilled }) {
                try {
                    const result = await queryFulfilled;
                    console.log("Login result", result);
                    // save the token in the local storage
                    localStorage.setItem("auth", JSON.stringify(result.data));
                    // dispatch the logIn action with the data
                    dispatch(login({ token: result.data.accessToken, user: result.data.user, refreshToken: result.data.user.refreshToken }));
                    // save the token in the redux store
                    // dispatch(authApi.endpoints.register.initiate(body));
                    // // save the token in the session storage
                    // sessionStorage.setItem("auth", JSON.stringify(result.data));
                    // save the token in the cookie
                    // document.cookie = "auth=" + JSON.stringify(result.data) + "; path=/";
                } catch (error) {
                    console.log("Login error", error);
                    // // force redirect to login page (resolve boundary error)
                    // if (error.error.status === "FETCH_ERROR") {
                    //     console.log("Fetch error");
                    //     window.location.href = "/login";
                    // }
                    // // Solution 1: Centralized Error Handler Utility
                    // handleApiError(error, {
                    //     onNetworkError: () => {
                    //         console.log("Network error");
                    //         // Redirect to offline page or show retry
                    //         window.location.href = "/login";
                    //     },
                    //     onUnauthorized: () => {
                    //         console.log("Unauthorized error");
                    //         // Clear any stale auth data
                    //         localStorage.removeItem("auth");
                    //     }
                    // });
                }
            },  
        }),
        logout: builder.mutation({
            query: () => ({
                url: "/auth/logout",
                method: "POST",
            }),
            async onQueryStarted(args, { dispatch, queryFulfilled }) {
                try {
                    const result = await queryFulfilled;
                    console.log("Logout result", result);
                    if (result.data) {
                        // remove the token from the redux store
                        dispatch(logout());
                        // remove the token from the local storage
                        localStorage.removeItem("auth");
                        // remove theme
                        localStorage.removeItem("theme");
                        
                    }
                } catch (error) {
                    console.log("Logout error", error);
                }
            },
        }),
        refreshToken: builder.mutation({
            query: (credentials) => ({
                url: "/auth/refresh",
                method: "POST",
                body: credentials,
            }),
            async onQueryStarted(args, { dispatch, queryFulfilled }) {
                try {
                    const result = await queryFulfilled;
                    console.log("Refresh token result", result);
                    // save the token in the local storage
                    // localStorage.setItem("auth", JSON.stringify(result.data));
                    // save the token in the redux store
                    // dispatch(login({ token: result.data.accessToken, user: result.data.user }));
                } catch (error) {
                    console.log("Refresh token error", error);
                }
            },
        }),
        // get me
        getMe: builder.query({
            query: () => ({
                url: "/me",
                method: "GET",
            }),
            async onQueryStarted(args, { dispatch, queryFulfilled }) {
                try {
                    const result = await queryFulfilled;
                    console.log("Get me result", result.data);
                    // // get the token from the local storage
                    // const token = JSON.parse(localStorage.getItem("auth")).accessToken;
                    // // save the token in the redux store
                    // dispatch(login({ token: token, user: result.data.user, refreshToken: result.data?.user?.refreshToken }));
                } catch (error) {
                    console.log("Get me error", error);
                }
            },
        }),
    }),
});

export const { useRegisterMutation, useLoginMutation, useLogoutMutation, useRefreshTokenMutation, useGetMeQuery } = authApi;
