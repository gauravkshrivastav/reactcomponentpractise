import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const usersApi = createApi({
    baseQuery: fetchBaseQuery({ baseUrl: "https://jsonplaceholder.typicode.com/" }),
    endpoints: (builder) => ({

      FetchUser: builder.query({
        query: (id) => `users`,
      }),

      createUser: builder.mutation({
        query: (user) => ({
          url: "user",
          method: "POST",
          body: user,
        }),
      }),
    }),
  });


  export const {
    useFetchUserQuery,
    useCreateUserMutation
  }  = usersApi;