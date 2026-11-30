
"use client";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { FileText, User } from "lucide-react";
import type { ChatMessage } from "../../types/chat"

interface MessageBubbleProps {
  message: ChatMessage;
  onSourceClick?: (source: {
    document_name: string;
    page_number: number;
    excerpt: string;
  }) => void;
}

export default function MessageBubble({
  message,
  onSourceClick,
}: MessageBubbleProps) {
  const isAssistant = message.role === "assistant";

  return (
    <div className={`flex gap-3 ${isAssistant ? "justify-start" : "justify-end"}`}>
      {isAssistant && (
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#eef2f8] text-[#4169a8]">
          <FileText size={16} />
        </div>
      )}

      <div className={`min-w-0 ${isAssistant ? "max-w-[720px]" : "max-w-[600px]"}`}>
        <div
          className={`rounded-2xl px-4 py-3 text-sm leading-7 ${
            isAssistant
              ? "rounded-tl-md border border-[#e7e8e3] bg-white text-[#303632]"
              : "rounded-tr-md bg-[#4169a8] text-white"
          }`}
        >
          {isAssistant ? (
            <div className="markdown-content">
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={{
                  h1: ({ children }) => (
                    <h1 className="mb-3 mt-5 text-xl font-semibold">{children}</h1>
                  ),
                  h2: ({ children }) => (
                    <h2 className="mb-2 mt-5 text-lg font-semibold">{children}</h2>
                  ),
                  h3: ({ children }) => (
                    <h3 className="mb-2 mt-4 text-base font-semibold">{children}</h3>
                  ),
                  p: ({ children }) => (
                    <p className="mb-3 last:mb-0">{children}</p>
                  ),
                  ul: ({ children }) => (
                    <ul className="mb-3 list-disc space-y-1 pl-5">{children}</ul>
                  ),
                  ol: ({ children }) => (
                    <ol className="mb-3 list-decimal space-y-1 pl-5">{children}</ol>
                  ),
                  li: ({ children }) => <li>{children}</li>,
                  strong: ({ children }) => (
                    <strong className="font-semibold text-[#202522]">{children}</strong>
                  ),
                  blockquote: ({ children }) => (
                    <blockquote className="my-3 border-l-2 border-[#4169a8] pl-3 text-[#777d79]">
                      {children}
                    </blockquote>
                  ),
                  code: ({ children, className }) => (
                    <code className={`${className ?? ""} rounded bg-[#f0f1ed] px-1.5 py-0.5 font-mono text-xs text-[#34588f]`}>
                      {children}
                    </code>
                  ),
                  pre: ({ children }) => (
                    <pre className="my-3 overflow-x-auto rounded-lg bg-[#f2f3f0] p-3 text-xs leading-6">
                      {children}
                    </pre>
                  ),
                  table: ({ children }) => (
                    <div className="my-3 overflow-x-auto">
                      <table className="w-full border-collapse text-left text-xs">
                        {children}
                      </table>
                    </div>
                  ),
                  th: ({ children }) => (
                    <th className="border border-[#e7e8e3] bg-[#f7f7f4] px-3 py-2 font-semibold">
                      {children}
                    </th>
                  ),
                  td: ({ children }) => (
                    <td className="border border-[#e7e8e3] px-3 py-2">{children}</td>
                  ),
                }}
              >
                {message.content}
              </ReactMarkdown>
            </div>
          ) : (
            <p className="whitespace-pre-wrap">{message.content}</p>
          )}
        </div>

        {message.sources && message.sources.length > 0 && (
          <div className="mt-3">
            <p className="mb-2 text-xs font-medium text-[#777d79]">
              Sources used
            </p>

            <div className="flex flex-wrap gap-2">
              {message.sources.map((source, index) => (
                <button
                  key={`${source.document_name}-${source.page_number}-${index}`}
                  type="button"
                  onClick={() => onSourceClick?.(source)}
                  className="flex items-center gap-2 rounded-lg border border-[#e7e8e3] bg-white px-3 py-2 text-xs text-[#626a65] transition hover:border-[#b9c9df] hover:bg-[#f8faff]"
                >
                  <FileText size={13} className="text-[#4169a8]" />
                  <span>{source.document_name}</span>
                  <span className="text-[#9a9f9b]">p. {source.page_number}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        <p className={`mt-1.5 text-[11px] text-[#999f9a] ${isAssistant ? "" : "text-right"}`}>
          {new Date(message.created_at).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </p>
      </div>

      {!isAssistant && (
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#e9eae6] text-[#626a65]">
          <User size={16} />
        </div>
      )}
    </div>
  );
}
