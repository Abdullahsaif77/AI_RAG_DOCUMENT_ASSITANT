
"use client";

import { useState } from "react";
import {
  Upload,
  FileText,
  HardDrive,
  Files,
} from "lucide-react";

import AppSidebar from "../../src/components/layout/AppSidebar"
import DocumentList from "../../src/components/documents/DocumentList";
import UploadDialog from "../../src/components/documents/UploadDialog";

import type { Document } from "../../src/types/document"

const initialDocuments: Document[] = [
  {
    id: 1,
    filename: "Research Paper.pdf",
    file_size: "2.4 MB",
    total_pages: 12,
    status: "ready",
    uploaded_at: "Nov 28, 2026",
  },
  {
    id: 2,
    filename: "Business Strategy.pdf",
    file_size: "4.8 MB",
    total_pages: 24,
    status: "ready",
    uploaded_at: "Nov 27, 2026",
  },
  {
    id: 3,
    filename: "Machine Learning.pdf",
    file_size: "3.1 MB",
    total_pages: 38,
    status: "processing",
    uploaded_at: "Nov 26, 2026",
  },
];

export default function DocumentsPage() {
  const [documents, setDocuments] = useState(initialDocuments);
  const [uploadOpen, setUploadOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  function handleDelete(id: number) {
    const confirmed = window.confirm(
      "Are you sure you want to remove this document?"
    );

    if (!confirmed) return;

    setDocuments((current) =>
      current.filter((document) => document.id !== id)
    );
  }

  function handleOpen(id: number) {
    console.log("Selected document:", id);
    // Conversation navigation will be implemented next.
  }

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
                {documents.length}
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
                {documents.filter((d) => d.status === "ready").length}
              </p>
            </div>

            <div className="rounded-xl border border-[#e7e8e3] bg-white p-4">
              <div className="flex items-center justify-between">
                <p className="text-xs text-[#777d79]">
                  Total storage
                </p>
                <HardDrive size={17} className="text-[#4169a8]" />
              </div>

              <p className="mt-3 text-2xl font-semibold text-[#202522]">
                {documents.reduce((total, doc) => {
                  return total + Number.parseFloat(doc.file_size);
                }, 0).toFixed(1)}{" "}
                <span className="text-sm font-normal text-[#929791]">
                  MB
                </span>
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
                  {documents.length} documents in your library
                </p>
              </div>
            </div>

            <DocumentList
              documents={documents}
              onOpen={handleOpen}
              onDelete={handleDelete}
            />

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
