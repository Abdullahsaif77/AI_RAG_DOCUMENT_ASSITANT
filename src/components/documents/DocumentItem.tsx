
import {
  FileText,
  MoreHorizontal,
  MessageSquare,
  Trash2,
  CalendarDays,
} from "lucide-react";

import type { Document } from "../../types/document"

interface DocumentItemProps {
  document: Document;
  onOpen: (id: number) => void;
  onDelete: (id: number) => void;
}

export default function DocumentItem({
  document,
  onOpen,
  onDelete,
}: DocumentItemProps) {
  const statusStyles = {
    ready: "bg-[#edf5ef] text-[#43866b]",
    processing: "bg-[#fff5e5] text-[#a87527]",
    failed: "bg-[#fceeed] text-[#b45d55]",
  };

  return (
    <div className="group rounded-xl border border-[#e7e8e3] bg-white p-4 transition hover:border-[#cbd5e2] hover:shadow-sm">

      <div className="flex items-start justify-between">
        <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#eef2f8]">
          <FileText size={21} className="text-[#4169a8]" />
        </div>

        <button
          onClick={() => onDelete(document.id)}
          aria-label={`Delete ${document.filename}`}
          className="rounded-lg p-2 text-[#929791] opacity-100 transition hover:bg-[#fceeed] hover:text-[#b45d55] sm:opacity-0 sm:group-hover:opacity-100"
        >
          <Trash2 size={16} />
        </button>
      </div>

      <h3 className="mt-4 truncate text-sm font-semibold text-[#303632]">
        {document.filename}
      </h3>

      <div className="mt-2 flex flex-wrap items-center gap-2 text-[11px] text-[#929791]">
        <span>PDF</span>
        <span>·</span>
        <span>{document.file_size}</span>
        <span>·</span>
        <span>{document.total_pages} pages</span>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <span
          className={`rounded-full px-2.5 py-1 text-[10px] font-medium capitalize ${statusStyles[document.status]}`}
        >
          {document.status === "ready"
            ? "Indexed"
            : document.status}
        </span>

        <span className="flex items-center gap-1 text-[10px] text-[#929791]">
          <CalendarDays size={12} />
          {document.uploaded_at}
        </span>
      </div>

      <div className="mt-4 border-t border-[#e7e8e3] pt-3">
        <button
          onClick={() => onOpen(document.id)}
          disabled={document.status !== "ready"}
          className="flex w-full items-center justify-center gap-2 rounded-lg border border-[#e7e8e3] py-2 text-xs font-medium text-[#4169a8] transition hover:border-[#4169a8] hover:bg-[#eef2f8] disabled:cursor-not-allowed disabled:opacity-40"
        >
          <MessageSquare size={14} />
          Open document chat
        </button>
      </div>
    </div>
  );
}
