import { Palette, Settings, LogOut, User, Zap } from "lucide-react";

interface NavbarProps {
  activeThreadName?: string;
  onThemeClick: () => void;
}

export function Navbar({ activeThreadName, onThemeClick }: NavbarProps) {
  return (
    <nav
      id="main-navbar"
      className="navbar-glass fixed top-0 left-0 right-0 z-30 border-b border-base-content/8"
      style={{
        background: "oklch(var(--b1) / 0.75)",
        backdropFilter: "blur(20px) saturate(180%)",
        WebkitBackdropFilter: "blur(20px) saturate(180%)",
        height: "60px",
      }}
    >
      <div className="navbar min-h-0 h-full px-4 max-w-full">
        <div className="navbar-start gap-3">
          <div
            className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{
              background: "linear-gradient(135deg, oklch(var(--p)) 0%, oklch(var(--s)) 100%)",
            }}
          >
            <Zap size={16} className="text-primary-content" fill="currentColor" />
          </div>
          <span
            className="font-bold text-lg tracking-tight"
            style={{
              background: "linear-gradient(90deg, oklch(var(--p)) 0%, oklch(var(--s)) 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            VibeChat
          </span>
        </div>

        <div className="navbar-center hidden md:flex">
          {activeThreadName && (
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-success animate-pulse flex-shrink-0" />
              <span className="text-sm font-medium text-base-content/70 truncate max-w-xs">
                {activeThreadName}
              </span>
            </div>
          )}
        </div>

        <div className="navbar-end gap-1">
          <button
            id="open-theme-picker"
            onClick={onThemeClick}
            className="btn btn-ghost btn-sm btn-circle"
            title="Change theme"
          >
            <Palette size={17} />
          </button>

          <button
            id="open-settings"
            className="btn btn-ghost btn-sm btn-circle"
            title="Settings"
          >
            <Settings size={17} />
          </button>

          <div className="dropdown dropdown-end">
            <div
              tabIndex={0}
              role="button"
              id="profile-menu-trigger"
              className="avatar placeholder cursor-pointer ml-1"
            >
              <div
                className="rounded-full w-8 h-8 ring ring-primary/40 ring-offset-base-100 ring-offset-1 flex items-center justify-center text-xs font-bold text-primary-content transition-all hover:ring-primary/70"
                style={{
                  background: "linear-gradient(135deg, oklch(var(--p)) 0%, oklch(var(--s)) 100%)",
                }}
              >
                You
              </div>
            </div>
            <ul
              tabIndex={0}
              className="dropdown-content menu shadow-xl bg-base-200 rounded-2xl w-48 mt-2 border border-base-300 p-1.5 text-sm"
            >
              <li>
                <a id="profile-link" href="#" className="flex items-center gap-2.5 rounded-xl">
                  <User size={14} /> Profile
                </a>
              </li>
              <li>
                <a id="settings-link" href="#" className="flex items-center gap-2.5 rounded-xl">
                  <Settings size={14} /> Settings
                </a>
              </li>
              <div className="divider my-1 h-px bg-base-300" />
              <li>
                <a id="logout-link" href="#" className="flex items-center gap-2.5 rounded-xl text-error">
                  <LogOut size={14} /> Logout
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
}
