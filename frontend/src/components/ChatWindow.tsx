import { useEffect, useRef, useState } from "react";
import {
  Send, Paperclip, Bot, Zap, Image as ImageIcon, X, ChevronDown,
  PanelLeftOpen,
} from "lucide-react";

import { MessageBubble, Message } from "./MessageBubble";
import { TypingIndicator } from "./TypingIndicator";
import type { Thread } from "./Sidebar";
import { io, type Socket } from "socket.io-client";

const MOCK_MESSAGES: Record<string, Message[]> = {
  t1: [
    {
      id: "m1",
      role: "agent",
      content: "Hey! I'm your Code Review Assistant. Paste any code snippet and I'll give you detailed feedback on readability, performance, and best practices. 🚀",
      timestamp: "2:30 PM",
    },
    {
      id: "m2",
      role: "user",
      content: "Can you review this React component?\n\nfunction App() {\n  const [data, setData] = useState(null);\n  useEffect(() => {\n    fetch('/api/data').then(r => r.json()).then(setData);\n  }, []);\n  return <div>{JSON.stringify(data)}</div>;\n}",
      timestamp: "2:31 PM",
    },
    {
      id: "m3",
      role: "agent",
      content: "Great starting point! Here are my observations:\n\n**1. Missing error handling** — the fetch can fail silently. Add a `.catch()` or try-catch.\n\n**2. Loading state** — show a spinner while data is null.\n\n**3. Rendering** — `JSON.stringify` on a full object will be unreadable to users; format it properly or destructure what you need.\n\nWant me to show the refactored version?",
      timestamp: "2:32 PM",
    },
    {
      id: "m4",
      role: "user",
      content: "Yes please show me the refactored version!",
      timestamp: "2:33 PM",
    },
    {
      id: "m5",
      role: "agent",
      content: "Sure! Here's the refactored version of your component with proper error handling, loading state, and cleaner rendering:\n\n```tsx\nfunction App() {\n  const [data, setData] = useState(null);\n  const [loading, setLoading] = useState(true);\n  const [error, setError] = useState(null);\n\n  useEffect(() => {\n    fetch('/api/data')\n      .then(r => r.json())\n      .then(setData)\n      .catch(setError)\n      .finally(() => setLoading(false));\n  }, []);\n\n  if (loading) return <div>Loading...</div>;\n  if (error)   return <div>Error: {error.message}</div>;\n  return <pre>{JSON.stringify(data, null, 2)}</pre>;\n}\n```",
      timestamp: "2:34 PM",
    },
  ],
  t2: [
    {
      id: "m1",
      role: "agent",
      content: "Hello! I'm your Research Helper. Tell me what topic you're exploring and I'll help you find relevant papers, summarize concepts, and structure your notes. 📚",
      timestamp: "Yesterday",
    },
    {
      id: "m2",
      role: "user",
      content: "I'm looking for recent papers on RAG (Retrieval Augmented Generation) in production systems.",
      timestamp: "Yesterday",
    },
    {
      id: "m3",
      role: "agent",
      content: "Great topic! The paper you mentioned was published in 2023 and focuses on scaling RAG pipelines for enterprise use. Here are the key papers I'd recommend:\n\n• **REALM** (Google, 2020) — foundational retrieval-augmented language model\n• **RAG** (Lewis et al., 2020) — the seminal paper introducing the RAG pattern\n• **Self-RAG** (2023) — learns when to retrieve vs answer from memory\n• **RAPTOR** (2024) — tree-based summarization for long-context retrieval",
      timestamp: "Yesterday",
    },
  ],
};



const EMPTY_MESSAGES: Message[] = [];

interface ChatWindowProps {
  activeThread: Thread | null;
  onOpenSidebar: () => void;
}

