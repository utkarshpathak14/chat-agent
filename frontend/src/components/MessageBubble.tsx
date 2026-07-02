import { useState } from "react";
import { Bot, User, Copy, Check, RefreshCw } from "lucide-react";

export interface Message {
  id: string;
  role: "user" | "agent";
  content: string;
  timestamp: string;
  imageUrl?: string;
  isStreaming?: boolean;
}

interface MessageBubbleProps {
  message: Message;
}

export function MessageBubble({ message }: MessageBubbleProps) {
  const [copied, setCopied] = useState(false);
  const isAgent = message.role === "agent";

  const handleCopy = () => {
    navigator.clipboard.writeText(message.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className={`flex items-end gap-2.5 px-4 py-1 group ${
        isAgent ? "flex-row animate-slide-left" : "flex-row-reverse animate-slide-right"
      }`}
    >
      {isAgent ? (
        <div className="avatar placeholder flex-shrink-0 mb-1">
          <div
            className="rounded-full w-8 h-8 flex items-center justify-center"
            style={{
              background: "linear-gradient(135deg, oklch(var(--p)) 0%, oklch(var(--s)) 100%)",
            }}
          >
            <Bot size={16} className="text-primary-content" />
          </div>
        </div>
      ) : (
        <div className="avatar placeholder flex-shrink-0 mb-1">
          <div className="bg-neutral text-neutral-content rounded-full w-8 h-8 flex items-center justify-center">
            <User size={16} />
          </div>
        </div>
      )}

      <div className={`flex flex-col max-w-[72%] ${isAgent ? "items-start" : "items-end"}`}>
        {message.imageUrl && (
          <img
            src={message.imageUrl}
            alt="attachment"
            className="rounded-xl mb-2 max-h-48 w-auto object-cover border border-base-300/30"
          />
        )}

        <div
          className={`relative px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
            isAgent
              ? "glass rounded-tl-sm text-base-content"
              : "bg-primary text-primary-content rounded-tr-sm"
          } ${message.isStreaming ? "shimmer-text" : ""}`}
        >
          <p className="whitespace-pre-wrap break-words">{message.content}</p>

          {message.isStreaming && (
            <span
              className="inline-block w-0.5 h-4 bg-current ml-0.5 align-middle"
              style={{ animation: "bounce-dot 1s ease-in-out infinite" }}
            />
          )}
        </div>

        <div
          className={`flex items-center gap-2 mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200 ${
            isAgent ? "flex-row" : "flex-row-reverse"
          }`}
        >
          <span className="text-xs text-base-content/40">{message.timestamp}</span>

          <button
            id={`copy-msg-${message.id}`}
            onClick={handleCopy}
            className="btn btn-ghost btn-xs rounded-lg h-6 min-h-0 px-1.5"
            title="Copy message"
          >
            {copied ? <Check size={11} className="text-success" /> : <Copy size={11} />}
          </button>

          {isAgent && (
            <button
              id={`regen-msg-${message.id}`}
              className="btn btn-ghost btn-xs rounded-lg h-6 min-h-0 px-1.5"
              title="Regenerate response"
            >
              <RefreshCw size={11} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
