import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { login, logout } from "../auth/authSlice";
import { toast } from "react-toastify";
import router from "../../routes";
import { handleApiError } from "../../utils/errorHandler";


const baseQuery = fetchBaseQuery({
    // Base URL for the API
    baseUrl: import.meta.env.VITE_API_URL,
    // Headers for the API
    prepareHeaders: async (headers, { getState, endpoint }) => {
        // console.log(headers);
        // console.log(getState().auth.token);
        // console.log(endpoint);
        // Get the token from the store
        let token = getState().auth.token
        // Fallback to localStorage if token not in Redux store
        if (!token) {
            const auth = localStorage.getItem("auth");
            if (auth) {
                token = JSON.parse(auth).accessToken;
            }
        }
        if (token) {
            headers.set("Authorization", `Bearer ${token}`);
        }
        return headers;
    },
    // Credentials for the API
    // credentials: "include",
    timeout: 30000,
    headers: {
        "Content-Type": "application/json",
        "Cache-Control": "no-cache, no-store, must-revalidate",
        Pragma: "no-cache",
        Expires: "0",
    },
});

const baseQueryWithReauth = async (args, api, extraOptions) => {
    let result = await baseQuery(args, api, extraOptions);
    // console.log("result baseQueryWithReauth apiSlice", result);

    // Solution 3: Global Error Handler in apiSlice
    // Global error logging
    if (result.error) {
        console.error('API Error:', {
            endpoint: args.url,
            status: result.error.status,
            data: result.error.data
        });
    }
    
    // If we get a 401, try to refresh the token
    if (result.error && result.error.status === 401) {
        // console.log("401 error - attempting token refresh");
        // console.log("api.getState().auth", api.getState().auth);
        const refreshToken = api.getState().auth.refreshToken;
        // console.log("refreshToken", refreshToken);
        if (refreshToken) {
            // Try to refresh the token
            const refreshResult = await baseQuery(
                {
                    url: "/auth/refresh",
                    method: "POST",
                    body: { refreshToken }
                },
                api,
                extraOptions
            );
            
            if (refreshResult.data) {
                // Store the new tokens
                const user = api.getState().auth.user;
                const updatedAuth = {
                    accessToken: refreshResult.data.accessToken,
                    user: user,
                    refreshToken: refreshResult.data.refreshToken
                };
                console.log("updatedAuth", updatedAuth);
                
                api.dispatch(login({
                    token: refreshResult.data.accessToken,
                    user: user,
                    refreshToken: refreshResult.data.refreshToken
                }));
                localStorage.setItem("auth", JSON.stringify(updatedAuth));
                
                // Retry the original request with new token
                result = await baseQuery(args, api, extraOptions);
            } else {
                // Refresh failed - logout and redirect
                api.dispatch(logout());
                localStorage.removeItem("auth");
                toast.error('Session expired. Please login again.');
                router.navigate("/login");
            }
        } else {
            // No refresh token - logout and redirect
            api.dispatch(logout());
            localStorage.removeItem("auth");
            toast.error('Please login to continue.');
            router.navigate("/login");
        }
    }

    // Handle other common errors globally
    // if (result.error?.status === 403) {
    //     toast.error('Access denied');
    //     router.navigate("/forbidden");
    // }
    
    // if (result.error?.status === 500) {
    //     toast.error('Server error. Please try again later.');
    //     router.navigate("/server-error");
    // }
    
    if (result.error?.status === 'FETCH_ERROR') {
        console.log("result.error", result.error);
        toast.error('Network error. Please check your connection.');
        // alert("Network error. Please check your connection.");
        router.navigate("/");
    }
    // Handle with error handler function
    if (result.error) {
        let error = handleApiError(result.error, { showToast: false });
        console.log("error", error);
        if (error.type) {
            api.dispatch(logout());
            localStorage.removeItem("auth");
            localStorage.removeItem("theme");
            toast.error(error.message);
            router.navigate("/");
        }
    }
    
    return result;
};

export const apiSlice = createApi({
    reducerPath: "api",
    baseQuery: baseQueryWithReauth,
    tagTypes: [],
    endpoints: (builder) => ({}),
});