import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const baseQuery = fetchBaseQuery({
    baseUrl: import.meta.env.VITE_PUBLIC_SERVER_URI,
    prepareHeaders: (headers) => {
        headers.set("Content-Type", "application/json");
        
        // Get the token from localStorage
        const token = localStorage.getItem("token");
        
        // If we have a token, add the Authorization header
        if (token) {
            headers.set("Authorization", `Bearer ${token}`);
        }
        
        return headers;
    },
});

const baseQueryWithReauth = async (args: any, api: any, extraOptions: any) => {
    let result = await baseQuery(args, api, extraOptions);
    
    if (result.error?.status === 401) {
        // Token expired or invalid, redirect to login
        localStorage.removeItem("token"); // Clear the invalid token
        window.location.href = "/login";
    }
    
    return result;
};

export const api = createApi({
    reducerPath: "api",
    baseQuery: baseQueryWithReauth,
    endpoints: (builder) => ({
        login: builder.mutation({
            query: (credentials) => ({
                url: "/auth/login",
                method: "POST",
                body: credentials,
            }),
            // Store token after successful login
            onQueryStarted: async (_, { queryFulfilled }) => {
                try {
                    const result = await queryFulfilled;
                    // Assuming the response contains a token field
                    if (result.data?.token) {
                        localStorage.setItem("token", result.data.token);
                    }
                } catch (error) {
                    // Handle error if needed
                }
            },
        }),
        
        logout: builder.mutation({
            query: () => ({
                url: "/auth/logout",
                method: "POST",
            }),
            // Clear token on logout
            onQueryStarted: async (_, { queryFulfilled }) => {
                try {
                    await queryFulfilled;
                    localStorage.removeItem("token");
                } catch (error) {
                    // Handle error if needed
                }
            },
        }),
        
        loadUser: builder.query({
            query: () => ({
                url: "/auth/load-user",
                method: "GET",
            }),
        }),

        // DESTINATIONS
        getDestinations: builder.query({
            query: (params) => ({
                url: "/destination/all",
                method: "GET",
                params,
            }),
        }),

        addDestination: builder.mutation({
            query: (destinationData) => ({
                url: `/destination/create`,
                method: "POST",
                body: destinationData,
            }),
        }),
    }),
});

export const {
    useLoginMutation,
    useLogoutMutation,
    useLoadUserQuery,
    useGetDestinationsQuery,
    useAddDestinationMutation
} = api;