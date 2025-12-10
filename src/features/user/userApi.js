import { apiSlice } from "../api/apiSlice";

export const userApi = apiSlice.injectEndpoints({
    name: "userApi",
    tagTypes: [ "users", "user" ],
    endpoints: (builder) => ({
        getUsers: builder.query({
            query: () => ({
                url: `/users`,
                method: "GET",
            }),
            providesTags: [ "users" ],
        }),
        getUserById: builder.query({
            query: (id) => ({
                url: `/users/${id}`,
                method: "GET",
            }),
            providesTags: [ "user" ],
        }),
        createUser: builder.mutation({
            query: (user) => ({
                url: `/users`,
                method: "POST",
                body: user,
            }),
            invalidatesTags: [ "users" ],
        }),
        updateUser: builder.mutation({
            query: (user) => ({
                url: `/users/${user.id}`,
                method: "PUT",
                body: user,
            }),
            invalidatesTags: [ "users" ],
        }),
        deleteUser: builder.mutation({
            query: (id) => ({
                url: `/users/${id}`,
                method: "DELETE",
            }),
            invalidatesTags: [ "users" ],
        }),
    }),
});

export const { 
    useGetUsersQuery, 
    useGetUserByIdQuery, 
    useCreateUserMutation, 
    useUpdateUserMutation, 
    useDeleteUserMutation 
} = userApi;
