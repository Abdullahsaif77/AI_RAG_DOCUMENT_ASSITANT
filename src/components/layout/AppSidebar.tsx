
import {
  BookOpen,
  FileText,
  Files,
  MessageSquare,
  Plus,
  Settings,
  MoreHorizontal,
  PanelLeftClose,
  X,
} from "lucide-react";
import Link from "next/link";

interface AppSidebarProps {
  onClose: () => void;
}

const documents = [
  { name: "Research Paper.pdf", pages: "12 pages" },
  { name: "Business Strategy.pdf", pages: "24 pages" },
  { name: "Machine Learning.pdf", pages: "38 pages" },
];

const conversations = [
  "Research methodology",
  "Key findings summary",
  "Model comparison",
];

export default function AppSidebar({ onClose }: AppSidebarProps) {
  return (
    <aside className="flex h-full w-[260px] shrink-0 flex-col border-r border-[#e7e8e3] bg-white">

      {/* Brand */}
      <div className="flex h-16 items-center justify-between px-5">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#4169a8] text-white">
            <BookOpen size={19} strokeWidth={1.8} />
          </div>

          <div>
            <h1 className="text-[15px] font-semibold tracking-tight">
              Papertrail
            </h1>
            <p className="text-[11px] text-[#777d79]">
              Document workspace
            </p>
          </div>
        </div>

        <button
          onClick={onClose}
          className="rounded-md p-1.5 text-[#777d79] hover:bg-[#f7f7f4] lg:hidden"
          aria-label="Close sidebar"
        >
          <X size={18} />
        </button>

        <PanelLeftClose
          size={17}
          className="hidden text-[#a0a49f] lg:block"
        />
      </div>

      <div className="flex-1 overflow-y-auto px-3 py-4">

        {/* New conversation */}
        <button className="flex w-full items-center gap-2 rounded-lg bg-[#4169a8] px-3 py-2.5 text-sm font-medium text-white transition hover:bg-[#34578f]">
          <Plus size={17} />
          New conversation
        </button>

        {/* Workspace navigation */}
        <div className="mt-8">
          <p className="mb-3 px-2 text-[10px] font-semibold tracking-[0.12em] text-[#929791]">
            WORKSPACE
          </p>

          <nav className="space-y-1">
            <Link
  href="/documents"
  className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-[#4169a8] transition hover:bg-[#eef2f8]"
>
  <Files size={17} />
  Documents
</Link>

            <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-[#626963] transition hover:bg-[#f7f7f4]">
              <MessageSquare size={17} />
              All conversations
            </button>
          </nav>
        </div>

        {/* Documents */}
        <div className="mt-8">
          <div className="mb-3 flex items-center justify-between px-2">
            <p className="text-[10px] font-semibold tracking-[0.12em] text-[#929791]">
              RECENT DOCUMENTS
            </p>

            <button
              className="rounded p-1 text-[#777d79] hover:bg-[#f7f7f4]"
              aria-label="Add document"
            >
              <Plus size={15} />
            </button>
          </div>

          <div className="space-y-1">
            {documents.map((doc) => (
              <button
                key={doc.name}
                className="group flex w-full items-center gap-3 rounded-lg px-2 py-2.5 text-left transition hover:bg-[#f7f7f4]"
              >
                <FileText
                  size={17}
                  className="shrink-0 text-[#4169a8]"
                  strokeWidth={1.7}
                />

                <div className="min-w-0 flex-1">
                  <p className="truncate text-[12px] font-medium text-[#343a35]">
                    {doc.name}
                  </p>
                  <p className="mt-0.5 text-[10px] text-[#929791]">
                    {doc.pages}
                  </p>
                </div>

                <MoreHorizontal
                  size={15}
                  className="shrink-0 text-[#a0a49f] opacity-0 transition group-hover:opacity-100"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Conversations */}
        <div className="mt-8">
          <p className="mb-3 px-2 text-[10px] font-semibold tracking-[0.12em] text-[#929791]">
            RECENT CONVERSATIONS
          </p>

          <div className="space-y-1">
            {conversations.map((conversation) => (
              <button
                key={conversation}
                className="flex w-full items-center gap-3 truncate rounded-lg px-2 py-2.5 text-left text-xs text-[#626963] transition hover:bg-[#f7f7f4]"
              >
                <MessageSquare
                  size={15}
                  className="shrink-0 text-[#929791]"
                />
                <span className="truncate">{conversation}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Account section */}
      <div className="border-t border-[#e7e8e3] p-3">
        <button className="flex w-full items-center gap-3 rounded-lg p-2 transition hover:bg-[#f7f7f4]">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#e9edf2] text-xs font-semibold text-[#4169a8]">
            AS
          </div>

          <div className="min-w-0 flex-1 text-left">
            <p className="text-xs font-semibold text-[#303632]">
              Abdullah
            </p>
            <p className="text-[10px] text-[#929791]">
              Account settings
            </p>
          </div>

          <Settings size={16} className="text-[#929791]" />
        </button>
      </div>
    </aside>
  );
}
