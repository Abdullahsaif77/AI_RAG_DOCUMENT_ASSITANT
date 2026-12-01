"use client";

import { useRef, useState } from "react";
import {
  X,
  Upload,
  FileText,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from "lucide-react";

import { useUploadDocumentMutation } from "../../store/api/documentApi"

interface UploadDialogProps {
  open: boolean;
  onClose: () => void;
}

export default function UploadDialog({
  open,
  onClose,
}: UploadDialogProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [uploadDocument, { isLoading }] =
    useUploadDocumentMutation();

  if (!open) return null;

  function handleFileChange(
    event: React.ChangeEvent<HTMLInputElement>
  ) {
    const selectedFile = event.target.files?.[0];

    if (!selectedFile) return;

    setError("");
    setSuccess("");

    if (
      selectedFile.type !== "application/pdf" &&
      !selectedFile.name.toLowerCase().endsWith(".pdf")
    ) {
      setError("Only PDF files are supported.");
      setFile(null);
      return;
    }

    setFile(selectedFile);
  }

  function handleClose() {
    if (isLoading) return;

    setFile(null);
    setError("");
    setSuccess("");

    if (inputRef.current) {
      inputRef.current.value = "";
    }

    onClose();
  }

  async function handleUpload() {
    if (!file) return;

    setError("");
    setSuccess("");

    const formData = new FormData();
    formData.append("file", file);

    try {
      const result = await uploadDocument(formData).unwrap();

      setSuccess(
        `Successfully uploaded ${result.filename} (${result.total_chunks} chunks).`
      );

      setFile(null);

      if (inputRef.current) {
        inputRef.current.value = "";
      }

      // Close after successful upload.
      onClose();
    } catch (err) {
      console.error("Document upload failed:", err);

      const message =
        err && typeof err === "object" && "data" in err
          ? (err.data as { detail?: string })?.detail
          : undefined;

      setError(message || "Upload failed. Please try again.");
    }
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/30 p-4">
      <div
        className="absolute inset-0"
        onClick={handleClose}
      />

      <div className="relative z-10 w-full max-w-[460px] rounded-2xl border border-[#e7e8e3] bg-white p-6 shadow-xl">

        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-lg font-semibold tracking-tight text-[#202522]">
              Upload document
            </h2>

            <p className="mt-1 text-xs text-[#777d79]">
              Add a PDF to your document workspace.
            </p>
          </div>

          <button
            onClick={handleClose}
            disabled={isLoading}
            className="rounded-lg p-2 text-[#777d79] hover:bg-[#f7f7f4] disabled:opacity-40"
            aria-label="Close dialog"
          >
            <X size={18} />
          </button>
        </div>

        <input
          ref={inputRef}
          type="file"
          accept=".pdf,application/pdf"
          onChange={handleFileChange}
          className="hidden"
        />

        <button
          type="button"
          disabled={isLoading}
          onClick={() => inputRef.current?.click()}
          className="mt-6 flex w-full flex-col items-center justify-center rounded-xl border border-dashed border-[#cbd5e2] bg-[#f8fafc] px-5 py-10 text-center transition hover:border-[#4169a8] hover:bg-[#eef2f8] disabled:opacity-50"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-[#4169a8] shadow-sm">
            <Upload size={22} />
          </div>

          <p className="mt-4 text-sm font-semibold text-[#303632]">
            Choose a PDF file
          </p>

          <p className="mt-1 text-xs text-[#929791]">
            Select a document from your computer
          </p>
        </button>

        {error && (
          <div className="mt-4 flex items-center gap-2 text-xs text-[#b45d55]">
            <AlertCircle size={15} />
            {error}
          </div>
        )}

        {success && (
          <div className="mt-4 flex items-center gap-2 text-xs text-[#43866b]">
            <CheckCircle2 size={15} />
            {success}
          </div>
        )}

        {file && (
          <div className="mt-4 flex items-center gap-3 rounded-lg border border-[#e7e8e3] p-3">
            <FileText size={22} className="text-[#4169a8]" />

            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-semibold text-[#303632]">
                {file.name}
              </p>

              <p className="mt-1 text-[10px] text-[#929791]">
                {(file.size / (1024 * 1024)).toFixed(2)} MB
              </p>
            </div>

            <CheckCircle2 size={17} className="text-[#43866b]" />
          </div>
        )}

        <div className="mt-5 rounded-lg bg-[#f7f7f4] p-3">
          <p className="text-[11px] leading-5 text-[#777d79]">
            <strong className="text-[#303632]">Supported format:</strong>{" "}
            PDF. Your document will be processed and indexed before
            you can start asking questions.
          </p>
        </div>

        <div className="mt-5 flex justify-end gap-2">
          <button
            onClick={handleClose}
            disabled={isLoading}
            className="rounded-lg border border-[#e7e8e3] px-4 py-2 text-xs font-medium text-[#626963] hover:bg-[#f7f7f4] disabled:opacity-40"
          >
            Close
          </button>

          <button
            disabled={!file || isLoading}
            onClick={handleUpload}
            className="flex items-center gap-2 rounded-lg bg-[#4169a8] px-4 py-2 text-xs font-medium text-white transition hover:bg-[#34578f] disabled:cursor-not-allowed disabled:opacity-40"
          >
            {isLoading ? (
              <>
                <Loader2 size={14} className="animate-spin" />
                Uploading...
              </>
            ) : (
              "Upload PDF"
            )}
          </button>
        </div>

      </div>
    </div>
  );
}
