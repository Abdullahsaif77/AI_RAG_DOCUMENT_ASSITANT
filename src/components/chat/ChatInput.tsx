
"use client";

import { ArrowUp, Paperclip } from "lucide-react";

interface ChatInputProps {
  value: string;
  onChange: (value: string) => void;
  onSend: (message: string) => void;
  disabled?: boolean;
}

export default function ChatInput({
  value,
  onChange,
  onSend,
  disabled = false,
}: ChatInputProps) {
  function handleSend() {
    const trimmed = value.trim();

    if (!trimmed || disabled) return;

    onSend(trimmed);
  }

  return (
    <div className="border-t border-[#e7e8e3] bg-[#f7f7f4] px-5 py-5 sm:px-8">
      <div className="mx-auto max-w-[850px]">
        <div className="rounded-2xl border border-[#dedfd9] bg-white p-3 shadow-[0_2px_8px_rgba(30,35,30,0.04)] focus-within:border-[#aabbd5]">
          <textarea
            value={value}
            onChange={(event) => onChange(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" && !event.shiftKey) {
                event.preventDefault();
                handleSend();
              }
            }}
            placeholder="Ask anything about your document..."
            rows={2}
            className="max-h-36 min-h-14 w-full resize-none bg-transparent px-2 py-1 text-sm leading-6 text-[#303632] outline-none placeholder:text-[#a0a59f]"
          />

          <div className="flex items-center justify-between pt-2">
            <div className="flex items-center gap-2 text-xs text-[#929892]">
              <Paperclip size={15} />
              <span>Research Paper.pdf</span>
            </div>

            <button
              type="button"
              onClick={handleSend}
              disabled={!value.trim() || disabled}
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#4169a8] text-white transition hover:bg-[#34588f] disabled:cursor-not-allowed disabled:opacity-40"
              aria-label="Send message"
            >
              <ArrowUp size={18} />
            </button>
          </div>
        </div>

        <p className="mt-3 text-center text-[11px] text-[#9a9f9a]">
          AI responses may contain inaccuracies. Verify important information
          against your source.
        </p>
      </div>
    </div>
  );
}
