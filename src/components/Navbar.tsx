"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export type Lang = "id" | "en";
export type ThemeMode = "dark" | "light";

interface NavbarProps {
  lang?: Lang;
  theme?: ThemeMode;
  onSelectLang?: (next: Lang) => void;
  onToggleTheme?: () => void;
}

function ThemeToggle({
  theme,
  onToggle,
}: {
  theme: ThemeMode;
  onToggle: () => void;
}) {
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      onClick={onToggle}
      className={`group relative w-10 h-10 rounded-full flex items-center justify-center border transition-all duration-500 ${
        isDark
          ? "border-zinc-800 bg-zinc-950/80 text-zinc-200 hover:border-[#1871e5] hover:text-white"
          : "border-slate-300 bg-white/90 text-slate-800 hover:border-[#1871e5] hover:text-[#1871e5]"
      }`}
    >
      <svg
        className={`w-4 h-4 transition-all duration-500 ${
          isDark
            ? "opacity-100 rotate-0 scale-100"
            : "opacity-0 -rotate-90 scale-50 absolute"
        }`}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
      >
        <circle cx="12" cy="12" r="4.5" />
        <path d="M12 2v2.5M12 19.5V22M4.93 4.93l1.77 1.77M17.3 17.3l1.77 1.77M2 12h2.5M19.5 12H22M4.93 19.07l1.77-1.77M17.3 6.7l1.77-1.77" />
      </svg>

      <svg
        className={`w-4 h-4 transition-all duration-500 ${
          !isDark
            ? "opacity-100 rotate-0 scale-100"
            : "opacity-0 rotate-90 scale-50 absolute"
        }`}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
      >
        <path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79Z" />
      </svg>
    </button>
  );
}

