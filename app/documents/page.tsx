
"use client";

import { useState } from "react";
import {
  Upload,
  FileText,
  HardDrive,
  Files,
  Loader2,
  RefreshCw,
} from "lucide-react";

import AppSidebar from "../../src/components/layout/AppSidebar";
import DocumentList from "../../src/components/documents/DocumentList";
import UploadDialog from "../../src/components/documents/UploadDialog";

import { useRouter } from "next/navigation";
import { useCreateConversationMutation } from "../../src/store/api/chatApi";

import type { Document } from "../../src/types/document"
import {
  useGetDocumentsQuery,
  useDeleteDocumentMutation,
} from "../../src/store/api/documentApi"

export default function DocumentsPage() {
  const [uploadOpen, setUploadOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  const router = useRouter();

const [
  createConversation,
  { isLoading: isCreatingConversation },
] = useCreateConversationMutation();

const [conversationError, setConversationError] = useState("");
  

  const {
    data,
    isLoading,
    isError,
    refetch,
  } = useGetDocumentsQuery();

  const [deleteDocument, { isLoading: isDeleting }] =
    useDeleteDocumentMutation();

  // Convert the backend response into the format used by DocumentList.
  const documents: Document[] = (data?.documents ?? []).map((doc) => ({
    id: doc.id,
    filename: doc.filename,
    file_size: "—",
    total_pages: doc.total_pages,
    status: doc.total_chunks > 0 ? "ready" : "processing",
    uploaded_at: new Date(doc.created_at).toLocaleDateString(),
  }));

  async function handleDelete(id: number) {
    const confirmed = window.confirm(
      "Are you sure you want to remove this document?"
    );

    if (!confirmed) return;

    setDeleteError("");

    try {
      await deleteDocument(id).unwrap();
    } catch (error) {
      console.error("Document deletion failed:", error);
      setDeleteError("Could not delete this document. Please try again.");
    }
  }

  async function handleOpen(id: number) {
  if (isCreatingConversation) return;

  setConversationError("");

  try {
    const conversation = await createConversation({
      document_id: id,
    }).unwrap();

    router.push(`/chat/${conversation.id}`);
  } catch (error) {
    console.error("Conversation creation failed:", error);
    setConversationError(
      "Could not start a conversation. Please try again."
    );
  }
}

  const indexedDocuments = documents.filter(
    (document) => document.status === "ready"
  ).length;

  const totalPages = documents.reduce(
    (total, document) => total + document.total_pages,
    0
  );

  return (
    <div className="flex h-dvh overflow-hidden bg-[#f7f7f4]">

      {/* Mobile sidebar */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="absolute inset-0 bg-black/30"
            onClick={() => setSidebarOpen(false)}
          />

          <div className="relative z-10">
            <AppSidebar onClose={() => setSidebarOpen(false)} />
          </div>
        </div>
      )}

      {/* Desktop sidebar */}
      <div className="hidden lg:block">
        <AppSidebar onClose={() => {}} />
      </div>

      {/* Main content */}
      <main className="min-w-0 flex-1 overflow-y-auto">

        {/* Header */}
        <header className="flex h-16 items-center justify-between border-b border-[#e7e8e3] bg-white px-5 sm:px-8">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg p-2 text-[#626963] hover:bg-[#f7f7f4] lg:hidden"
              aria-label="Open sidebar"
            >
              <Files size={19} />
            </button>

            <h1 className="text-sm font-semibold text-[#303632]">
              My Documents
            </h1>
          </div>

          <button
            onClick={() => setUploadOpen(true)}
            className="flex items-center gap-2 rounded-lg bg-[#4169a8] px-3 py-2.5 text-xs font-medium text-white transition hover:bg-[#34578f]"
          >
            <Upload size={15} />
            Upload PDF
          </button>
        </header>

        <div className="mx-auto max-w-[1200px] px-5 py-8 sm:px-8 sm:py-10">

          {/* Page introduction */}
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4169a8]">
              YOUR WORKSPACE
            </p>

            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#202522] sm:text-3xl">
              Your documents
            </h2>

            <p className="mt-2 max-w-lg text-sm leading-6 text-[#777d79]">
              Manage your uploaded PDFs and continue exploring
              information through AI-powered conversations.
            </p>
          </div>

          {/* Statistics */}
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">

            <div className="rounded-xl border border-[#e7e8e3] bg-white p-4">
              <div className="flex items-center justify-between">
                <p className="text-xs text-[#777d79]">
                  Total documents
                </p>
                <Files size={17} className="text-[#4169a8]" />
              </div>

              <p className="mt-3 text-2xl font-semibold text-[#202522]">
                {isLoading ? "—" : documents.length}
              </p>
            </div>

            <div className="rounded-xl border border-[#e7e8e3] bg-white p-4">
              <div className="flex items-center justify-between">
                <p className="text-xs text-[#777d79]">
                  Indexed documents
                </p>
                <FileText size={17} className="text-[#43866b]" />
              </div>

              <p className="mt-3 text-2xl font-semibold text-[#202522]">
                {isLoading ? "—" : indexedDocuments}
              </p>
            </div>

            <div className="rounded-xl border border-[#e7e8e3] bg-white p-4">
              <div className="flex items-center justify-between">
                <p className="text-xs text-[#777d79]">
                  Total pages
                </p>
                <HardDrive size={17} className="text-[#4169a8]" />
              </div>

              <p className="mt-3 text-2xl font-semibold text-[#202522]">
                {isLoading ? "—" : totalPages}
              </p>
            </div>

          </div>

          {/* Document collection */}
          <section className="mt-10">

            <div className="mb-5 flex items-center justify-between">
              <div>
                <h3 className="text-sm font-semibold text-[#303632]">
                  All documents
                </h3>

                <p className="mt-1 text-xs text-[#929791]">
                  {isLoading ? "Loading documents..." : `${documents.length} documents in your library`}
                </p>
              </div>
            </div>

            {isLoading && (
              <div className="flex items-center justify-center gap-2 rounded-xl border border-[#e7e8e3] bg-white py-14 text-sm text-[#777d79]">
                <Loader2 size={18} className="animate-spin" />
                Loading your documents...
              </div>
            )}

            {isError && (
              <div className="rounded-xl border border-red-200 bg-white p-6 text-center">
                <p className="text-sm text-red-700">
                  Could not load your documents.
                </p>

                <button
                  onClick={() => refetch()}
                  className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-[#4169a8] hover:underline"
                >
                  <RefreshCw size={15} />
                  Try again
                </button>
              </div>
            )}

            {conversationError && (
  <p className="mb-3 text-sm text-red-600">
    {conversationError}
  </p>
)}

{isCreatingConversation && (
  <p className="mb-3 text-xs text-[#777d79]">
    Creating your conversation...
  </p>
)}

            {!isLoading && !isError && (
              <DocumentList
                documents={documents}
                onOpen={handleOpen}
                onDelete={handleDelete}
              />
            )}

            {deleteError && (
              <p className="mt-3 text-sm text-red-600">
                {deleteError}
              </p>
            )}

            {isDeleting && (
              <p className="mt-3 text-xs text-[#777d79]">
                Deleting document...
              </p>
            )}

          </section>
        </div>
      </main>

      <UploadDialog
        open={uploadOpen}
        onClose={() => setUploadOpen(false)}
      />

    </div>
  );
}
