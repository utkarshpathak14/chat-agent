import { useState } from "react";
import { Bot, MessageSquare, Plus, Search, Trash2, X } from "lucide-react";

export interface Thread {
  id: string;
  name: string;
  lastMessage: string;
  timestamp: string;
  unreadCount: number;
  isOnline: boolean;
  model: string;
}

export const MOCK_THREADS: Thread[] = [
  {
    id: "t1",
    name: "Code Review Assistant",
    lastMessage: "Sure! Here's the refactored version of your component...",
    timestamp: "2:34 PM",
    unreadCount: 2,
    isOnline: true,
    model: "GPT-4o",
  },
  {
    id: "t2",
    name: "Research Helper",
    lastMessage: "The paper you mentioned was published in 2023 and...",
    timestamp: "Yesterday",
    unreadCount: 0,
    isOnline: true,
    model: "Claude 3.5",
  },
  {
    id: "t3",
    name: "UI Design Critique",
    lastMessage: "The color contrast ratio seems a bit low on mobile...",
    timestamp: "Mon",
    unreadCount: 0,
    isOnline: false,
    model: "GPT-4o",
  },
  {
    id: "t4",
    name: "Daily Standup Bot",
    lastMessage: "What are your blockers for today?",
    timestamp: "Mon",
    unreadCount: 5,
    isOnline: true,
    model: "Gemini 1.5",
  },
  {
    id: "t5",
    name: "Writing Coach",
    lastMessage: "The intro paragraph needs more punch. Try opening with...",
    timestamp: "Sun",
    unreadCount: 0,
    isOnline: false,
    model: "Claude 3.5",
  },
  {
    id: "t6",
    name: "SQL Query Helper",
    lastMessage: "Here's an optimized query using a window function...",
    timestamp: "Sat",
    unreadCount: 0,
    isOnline: true,
    model: "GPT-4o",
  },
];

const MODEL_COLORS: Record<string, string> = {
  "GPT-4o":      "badge-primary",
  "Claude 3.5":  "badge-secondary",
  "Gemini 1.5":  "badge-accent",
};

interface SidebarProps {
  threads: Thread[];
  activeThreadId: string | null;
  onSelectThread: (id: string) => void;
  onNewChat: () => void;
  isOpen: boolean;
  onClose: () => void;
}

