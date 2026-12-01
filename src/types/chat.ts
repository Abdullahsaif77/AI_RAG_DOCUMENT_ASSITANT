
export interface Conversation {
  id: number;
  title: string;
  document_id: number;
  created_at: string;
}

export interface ConversationCreate {
  document_id: number;
}

export interface ChatMessage {
  id: number;
  conversation_id: number;
  role: "user" | "assistant";
  content: string;
  created_at: string;
}

export interface ChatRequest {
  content: string;
}
