
"use client";

import { useMemo, useState } from "react";
import { Search, LayoutGrid, List } from "lucide-react";

import type { Document } from "../../types/document"
import DocumentItem from "./DocumentItem";

interface DocumentListProps {
  documents: Document[];
  onOpen: (id: number) => void;
  onDelete: (id: number) => void;
}

export default function DocumentList({
  documents,
  onOpen,
  onDelete,
}: DocumentListProps) {
  const [search, setSearch] = useState("");
  const [view, setView] = useState<"grid" | "list">("grid");

  const filteredDocuments = useMemo(() => {
    return documents.filter((document) =>
      document.filename.toLowerCase().includes(search.toLowerCase())
    );
  }, [documents, search]);

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

        <div className="relative w-full sm:max-w-[320px]">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-[#929791]"
          />

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search documents..."
            className="h-10 w-full rounded-lg border border-[#e7e8e3] bg-white pl-9 pr-3 text-xs text-[#303632] outline-none transition placeholder:text-[#a0a49f] focus:border-[#9aafce]"
          />
        </div>

        <div className="flex items-center gap-1 rounded-lg border border-[#e7e8e3] bg-white p-1">
          <button
            onClick={() => setView("grid")}
            aria-label="Grid view"
            className={`rounded-md p-2 ${
              view === "grid"
                ? "bg-[#eef2f8] text-[#4169a8]"
                : "text-[#929791]"
            }`}
          >
            <LayoutGrid size={16} />
          </button>

          <button
            onClick={() => setView("list")}
            aria-label="List view"
            className={`rounded-md p-2 ${
              view === "list"
                ? "bg-[#eef2f8] text-[#4169a8]"
                : "text-[#929791]"
            }`}
          >
            <List size={16} />
          </button>
        </div>
      </div>

      {filteredDocuments.length === 0 ? (
        <div className="mt-8 rounded-xl border border-dashed border-[#d9dcd5] bg-white px-5 py-14 text-center">
          <Search size={25} className="mx-auto text-[#a0a49f]" />

          <h3 className="mt-3 text-sm font-semibold text-[#303632]">
            No documents found
          </h3>

          <p className="mt-1 text-xs text-[#929791]">
            Try another search term.
          </p>
        </div>
      ) : (
        <div
          className={`mt-5 ${
            view === "grid"
              ? "grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3"
              : "flex flex-col gap-3"
          }`}
        >
          {filteredDocuments.map((document) => (
            <DocumentItem
              key={document.id}
              document={document}
              onOpen={onOpen}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}