export function ChatWindow({ activeThread, onOpenSidebar }: ChatWindowProps) {
  const [inputValue, setInputValue] = useState("");
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [showScrollBtn, setShowScrollBtn] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const messagesContainerRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const [message,setMessage] = useState<Message[]>([]);
  const [isAgentTyping, setIsAgentTyping] = useState(false);
  const socketRef = useRef<Socket | null>(null);




  useEffect(() => {
  const socket = io("http://localhost:5000");
  socketRef.current = socket;
  socket.on("receive_message", (data: { message: string; userId: string }) => {
    const agentMsg: Message = {
      id: Date.now().toString(),
      role: "agent",
      content: data.message,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };
    setMessage((prev) => [...prev, agentMsg]);
    setIsAgentTyping(false);
  });

  return () => {
    socket.disconnect();
  };
}, []);

useEffect(() => {
  setMessage([]);
}, [activeThread?.id]);


const handleSend = () => {
  if (!inputValue.trim() && !imageFile) return;
  if (!socketRef.current) return;
  const userMsg: Message = {
    id: Date.now().toString(),
    role: "user",
    content: inputValue.trim(),
    timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
  };
  setMessage((prev) => [...prev, userMsg]);

  setIsAgentTyping(true);

  socketRef.current.emit("send_message", { message: inputValue.trim() });
  setInputValue("");
  setImagePreview(null);
  setImageFile(null);
  if (textareaRef.current) textareaRef.current.style.height = "auto";
};



  const handleScroll = () => {
    const el = messagesContainerRef.current;
    if (!el) return;
    const distanceFromBottom = el.scrollHeight - el.scrollTop - el.clientHeight;
    setShowScrollBtn(distanceFromBottom > 120);
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInputValue(e.target.value);
    const el = e.target;
    el.style.height = "auto";
    el.style.height = Math.min(el.scrollHeight, 140) + "px";
  };


  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImageFile(file);
    const reader = new FileReader();
    reader.onload = (ev) => setImagePreview(ev.target?.result as string);
    reader.readAsDataURL(file);
  };

  if (!activeThread) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center gap-6 p-8">
        {/* Mobile sidebar open button */}
        <button
          id="open-sidebar-mobile-empty"
          onClick={onOpenSidebar}
          className="btn btn-ghost btn-sm gap-2 lg:hidden absolute top-[70px] left-4"
        >
          <PanelLeftOpen size={16} /> Chats
        </button>

        {/* Aurora orb decoration */}
        <div
          className="relative w-24 h-24"
          style={{ animation: "float-up 0.6s ease" }}
        >
          <div
            className="absolute inset-0 rounded-full opacity-40 blur-xl"
            style={{
              background: "radial-gradient(circle, oklch(var(--p)) 0%, oklch(var(--s)) 100%)",
              animation: "gradient-pulse 3s ease infinite",
            }}
          />
          <div
            className="relative w-full h-full rounded-full flex items-center justify-center"
            style={{
              background: "linear-gradient(135deg, oklch(var(--p) / 0.15) 0%, oklch(var(--s) / 0.1) 100%)",
              border: "1px solid oklch(var(--p) / 0.2)",
            }}
          >
            <Bot size={36} className="text-primary" strokeWidth={1.5} />
          </div>
        </div>

        <div className="text-center space-y-2">
          <h1 className="text-2xl font-bold text-base-content">
            VibeChat Agent
          </h1>
          <p className="text-base-content/50 text-sm max-w-xs leading-relaxed">
            Select a conversation from the sidebar to continue, or start a new chat.
          </p>
        </div>

        <button
          id="new-chat-empty-state"
          className="btn btn-primary rounded-xl gap-2"
          onClick={onOpenSidebar}
        >
          <Zap size={16} fill="currentColor" />
          Start a Conversation
        </button>

        {/* Feature pills */}
        <div className="flex flex-wrap justify-center gap-2 mt-4">
          {["Code Review", "Research", "Writing", "Data Analysis", "Brainstorming"].map((feat) => (
            <span
              key={feat}
              className="badge badge-outline badge-sm rounded-full text-base-content/40 border-base-content/15"
            >
              {feat}
            </span>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col min-w-0 relative">
      {/* Chat header */}
      <div
        className="flex items-center gap-3 px-4 h-[60px] border-b border-base-content/8 flex-shrink-0"
        style={{
          background: "oklch(var(--b1) / 0.6)",
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
        }}
      >
        {/* Mobile sidebar toggle */}
        <button
          id="open-sidebar-mobile"
          onClick={onOpenSidebar}
          className="btn btn-ghost btn-sm btn-circle lg:hidden"
        >
          <PanelLeftOpen size={18} />
        </button>

        {/* Agent avatar */}
        <div className="relative flex-shrink-0">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center text-primary-content"
            style={{
              background: "linear-gradient(135deg, oklch(var(--p)) 0%, oklch(var(--s)) 100%)",
            }}
          >
            <Bot size={18} />
          </div>
          {activeThread.isOnline && (
            <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-success border-2 border-base-100" />
          )}
        </div>

        {/* Name + model */}
        <div className="flex-1 min-w-0">
          <p className="font-semibold text-sm text-base-content truncate">
            {activeThread.name}
          </p>
          <div className="flex items-center gap-1.5">
            <span
              className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${
                activeThread.isOnline ? "bg-success" : "bg-base-content/20"
              }`}
            />
            <span className="text-xs text-base-content/45">
              {activeThread.isOnline ? "Online" : "Offline"} · {activeThread.model}
            </span>
          </div>
        </div>

        {/* Model badge */}
        <span className="badge badge-outline badge-sm text-base-content/50 border-base-content/20 hidden sm:inline-flex">
          {activeThread.model}
        </span>
      </div>

      {/* Messages area */}
      <div
        ref={messagesContainerRef}
        onScroll={handleScroll}
        className="flex-1 overflow-y-auto py-4 space-y-1"
        id="messages-container"
      >
        {message.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full gap-3 text-base-content/30">
            <Bot size={28} strokeWidth={1.5} />
            <p className="text-sm">Start the conversation!</p>
          </div>
        ) : (
          message.map((msg) => (
            <MessageBubble key={msg.id} message={msg} />
          ))
        )}
        {isAgentTyping && <TypingIndicator />}
        <div ref={messagesEndRef} />
      </div>

      {/* Scroll to bottom button */}
      {showScrollBtn && (
        <button
          id="scroll-to-bottom"
          onClick={scrollToBottom}
          className="absolute bottom-[88px] right-5 btn btn-circle btn-sm shadow-lg glass border-base-content/10"
          title="Scroll to bottom"
        >
          <ChevronDown size={16} />
        </button>
      )}

      {/* Input area */}
      <div
        className="flex-shrink-0 px-4 py-3 border-t border-base-content/8"
        style={{
          background: "oklch(var(--b1) / 0.7)",
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
        }}
      >
        {/* Image preview strip */}
        {imagePreview && (
          <div className="mb-2 flex items-center gap-2">
            <div className="relative w-16 h-16 rounded-xl overflow-hidden border border-base-300/40">
              <img src={imagePreview} alt="preview" className="w-full h-full object-cover" />
              <button
                id="remove-image-preview"
                onClick={() => { setImagePreview(null); setImageFile(null); }}
                className="absolute top-0.5 right-0.5 btn btn-circle btn-xs bg-base-content/60 border-0 hover:bg-error"
              >
                <X size={10} className="text-base-100" />
              </button>
            </div>
            <span className="text-xs text-base-content/40 truncate max-w-[160px]">
              {imageFile?.name}
            </span>
          </div>
        )}

        {/* Input row */}
        <div
          className="flex items-end gap-2 rounded-2xl border border-base-content/12 px-3 py-2 transition-all focus-within:border-primary/40"
          style={{ background: "oklch(var(--b2) / 0.6)" }}
        >
          {/* Image upload */}
          <button
            id="attach-image-btn"
            onClick={() => fileInputRef.current?.click()}
            className="btn btn-ghost btn-sm btn-circle flex-shrink-0 mb-0.5"
            title="Attach image"
          >
            <ImageIcon size={17} className="text-base-content/50" />
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            id="image-file-input"
            onChange={handleImageSelect}
          />

          {/* Textarea */}
          <textarea
            ref={textareaRef}
            id="chat-input"
            value={inputValue}
            onChange={handleInput}
            onKeyDown={handleKeyDown}
            placeholder="Message the agent… (⏎ to send, ⇧⏎ for newline)"
            rows={1}
            className="flex-1 bg-transparent text-sm text-base-content placeholder:text-base-content/30 resize-none outline-none leading-relaxed py-1"
            style={{ maxHeight: "140px", minHeight: "28px" }}
          />

          {/* Send button */}
          <button
            id="send-message-btn"
            onClick={handleSend}
            disabled={!inputValue.trim() && !imageFile}
            className="btn btn-primary btn-sm btn-circle flex-shrink-0 mb-0.5 transition-all disabled:opacity-30 disabled:scale-90"
            title="Send (Enter)"
          >
            <Send size={15} />
          </button>
        </div>

        <p className="text-center text-xs text-base-content/20 mt-2">
          AI can make mistakes — verify important information.
        </p>
      </div>
    </div>
  );
}
