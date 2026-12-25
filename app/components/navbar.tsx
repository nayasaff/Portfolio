import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

type Theme = "dark" | "light";

const STORAGE_KEY = "theme";

const LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
];

function getInitialTheme(): Theme {
  if (typeof window === "undefined") return "dark";
  const saved = window.localStorage.getItem(STORAGE_KEY);
  return saved === "light" || saved === "dark" ? saved : "dark";
}

export default function Navbar() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem(STORAGE_KEY, theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <header
      className="fixed top-0 left-0 z-20 grid h-16 w-full grid-cols-[1fr_auto_1fr] items-center border-b border-[var(--ink)]/15 bg-[var(--paper)]/80 px-[max(1rem,calc((100%-56rem)/2))] backdrop-blur-md font-['Bricolage_Grotesque',sans-serif] text-[var(--ink)] max-md:h-14 max-md:grid-cols-[1fr_auto] max-md:px-4"
      data-theme={theme}
    >
      <a
        className="justify-self-start text-lg font-bold tracking-tight text-inherit no-underline"
        href="#home"
        aria-label="Naya Safwan home"
      >
        Naya Safwan
      </a>

      <nav className="flex gap-8 max-md:hidden" aria-label="Main navigation">
        {LINKS.map((link) => (
          <a
            key={link.href}
            className="relative text-sm font-medium text-inherit no-underline after:absolute after:-bottom-1 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-[var(--ink)] after:transition-transform after:duration-180 hover:after:scale-x-100"
            href={link.href}
          >
            {link.label}
          </a>
        ))}
      </nav>

      <button
        type="button"
        className="flex cursor-pointer items-center gap-2 justify-self-end rounded-full border border-[var(--ink)] px-3 py-2 text-xs font-semibold text-inherit transition-colors duration-180 hover:bg-[var(--ink)] hover:text-[var(--paper)]"
        onClick={toggleTheme}
        aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
        aria-pressed={theme === "dark"}
        title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
      >
        {theme === "dark" ? (
          <Sun className="size-4" aria-hidden="true" />
        ) : (
          <Moon className="size-4" aria-hidden="true" />
        )}
        <span>{theme === "dark" ? "Light" : "Dark"}</span>
      </button>
    </header>
  );
}