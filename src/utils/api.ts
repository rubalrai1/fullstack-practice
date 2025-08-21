import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const api = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:8000", // FastAPI dev server
  }),
  endpoints: (builder) => ({
    health: builder.query<{ status: string; service: string }, void>({
      query: () => "/health",
    }),
  }),
});

export const { useHealthQuery } = api;