export function Sidebar({
  threads,
  activeThreadId,
  onSelectThread,
  onNewChat,
  isOpen,
  onClose,
}: SidebarProps) {
  const [query, setQuery] = useState("");

  const filtered = threads.filter(
    (t) =>
      t.name.toLowerCase().includes(query.toLowerCase()) ||
      t.lastMessage.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-20 bg-black/50 backdrop-blur-sm lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        id="chat-sidebar"
        className={`
          fixed top-[60px] left-0 bottom-0 z-20 flex flex-col
          w-72 bg-base-200 border-r border-base-content/8
          transition-transform duration-300 ease-out
          lg:translate-x-0 lg:static lg:top-0 lg:z-auto
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        <div className="flex items-center justify-between px-4 py-3 border-b border-base-content/8">
          <div className="flex items-center gap-2">
            <MessageSquare size={16} className="text-primary" />
            <span className="font-semibold text-sm text-base-content">Conversations</span>
          </div>
          <div className="flex items-center gap-1">
            <button
              id="new-chat-btn"
              onClick={onNewChat}
              className="btn btn-primary btn-xs rounded-lg gap-1.5 font-medium"
            >
              <Plus size={13} />
              New
            </button>
            <button
              id="sidebar-close-btn"
              onClick={onClose}
              className="btn btn-ghost btn-xs btn-circle lg:hidden"
            >
              <X size={14} />
            </button>
          </div>
        </div>

        <div className="px-3 py-2.5">
          <label
            htmlFor="thread-search"
            className="input input-sm flex items-center gap-2 bg-base-300/50 border-base-content/10 rounded-xl focus-within:border-primary/50 transition-colors"
          >
            <Search size={13} className="text-base-content/40 flex-shrink-0" />
            <input
              id="thread-search"
              type="text"
              placeholder="Search chats…"
              className="grow bg-transparent text-sm outline-none"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            {query && (
              <button
                id="clear-search-btn"
                onClick={() => setQuery("")}
                className="text-base-content/30 hover:text-base-content/60"
              >
                <X size={12} />
              </button>
            )}
          </label>
        </div>

        <div className="flex-1 overflow-y-auto px-2 pb-4 space-y-0.5">
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-3 py-16 text-base-content/30">
              <Bot size={32} strokeWidth={1.5} />
              <p className="text-xs">No conversations found</p>
            </div>
          ) : (
            filtered.map((thread) => {
              const isActive = thread.id === activeThreadId;
              const badgeClass = MODEL_COLORS[thread.model] ?? "badge-neutral";
              return (
                <button
                  key={thread.id}
                  id={`thread-${thread.id}`}
                  onClick={() => { onSelectThread(thread.id); onClose(); }}
                  className={`
                    group relative w-full flex items-start gap-3 px-3 py-3 rounded-xl text-left
                    transition-all duration-200 cursor-pointer
                    ${isActive
                      ? "bg-primary/15 border border-primary/25"
                      : "hover:bg-base-300/60 border border-transparent"
                    }
                  `}
                >
                  {isActive && (
                    <span
                      className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-8 bg-primary rounded-r-full"
                      style={{ animation: "float-up 0.2s ease" }}
                    />
                  )}

                  <div className="relative flex-shrink-0 mt-0.5">
                    <div
                      className="avatar placeholder"
                    >
                      <div
                        className="rounded-xl w-9 h-9 flex items-center justify-center text-primary-content text-xs font-bold"
                        style={{
                          background: isActive
                            ? "linear-gradient(135deg, oklch(var(--p)) 0%, oklch(var(--s)) 100%)"
                            : "oklch(var(--b3))",
                          color: isActive ? undefined : "oklch(var(--bc) / 0.6)",
                        }}
                      >
                        <Bot size={16} />
                      </div>
                    </div>
                    <span
                      className={`absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border-2 border-base-200 ${
                        thread.isOnline ? "bg-success" : "bg-base-content/20"
                      }`}
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-1 mb-0.5">
                      <span
                        className={`text-sm font-medium truncate ${
                          isActive ? "text-base-content" : "text-base-content/80"
                        }`}
                      >
                        {thread.name}
                      </span>
                      <span className="text-xs text-base-content/35 flex-shrink-0 whitespace-nowrap">
                        {thread.timestamp}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-1">
                      <p className="text-xs text-base-content/45 truncate leading-4">
                        {thread.lastMessage}
                      </p>
                      {thread.unreadCount > 0 && (
                        <span className="badge badge-primary badge-xs flex-shrink-0 font-semibold">
                          {thread.unreadCount}
                        </span>
                      )}
                    </div>
                    <div className="mt-1.5">
                      <span className={`badge badge-xs ${badgeClass} opacity-70 font-medium`}>
                        {thread.model}
                      </span>
                    </div>
                  </div>

                  <div
                    id={`delete-thread-${thread.id}`}
                    role="button"
                    tabIndex={0}
                    onClick={(e) => {
                      e.stopPropagation();
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        e.stopPropagation();
                      }
                    }}
                    className="opacity-0 group-hover:opacity-100 w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 transition-opacity hover:bg-error/20 cursor-pointer"
                    title="Delete thread"
                  >
                    <Trash2 size={12} className="text-error/70" />
                  </div>
                </button>
              );
            })
          )}
        </div>

        <div className="border-t border-base-content/8 px-4 py-3">
          <p className="text-xs text-base-content/30 text-center">
            {threads.length} conversation{threads.length !== 1 ? "s" : ""}
          </p>
        </div>
      </aside>
    </>
  );
}
