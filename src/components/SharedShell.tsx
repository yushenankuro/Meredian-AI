"use client";

import React, { createContext, useContext, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export type Lang = "id" | "en";
export type ThemeMode = "dark" | "light";

interface AppShellContextType {
  lang: Lang;
  theme: ThemeMode;
  setLang: (l: Lang) => void;
  toggleTheme: () => void;
}

const AppShellContext = createContext<AppShellContextType>({
  lang: "id",
  theme: "dark",
  setLang: () => {},
  toggleTheme: () => {},
});

export const useAppShell = () => useContext(AppShellContext);

export function MaskedText({
  children,
  delay = 0,
  ready = true,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  ready?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const active = ready && inView;

  return (
    <span ref={ref} className={`mask-line ${className}`}>
      <span
        style={{ transitionDelay: `${delay}ms` }}
        className={`mask-line-inner ${active ? "is-in" : ""}`}
      >
        {children}
      </span>
    </span>
  );
}

export function Reveal({
  children,
  delay = 0,
  ready = true,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  ready?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const active = ready && visible;

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`reveal-transition ${
        active ? "reveal-visible" : "reveal-hidden"
      } ${className}`}
    >
      {children}
    </div>
  );
}

export function SharedShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [lang, setLangState] = useState<Lang>("id");
  const [theme, setThemeState] = useState<ThemeMode>("dark");
  const [scrollY, setScrollY] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const savedLang = window.localStorage.getItem("meridian_lang") as Lang | null;
    const savedTheme = window.localStorage.getItem("meridian_theme") as ThemeMode | null;
    if (savedLang === "id" || savedLang === "en") setLangState(savedLang);
    if (savedTheme === "dark" || savedTheme === "light") setThemeState(savedTheme);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const setLang = (next: Lang) => {
    setLangState(next);
    window.localStorage.setItem("meridian_lang", next);
  };

  const toggleTheme = () => {
    setThemeState((prev) => {
      const next = prev === "dark" ? "light" : "dark";
      window.localStorage.setItem("meridian_theme", next);
      return next;
    });
  };

  const isDark = theme === "dark";
  const nav =
    lang === "id"
      ? { home: "Beranda", architecture: "Arsitektur", insights: "Wawasan", contact: "Kontak" }
      : { home: "Home", architecture: "Architecture", insights: "Insights", contact: "Contact" };

  return (
    <AppShellContext.Provider value={{ lang, theme, setLang, toggleTheme }}>
      <div
        className={`min-h-screen flex flex-col justify-between transition-colors duration-500 ${
          isDark ? "bg-[#09090b] text-zinc-100" : "bg-[#f8fafc] text-slate-900"
        }`}
      >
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
                className={`text-sm font-semibold tracking-[0.2em] uppercase transition-all duration-300 ${
                  isDark ? "text-zinc-50" : "text-slate-900"
                }`}
              >
                Meridian <span className="text-[#1871e5]">AI</span>
              </span>
            </Link>

            <nav
              className={`hidden md:flex items-center gap-8 text-xs uppercase tracking-[0.16em] ${
                isDark ? "text-zinc-400" : "text-slate-600"
              }`}
            >
              <Link
                href="/"
                className={`transition-colors ${
                  pathname === "/"
                    ? "text-[#1871e5] font-semibold"
                    : isDark
                    ? "hover:text-white"
                    : "hover:text-[#1871e5]"
                }`}
              >
                {nav.home}
              </Link>
              <Link
                href="/arsitektur"
                className={`transition-colors ${
                  pathname === "/arsitektur"
                    ? "text-[#1871e5] font-semibold"
                    : isDark
                    ? "hover:text-white"
                    : "hover:text-[#1871e5]"
                }`}
              >
                {nav.architecture}
              </Link>
              <Link
                href="/wawasan"
                className={`transition-colors ${
                  pathname === "/wawasan"
                    ? "text-[#1871e5] font-semibold"
                    : isDark
                    ? "hover:text-white"
                    : "hover:text-[#1871e5]"
                }`}
              >
                {nav.insights}
              </Link>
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
                <span className="relative z-10 group-hover:text-white transition-colors">
                  {nav.contact}
                </span>
                <span className="relative z-10 group-hover:text-white group-hover:translate-x-0.5 transition-all">
                  →
                </span>
                <span className="absolute inset-0 bg-gradient-to-r from-[#182B64] via-[#543772] to-[#1871e5] translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
              </Link>

              <button
                type="button"
                onClick={toggleTheme}
                aria-label="Toggle theme"
                className={`w-10 h-10 rounded-full flex items-center justify-center border transition-all ${
                  isDark
                    ? "border-zinc-800 bg-zinc-950/80 text-zinc-200 hover:border-[#1871e5]"
                    : "border-slate-300 bg-white text-slate-800 hover:border-[#1871e5]"
                }`}
              >
                {isDark ? "☀" : "☾"}
              </button>

              <div ref={dropdownRef} className="relative">
                <button
                  type="button"
                  onClick={() => setLangOpen((p) => !p)}
                  className={`w-10 h-10 rounded-full flex items-center justify-center border text-xs font-mono uppercase transition-all ${
                    isDark
                      ? "border-zinc-800 bg-zinc-950/80 text-zinc-200 hover:border-[#1871e5]"
                      : "border-slate-300 bg-white text-slate-800 hover:border-[#1871e5]"
                  }`}
                >
                  {lang}
                </button>
                {langOpen && (
                  <div
                    className={`absolute right-0 mt-2 w-40 rounded-xl border shadow-xl py-1.5 z-50 ${
                      isDark
                        ? "bg-zinc-950 border-zinc-800 text-zinc-200"
                        : "bg-white border-slate-200 text-slate-800"
                    }`}
                  >
                    {(["id", "en"] as Lang[]).map((code) => (
                      <button
                        key={code}
                        type="button"
                        onClick={() => {
                          setLang(code);
                          setLangOpen(false);
                        }}
                        className="w-full px-4 py-2 text-left text-xs hover:text-[#1871e5] flex justify-between"
                      >
                        <span>{code === "id" ? "Indonesia" : "English"}</span>
                        {lang === code && <span>✓</span>}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="flex md:hidden items-center gap-2">
              <button
                type="button"
                onClick={toggleTheme}
                className={`w-9 h-9 rounded-full border text-xs ${
                  isDark ? "border-zinc-800 text-zinc-200" : "border-slate-300 text-slate-800"
                }`}
              >
                {isDark ? "☀" : "☾"}
              </button>
              <button
                type="button"
                onClick={() => setMenuOpen((p) => !p)}
                className="p-2 text-xs font-mono uppercase"
              >
                {menuOpen ? "✕" : "☰"}
              </button>
            </div>
          </div>

          {menuOpen && (
            <div
              className={`md:hidden border-b px-6 py-6 space-y-4 text-sm ${
                isDark
                  ? "bg-[#09090b]/95 border-zinc-800 text-zinc-300"
                  : "bg-white/95 border-slate-200 text-slate-700"
              }`}
            >
              <Link href="/" onClick={() => setMenuOpen(false)} className="block">
                {nav.home}
              </Link>
              <Link href="/arsitektur" onClick={() => setMenuOpen(false)} className="block">
                {nav.architecture}
              </Link>
              <Link href="/wawasan" onClick={() => setMenuOpen(false)} className="block">
                {nav.insights}
              </Link>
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

        <div className="flex-1">{children}</div>

        <footer
          className={`border-t py-12 px-6 md:px-12 ${
            isDark ? "border-zinc-900 bg-[#09090b]" : "border-slate-200 bg-[#f8fafc]"
          }`}
        >
          <div className="max-w-[1320px] mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 text-xs font-mono uppercase tracking-[0.14em] text-zinc-500">
            <div className="flex flex-wrap gap-6">
              <Link href="/" className="hover:text-[#1871e5]">
                {nav.home}
              </Link>
              <Link href="/arsitektur" className="hover:text-[#1871e5]">
                {nav.architecture}
              </Link>
              <Link href="/wawasan" className="hover:text-[#1871e5]">
                {nav.insights}
              </Link>
              <Link href="/#kontak" className="hover:text-[#1871e5]">
                {nav.contact}
              </Link>
            </div>
            <p>© {new Date().getFullYear()} Meridian AI · Jakarta · Singapore</p>
          </div>
        </footer>
      </div>
    </AppShellContext.Provider>
  );
}