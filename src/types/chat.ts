export interface ChatMessage {
  id: number;
  conversation_id: number;
  role: "user" | "assistant";
  content: string;
  created_at: string;

  sources?: {
    document_name: string;
    page_number: number;
    excerpt: string;
  }[];
}

export interface ChatRequest {
  conversation_id: number;
  document_id: number;
  content: string;
}

export interface ChatResponse {
  conversation_id: number;
  answer: string;
}

export interface Conversation {
  id: number;
  title: string;
  created_at: string;
}

export interface ConversationCreate {
  title: string;
}
