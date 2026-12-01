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

import MessageList from "../../components/chat/MessageList";
import ChatInput from "../../components/chat/ChatInput";
import type { ChatMessage } from "../../types/chat";

import {
  useGetMessagesQuery,
  useSendMessageMutation,
} from "../../store/api/chatApi";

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

interface WorkspaceLayoutProps {
  conversationId: number;
}

export default function WorkspaceLayout({
  conversationId,
}: WorkspaceLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sourcesOpen, setSourcesOpen] = useState(false);
  const [input, setInput] = useState("");

  const [selectedSource, setSelectedSource] = useState<{
    document_name: string;
    page_number: number;
    excerpt: string;
  } | null>(null);

  const {
    data: serverMessages = [],
    isLoading: isMessagesLoading,
    isError: isMessagesError,
    refetch,
  } = useGetMessagesQuery(conversationId);

  const [sendMessage, { isLoading: isSending }] = useSendMessageMutation();

  const [optimisticMessage, setOptimisticMessage] =
    useState<ChatMessage | null>(null);

  const [chatError, setChatError] = useState("");

  async function handleSend(question: string) {
    const content = question.trim();

    if (!content || isSending) return;

    const temporaryMessage: ChatMessage = {
      id: Date.now(),
      conversation_id: conversationId,
      role: "user",
      content,
      created_at: new Date().toISOString(),
    };

    setOptimisticMessage(temporaryMessage);
    setInput("");
    setChatError("");

    try {
      await sendMessage({
        conversationId,
        body: { content },
      }).unwrap();

      await refetch();
      setOptimisticMessage(null);
    } catch (error) {
      console.error("Message sending failed:", error);

      setOptimisticMessage(null);
      setInput(content);
      setChatError("Could not send your message. Please try again.");
    }
  }

  const messages = optimisticMessage
    ? [...serverMessages, optimisticMessage]
    : serverMessages;

  const isGenerating = isSending;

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
          {isMessagesLoading ? (
            <div className="flex flex-1 items-center justify-center text-sm text-[#777d79]">
              Loading conversation...
            </div>
          ) : isMessagesError ? (
            <div className="flex flex-1 flex-col items-center justify-center gap-3">
              <p className="text-sm text-red-600">
                Could not load conversation messages.
              </p>

              <button
                onClick={() => refetch()}
                className="text-sm font-medium text-[#4169a8] hover:underline"
              >
                Try again
              </button>
            </div>
          ) : messages.length === 0 ? (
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

          {chatError && (
            <p className="px-5 pb-2 text-center text-xs text-red-600">
              {chatError}
            </p>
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
            <SourcesPanel
              selectedSource={selectedSource}
              onClose={() => setSourcesOpen(false)}
            />
          </div>
        </div>
      )}
    </div>
  );
}