function LanguageDropdown({
  lang,
  theme,
  onSelect,
}: {
  lang: Lang;
  theme: ThemeMode;
  onSelect: (next: Lang) => void;
}) {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const isDark = theme === "dark";

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const options: { code: Lang; label: string }[] = [
    { code: "id", label: "Indonesia" },
    { code: "en", label: "English" },
  ];

  return (
    <div ref={dropdownRef} className="relative">
      <button
        type="button"
        aria-label="Select language"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className={`w-10 h-10 rounded-full flex items-center justify-center border transition-all duration-300 ${
          isDark
            ? "border-zinc-800 bg-zinc-950/80 text-zinc-200 hover:text-white hover:border-[#1871e5]"
            : "border-slate-300 bg-white/90 text-slate-800 hover:text-[#1871e5] hover:border-[#1871e5]"
        }`}
      >
        <svg
          className={`w-5 h-5 transition-transform duration-500 ${
            open ? "rotate-45" : "rotate-0"
          }`}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.6}
        >
          <circle cx="12" cy="12" r="9.5" />
          <path d="M2.5 12h19" />
          <path d="M12 2.5a14.5 14.5 0 0 1 0 19" />
          <path d="M12 2.5a14.5 14.5 0 0 0 0 19" />
        </svg>
      </button>

      {open && (
        <div
          className={`absolute right-0 mt-2 w-48 rounded-xl backdrop-blur-xl border shadow-2xl py-2 z-[70] transition-all duration-200 origin-top-right ${
            isDark
              ? "bg-zinc-950/95 border-zinc-800 text-zinc-200"
              : "bg-white/95 border-slate-200 text-slate-800"
          }`}
        >
          {options.map((opt) => {
            const active = lang === opt.code;
            return (
              <button
                key={opt.code}
                type="button"
                onClick={() => {
                  onSelect(opt.code);
                  setOpen(false);
                }}
                className={`w-full px-4 py-2.5 flex items-center justify-between text-left text-sm transition-colors ${
                  active
                    ? isDark
                      ? "text-white font-semibold bg-zinc-900/80"
                      : "text-[#1871e5] font-semibold bg-blue-50/80"
                    : isDark
                    ? "text-zinc-300 hover:text-white hover:bg-zinc-900/40"
                    : "text-slate-600 hover:text-slate-950 hover:bg-slate-100"
                }`}
              >
                <span>{opt.label}</span>
                {active ? (
                  <span
                    className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-bold ${
                      isDark ? "bg-white text-zinc-950" : "bg-[#1871e5] text-white"
                    }`}
                  >
                    ✓
                  </span>
                ) : (
                  <span className="w-3.5 h-3.5 rounded-full border border-zinc-500" />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

const NAV_TEXT = {
  id: {
    home: "Beranda",
    services: "Layanan",
    caseStudies: "Studi Kasus",
    insights: "Wawasan",
    about: "Tentang",
    contact: "Kontak",
  },
  en: {
    home: "Home",
    services: "Services",
    caseStudies: "Case Studies",
    insights: "Insights",
    about: "About",
    contact: "Contact",
  },
} as const;

export default function Navbar({
  lang: controlledLang,
  theme: controlledTheme,
  onSelectLang,
  onToggleTheme,
}: NavbarProps) {
  const pathname = usePathname();
  const [internalLang, setInternalLang] = useState<Lang>("id");
  const [internalTheme, setInternalTheme] = useState<ThemeMode>("dark");
  const [scrollY, setScrollY] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  const lang = controlledLang ?? internalLang;
  const theme = controlledTheme ?? internalTheme;
  const isDark = theme === "dark";
  const nav = NAV_TEXT[lang];

  useEffect(() => {
    if (controlledLang === undefined) {
      const savedLang = window.localStorage.getItem("meridian_lang") as Lang | null;
      if (savedLang === "id" || savedLang === "en") setInternalLang(savedLang);
    }
    if (controlledTheme === undefined) {
      const savedTheme = window.localStorage.getItem("meridian_theme") as ThemeMode | null;
      if (savedTheme === "dark" || savedTheme === "light") setInternalTheme(savedTheme);
    }
  }, [controlledLang, controlledTheme]);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleSelectLang = (next: Lang) => {
    if (onSelectLang) {
      onSelectLang(next);
    } else {
      setInternalLang(next);
      window.localStorage.setItem("meridian_lang", next);
    }
  };

  const handleToggleTheme = () => {
    if (onToggleTheme) {
      onToggleTheme();
    } else {
      setInternalTheme((prev) => {
        const next = prev === "dark" ? "light" : "dark";
        window.localStorage.setItem("meridian_theme", next);
        return next;
      });
    }
  };

  const navItems = [
    { label: nav.home, href: "/", active: pathname === "/" },
    { label: nav.services, href: "/layanan", active: pathname === "/layanan"},
    {
    label: nav.caseStudies,
    href: "/studi-kasus",
    active: pathname === "/studi-kasus",
    },
    { label: nav.insights, href: "/wawasan", active: pathname === "/wawasan" },
    { label: nav.about, href: "/tentang", active: pathname === "/tentang" },
  ];

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ease-out ${
        scrollY > 20
          ? isDark
            ? "bg-[#09090b]/85 backdrop-blur-xl border-b border-zinc-800/80 py-4"
            : "bg-[#f8fafc]/88 backdrop-blur-xl border-b border-slate-200 py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-[1320px] mx-auto px-6 md:px-12 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <span className="w-2.5 h-2.5 rounded-full bg-[#1871e5] transition-transform duration-300 group-hover:scale-125" />
          <span
            className={`text-sm font-semibold tracking-[0.2em] uppercase group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-[#7C9CFF] group-hover:via-[#C4B5FD] group-hover:to-[#1871e5] transition-all duration-300 ${
              isDark ? "text-zinc-50" : "text-slate-900"
            }`}
          >
            Meridian <span className="text-[#1871e5]">AI</span>
          </span>
        </Link>

        <nav
          className={`hidden md:flex items-center gap-7 text-xs uppercase tracking-[0.16em] ${
            isDark ? "text-zinc-400" : "text-slate-600"
          }`}
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`transition-colors duration-300 ${
                item.active
                  ? "text-[#1871e5] font-semibold"
                  : isDark
                  ? "hover:text-white"
                  : "hover:text-[#1871e5]"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-2.5">
          <Link
            href="/#kontak"
            className={`group relative inline-flex items-center gap-2 px-5 py-2.5 rounded-full border text-xs uppercase tracking-[0.14em] font-medium overflow-hidden hover:border-transparent transition-all duration-300 ${
              isDark
                ? "border-zinc-700 bg-zinc-900/70 text-zinc-100"
                : "border-slate-300 bg-white text-slate-900"
            }`}
          >
            <span className="relative z-10 group-hover:text-white transition-colors duration-300">
              {nav.contact}
            </span>
            <span className="relative z-10 group-hover:text-white group-hover:translate-x-0.5 transition-all duration-300">
              →
            </span>
            <span className="absolute inset-0 bg-gradient-to-r from-[#182B64] via-[#543772] to-[#1871e5] translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
          </Link>

          <ThemeToggle theme={theme} onToggle={handleToggleTheme} />
          <LanguageDropdown lang={lang} theme={theme} onSelect={handleSelectLang} />
        </div>

        <div className="flex md:hidden items-center gap-1.5">
          <ThemeToggle theme={theme} onToggle={handleToggleTheme} />
          <LanguageDropdown lang={lang} theme={theme} onSelect={handleSelectLang} />
          <button
            type="button"
            aria-label="Menu"
            onClick={() => setMenuOpen((prev) => !prev)}
            className={`p-2 text-xs font-mono uppercase ${
              isDark
                ? "text-zinc-300 hover:text-white"
                : "text-slate-700 hover:text-slate-950"
            }`}
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          className={`md:hidden backdrop-blur-xl border-b px-6 py-7 space-y-4 text-sm ${
            isDark
              ? "bg-[#09090b]/95 border-zinc-800 text-zinc-300"
              : "bg-white/95 border-slate-200 text-slate-700"
          }`}
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="block hover:text-[#1871e5]"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/#kontak"
            onClick={() => setMenuOpen(false)}
            className="block text-center py-3 rounded-full bg-gradient-to-r from-[#182B64] via-[#543772] to-[#1871e5] text-white font-semibold"
          >
            {nav.contact}
          </Link>
        </div>
      )}
    </header>
  );
}