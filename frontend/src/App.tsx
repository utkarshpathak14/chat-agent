import { useEffect, useState } from "react";
import "./index.css";

import { AuroraBackground } from "./components/AuroraBackground";
import { ChatWindow } from "./components/ChatWindow";
import { Navbar } from "./components/Navbar";
import { Sidebar, MOCK_THREADS, Thread } from "./components/Sidebar";
import { ThemeDrawer } from "./components/ThemeDrawer";

function getInitialTheme(): string {
  if (typeof window !== "undefined") {
    return localStorage.getItem("vibechat-theme") ?? "coffee";
  }
  return "coffee";
}

export function App() {
  const [theme, setTheme] = useState<string>(getInitialTheme);
  const [isThemeOpen, setIsThemeOpen] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("vibechat-theme", theme);
  }, [theme]);

  const [threads] = useState<Thread[]>(MOCK_THREADS);
  const [activeThreadId, setActiveThreadId] = useState<string | null>(MOCK_THREADS[0]?.id ?? null);

  const activeThread = threads.find((t) => t.id === activeThreadId) ?? null;
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleNewChat = () => {
    setIsSidebarOpen(false);
  };

  const handleSelectThread = (id: string) => {
    setActiveThreadId(id);
    setIsSidebarOpen(false);
  };

  return (
    <AuroraBackground className="w-full h-full">
      <Navbar
        activeThreadName={activeThread?.name}
        onThemeClick={() => setIsThemeOpen(true)}
      />

      <div className="flex h-full pt-[60px]" style={{ height: "100dvh", paddingTop: "60px" }}>
        <Sidebar
          threads={threads}
          activeThreadId={activeThreadId}
          onSelectThread={handleSelectThread}
          onNewChat={handleNewChat}
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
        />

        <main id="chat-main" className="flex flex-1 min-w-0 overflow-hidden">
          <ChatWindow activeThread={activeThread} onOpenSidebar={() => setIsSidebarOpen(true)} />
        </main>
      </div>

      <ThemeDrawer
        isOpen={isThemeOpen}
        onClose={() => setIsThemeOpen(false)}
        currentTheme={theme}
        onThemeChange={(t) => {
          setTheme(t);
          setIsThemeOpen(false);
        }}
      />
    </AuroraBackground>
  );
}

export default App;
