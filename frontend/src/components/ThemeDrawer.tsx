import { Palette, X, Check } from "lucide-react";

const THEMES = [
  "light","dark","cupcake","bumblebee","emerald","corporate",
  "synthwave","retro","cyberpunk","valentine","halloween","garden",
  "forest","aqua","lofi","pastel","fantasy","wireframe","black",
  "luxury","dracula","cmyk","autumn","business","acid","lemonade",
  "night","coffee","winter","dim","nord","sunset",
];

const THEME_COLORS: Record<string, [string, string, string]> = {
  light: ["#570df8", "#f000b8", "#37cdbe"],
  dark: ["#661ae6", "#d926a9", "#1fb2a6"],
  cupcake: ["#65c3c8", "#ef9fbc", "#eeaf3a"],
  bumblebee: ["#e0a82e", "#f9d72f", "#181830"],
  emerald: ["#66cc8a", "#377cfb", "#ea5234"],
  corporate: ["#4b6bfb", "#7b92b2", "#67cba0"],
  synthwave: ["#e779c1", "#58c7f3", "#f3cc30"],
  retro: ["#ef9900", "#dc8850", "#00b0ff"],
  cyberpunk: ["#ff7598", "#75d1f0", "#c07eec"],
  valentine: ["#e96d7b", "#a991f7", "#66b1b3"],
  halloween: ["#f28c18", "#6d3a9c", "#51a800"],
  garden: ["#5c7f67", "#ecf4e7", "#b5ead7"],
  forest: ["#1eb854", "#1fd65f", "#d99330"],
  aqua: ["#09ecf3", "#966fb3", "#ffe999"],
  lofi: ["#0d0d0d", "#1a1a1a", "#262626"],
  pastel: ["#d1c1d7", "#f6cbd1", "#b4e9d6"],
  fantasy: ["#6e0b75", "#007ebd", "#108a00"],
  wireframe: ["#b8b8b8", "#b8b8b8", "#b8b8b8"],
  black: ["#343232", "#343232", "#343232"],
  luxury: ["#ffffff", "#152747", "#513448"],
  dracula: ["#ff79c6", "#bd93f9", "#ffb86c"],
  cmyk: ["#45aeee", "#e8488a", "#c59a15"],
  autumn: ["#8c0327", "#d85251", "#d59b6a"],
  business: ["#1c4f82", "#7c909a", "#e9c46a"],
  acid: ["#ff00f4", "#ff7400", "#00ffe7"],
  lemonade: ["#519903", "#e9e92e", "#f9aa1f"],
  night: ["#38bdf8", "#818cf8", "#f471b5"],
  coffee: ["#db924b", "#263e3f", "#10576d"],
  winter: ["#047aed", "#463aa1", "#c148ac"],
  dim: ["#9ca3af", "#6b7280", "#374151"],
  nord: ["#5e81ac", "#81a1c1", "#88c0d0"],
  sunset: ["#FF865B", "#fd6f9c", "#b387fa"],
};

interface ThemeDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  currentTheme: string;
  onThemeChange: (theme: string) => void;
}

export function ThemeDrawer({ isOpen, onClose, currentTheme, onThemeChange }: ThemeDrawerProps) {
  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <div
        id="theme-drawer"
        role="dialog"
        aria-label="Theme picker"
        className="fixed top-0 right-0 z-50 h-full w-80 bg-base-200 shadow-2xl flex flex-col transition-transform duration-300 ease-out"
        style={{ transform: isOpen ? "translateX(0)" : "translateX(100%)" }}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-base-300">
          <div className="flex items-center gap-2.5">
            <Palette size={18} className="text-primary" />
            <h2 className="font-semibold text-base-content text-base">Themes</h2>
          </div>
          <button
            id="close-theme-drawer"
            onClick={onClose}
            className="btn btn-ghost btn-sm btn-circle"
            aria-label="Close theme picker"
          >
            <X size={16} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          <p className="text-xs text-base-content/50 mb-3 font-medium uppercase tracking-wider">
            Pick a theme
          </p>
          <div className="grid grid-cols-2 gap-2">
            {THEMES.map((theme) => {
              const [c1, c2, c3] = THEME_COLORS[theme] ?? ["#999", "#666", "#333"];
              const active = currentTheme === theme;
              return (
                <button
                  key={theme}
                  id={`theme-btn-${theme}`}
                  onClick={() => onThemeChange(theme)}
                  className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl border text-left transition-all duration-150 hover:scale-[1.02] active:scale-95 ${
                    active
                      ? "border-primary bg-primary/10 ring-1 ring-primary"
                      : "border-base-300 hover:border-base-content/30 hover:bg-base-300/50"
                  }`}
                >
                  <div className="flex gap-0.5 flex-shrink-0">
                    <span className="w-4 h-4 rounded-l-full" style={{ background: c1 }} />
                    <span className="w-4 h-4" style={{ background: c2 }} />
                    <span className="w-4 h-4 rounded-r-full" style={{ background: c3 }} />
                  </div>
                  <span className="text-xs font-medium capitalize text-base-content/80 flex-1 truncate">
                    {theme}
                  </span>
                  {active && <Check size={12} className="text-primary flex-shrink-0" />}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}
