export interface Document {
  id: number;
  filename: string;
  file_size: string;
  total_pages: number;
  status: "processing" | "ready" | "failed";
  uploaded_at: string;
}

export interface DocumentUploadResponse {
  message: string;
  filename: string;
  total_chunks: number;
}
