
import { baseApi } from "./baseApi";
import type { DocumentUploadResponse } from "../../types/document";

export const documentApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    uploadDocument: builder.mutation<
      DocumentUploadResponse,
      FormData
    >({
      query: (body) => ({
        url: "/upload/",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Document"],
    }),

    getDocuments: builder.query<unknown, void>({
      query: () => "/upload/get",
      providesTags: ["Document"],
    }),

    deleteDocument: builder.mutation<void, number>({
      query: (documentId) => ({
        url: `/upload/delete/${documentId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Document"],
    }),
  }),
});

export const {
  useUploadDocumentMutation,
  useGetDocumentsQuery,
  useDeleteDocumentMutation,
} = documentApi;
