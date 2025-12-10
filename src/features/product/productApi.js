import { apiSlice } from "../api/apiSlice";

export const productApi = apiSlice.injectEndpoints({
    name: "productApi",
    reducerPath: "productApi",
    tagTypes: ["Products", "Product"],
    endpoints: (builder) => ({
        getProducts: builder.query({
            query: () => "/products",
            keepUnusedDataFor: 5,
            providesTags: ["Products"],
        }),
        getProductsById: builder.query({
            query: (id) => `/products/${id}`,
            providesTags: (result, error, arg) => [{ type: "Product", id: arg }],
        }),
        getProductsBySearch: builder.query({
            query: (search) => `/products?search=${search}`,
            providesTags: ["Products"],
        }),
        addProduct: builder.mutation({
            query: (product) => ({
                url: "/products",
                method: "POST",
                body: product,
            }),
            invalidatesTags: ["Products"],
        }),
        updateProduct: builder.mutation({
            query: (product) => ({
                url: `/products/${product.id}`,
                method: "PUT",
                body: product,
            }),
            // invalidatesTags: (result, error, arg) => [{ type: "Product", id: arg.id }],
            invalidatesTags: ["Products"],
        }),
        deleteProduct: builder.mutation({
            query: (id) => ({
                url: `/products/${id}`,
                method: "DELETE",
            }),
            invalidatesTags: ["Products"],
        }),
    }),
});

export const { 
    useGetProductsQuery, 
    useGetProductsByIdQuery, 
    useGetProductsBySearchQuery, 
    useAddProductMutation, 
    useUpdateProductMutation, 
    useDeleteProductMutation 
} = productApi;