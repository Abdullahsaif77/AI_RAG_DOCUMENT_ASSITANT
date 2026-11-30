"use client";

import { useState } from "react";
import {
  FileText,
  Lightbulb,
  Search,
  BookOpen,
  Sparkles,
} from "lucide-react";

import AppSidebar from "./AppSidebar";
import AppHeader from "./AppHeader";
import SourcesPanel from "./SourcesPanel";

import MessageList from "../../components/chat/MessageList"
import ChatInput from "../../components/chat/ChatInput";
import type { ChatMessage } from "../../types/chat"

const suggestedQuestions = [
  {
    title: "Summarize this document",
    description: "Get the key ideas and important takeaways.",
    icon: Search,
    prompt: "Summarize this document and highlight its key findings.",
  },
  {
    title: "Explain key concepts",
    description: "Understand difficult topics in simple terms.",
    icon: Lightbulb,
    prompt: "Explain the most important concepts in this document.",
  },
  {
    title: "Find important information",
    description: "Locate relevant facts and specific details.",
    icon: FileText,
    prompt: "What are the most important facts and details in this document?",
  },
  {
    title: "Generate study notes",
    description: "Turn your document into organized notes.",
    icon: BookOpen,
    prompt: "Create organized study notes from this document.",
  },
];

const mockResponse: ChatMessage = {
  id: 2,
  role: "assistant",
  content: `## Research Summary

This document explores **important research concepts** and their applications.

### Key findings

1. First important finding.
2. Second important finding.
3. Third important finding.

### Important points

- Research methodology
- Data analysis
- Final conclusions

> This is an example quotation from the document.

The following table shows an example:

| Topic | Status |
|---|---|
| Research | Complete |
| Analysis | Complete |
| Conclusion | Pending |`,
   created_at: new Date().toISOString(),
  sources: [
    {
      document_name: "Research Paper.pdf",
      page_number: 3,
      excerpt: "Introduction and research objectives",
    },
    {
      document_name: "Research Paper.pdf",
      page_number: 7,
      excerpt: "Research methodology",
    },
  ],
};

export default function WorkspaceLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sourcesOpen, setSourcesOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [selectedSource, setSelectedSource] = useState<{
  document_name: string;
  page_number: number;
  excerpt: string;
} | null>(null);

  function handleSend(question: string) {
    if (!question.trim() || isGenerating) return;

    const userMessage: ChatMessage = {
      id: Date.now(),
      role: "user",
      content: question.trim(),
      created_at: new Date().toISOString(),
    };

    setMessages((previous) => [...previous, userMessage]);
    setInput("");
    setIsGenerating(true);

    // Temporary mock response. Replace this with the API call later.
    window.setTimeout(() => {
      setMessages((previous) => [
        ...previous,
        {
          ...mockResponse,
          id: Date.now(),
          created_at: new Date().toISOString(),
        },
      ]);

      setIsGenerating(false);
    }, 1200);
  }

  return (
    <div className="flex h-dvh overflow-hidden bg-[#f7f7f4]">
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="absolute inset-0 bg-black/30"
            onClick={() => setSidebarOpen(false)}
          />

          <div className="relative z-10 h-full">
            <AppSidebar onClose={() => setSidebarOpen(false)} />
          </div>
        </div>
      )}

      {/* Desktop sidebar */}
      <div className="hidden h-full lg:block">
        <AppSidebar onClose={() => {}} />
      </div>

      {/* Main workspace */}
      <main className="flex min-w-0 flex-1 flex-col">
        <AppHeader
          onMenuClick={() => setSidebarOpen(true)}
          onSourcesClick={() => setSourcesOpen(true)}
        />

        {/* Conversation area */}
        <div className="flex min-h-0 flex-1 flex-col">
          {messages.length === 0 ? (
            /* Welcome screen */
            <div className="flex-1 overflow-y-auto px-4 py-10 sm:px-8">
              <div className="mx-auto flex min-h-full w-full max-w-[680px] flex-col justify-center">
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl border border-[#e7e8e3] bg-white shadow-sm">
                  <BookOpen size={23} className="text-[#4169a8]" />
                </div>

                <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.15em] text-[#4169a8]">
                  Your document workspace
                </p>

                <h1 className="max-w-[550px] text-3xl font-semibold leading-tight tracking-[-0.04em] text-[#202522] sm:text-4xl">
                  What would you like to understand?
                </h1>

                <p className="mt-4 max-w-[480px] text-sm leading-6 text-[#777d79]">
                  Ask questions, explore ideas, and discover insights from your
                  document. Every answer is grounded in your uploaded content.
                </p>

                {/* Suggested questions */}
                <div className="mt-10">
                  <div className="mb-3 flex items-center gap-2">
                    <Sparkles size={14} className="text-[#4169a8]" />
                    <p className="text-[11px] font-semibold text-[#777d79]">
                      SUGGESTED QUESTIONS
                    </p>
                  </div>

                  <div className="grid gap-2 sm:grid-cols-2">
                    {suggestedQuestions.map((question) => {
                      const Icon = question.icon;

                      return (
                        <button
                          key={question.title}
                          onClick={() => setInput(question.prompt)}
                          className="rounded-xl border border-[#e7e8e3] bg-white p-4 text-left transition hover:border-[#b9c9df] hover:shadow-sm"
                        >
                          <Icon
                            size={17}
                            className="mb-3 text-[#4169a8]"
                          />

                          <p className="text-xs font-semibold text-[#303632]">
                            {question.title}
                          </p>

                          <p className="mt-1 text-[11px] leading-5 text-[#929791]">
                            {question.description}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* Messages */
            <MessageList
  messages={messages}
  onSourceClick={(source) => {
    setSelectedSource(source);
    setSourcesOpen(true);
  }}
/>
          )}

          {/* Temporary typing indicator */}
          {isGenerating && (
            <div className="px-5 pb-4 sm:px-8">
              <div className="mx-auto flex max-w-[850px] items-center gap-3 text-xs text-[#777d79]">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#eef2f8] text-[#4169a8]">
                  <Sparkles size={15} />
                </div>
                Papertrail is preparing an answer...
              </div>
            </div>
          )}

          {/* Message composer */}
          <ChatInput
            value={input}
            onChange={setInput}
            onSend={handleSend}
            disabled={isGenerating}
          />
        </div>
      </main>

      {/* Desktop sources panel */}
      <div className="hidden h-full w-[300px] shrink-0 xl:block">
        <SourcesPanel selectedSource={selectedSource} />
      </div>

      {/* Mobile / tablet sources drawer */}
      {sourcesOpen && (
        <div className="fixed inset-0 z-50 flex justify-end xl:hidden">
          <div
            className="absolute inset-0 bg-black/30"
            onClick={() => setSourcesOpen(false)}
          />

          <div className="relative z-10 h-full w-full max-w-[340px]">
            <SourcesPanel selectedSource={selectedSource}
  onClose={() => setSourcesOpen(false)} />
          </div>
        </div>
      )}
    </div>
  );
}
