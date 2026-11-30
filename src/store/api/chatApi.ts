import { baseApi } from "./baseApi";
import type {
  ChatMessage,
  ChatRequest,
  ChatResponse,
} from "../../types/chat";

export const chatApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getMessages: builder.query<ChatMessage[], number>({
      query: (conversationId) =>
        `/chats/${conversationId}/messages/`,
      providesTags: ["Message"],
    }),

    sendMessage: builder.mutation<ChatResponse, {
      conversationId: number;
      body: ChatRequest;
    }>({
      query: ({ conversationId, body }) => ({
        url: `/chats/${conversationId}/messages/`,
        method: "POST",
        body,
      }),
      invalidatesTags: ["Message"],
    }),
  }),
});

export const {
  useGetMessagesQuery,
  useSendMessageMutation,
} = chatApi;
