//UPDATE data
"use client";

import React, { useEffect, useRef, useState } from "react";

type Lang = "id" | "en";
type ThemeMode = "dark" | "light";

function Preloader({
  onFinish,
  lang,
  theme,
}: {
  onFinish: () => void;
  lang: Lang;
  theme: ThemeMode;
}) {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    document.body.style.overflow = "hidden";

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        const increment =
          prev < 70
            ? Math.floor(Math.random() * 14) + 6
            : Math.floor(Math.random() * 8) + 3;
        return Math.min(100, prev + increment);
      });
    }, 45);

    return () => {
      clearInterval(interval);
      document.body.style.overflow = "";
    };
  }, []);

  useEffect(() => {
    if (progress === 100) {
      const exitTimer = setTimeout(() => {
        setExiting(true);
        document.body.style.overflow = "";
      }, 280);

      const finishTimer = setTimeout(() => {
        onFinish();
      }, 1200);

      return () => {
        clearTimeout(exitTimer);
        clearTimeout(finishTimer);
      };
    }
  }, [progress, onFinish]);

  const isDark = theme === "dark";

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col justify-between p-6 md:p-12 preloader-curtain ${
        isDark ? "bg-[#09090b] text-zinc-100" : "bg-[#f8fafc] text-slate-900"
      } ${exiting ? "-translate-y-full pointer-events-none" : "translate-y-0"}`}
    >
      <div className="flex items-center justify-between text-xs font-mono uppercase tracking-[0.2em] text-zinc-500">
        <span
          className={`flex items-center gap-2.5 ${
            isDark ? "text-zinc-200" : "text-slate-800"
          }`}
        >
          <span className="w-2 h-2 rounded-full bg-[#1871e5] animate-pulse" />
          Meridian AI
        </span>
        <span>
          {lang === "id"
            ? "Konsultan Strategi AI"
            : "Strategic AI Consultancy"}
        </span>
      </div>

      <div className="my-auto flex flex-col items-start md:items-center justify-center">
        <div className="overflow-hidden">
          <p
            className={`text-7xl sm:text-8xl md:text-[9.5rem] font-semibold tracking-tighter leading-none tabular-nums ${
              isDark ? "text-zinc-50" : "text-slate-900"
            }`}
          >
            {String(progress).padStart(2, "0")}
            <span className="font-serif italic font-normal text-[#1871e5]">
              %
            </span>
          </p>
        </div>
        <p className="mt-4 text-xs font-mono uppercase tracking-[0.22em] text-zinc-500">
          {lang === "id"
            ? "Memuat Arsitektur Kecerdasan Buatan"
            : "Initializing Intelligence Architecture"}
        </p>
      </div>

      <div className="w-full space-y-3">
        <div
          className={`h-[2px] w-full overflow-hidden ${
            isDark ? "bg-zinc-900" : "bg-slate-200"
          }`}
        >
          <div
            className="h-full bg-gradient-to-r from-[#284599] via-[#7E3B72] to-[#1871e5] transition-all duration-150 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="flex justify-between text-[11px] font-mono text-zinc-500 uppercase tracking-widest">
          <span>Jakarta · Singapore</span>
          <span>Enterprise Ready</span>
        </div>
      </div>
    </div>
  );
}

function MaskedText({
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

function Reveal({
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

function StarRating({ count = 5 }: { count?: number }) {
  return (
    <div
      className="flex items-center gap-1 mb-5"
      aria-label={`${count} / 5`}
    >
      {Array.from({ length: count }).map((_, idx) => (
        <svg
          key={idx}
          className="w-4 h-4 text-amber-400 fill-amber-400"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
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

function PhaseWaveChart({ lang, theme }: { lang: Lang; theme: ThemeMode }) {
  const [activeSeries, setActiveSeries] = useState<
    "all" | "strategy" | "architecture" | "automation"
  >("all");
  const [hoveredPhase, setHoveredPhase] = useState<number | null>(null);
  const isDark = theme === "dark";

  const phases =
    lang === "id"
      ? [
          {
            label: "Discovery",
            x: 110,
            aiUtil: "28%",
            note: "Audit kesiapan data & pemetaan peluang AI.",
          },
          {
            label: "Validation",
            x: 315,
            aiUtil: "46%",
            note: "Uji prototipe RAG & kalkulasi ROI bisnis.",
          },
          {
            label: "Architecture",
            x: 520,
            aiUtil: "72%",
            note: "Desain pipeline data, keamanan & guardrails.",
          },
          {
            label: "Rollout",
            x: 725,
            aiUtil: "88%",
            note: "Integrasi workflow, pelatihan tim & adopsi penuh.",
          },
          {
            label: "Scale & Ops",
            x: 920,
            aiUtil: "96%",
            note: "Monitoring berkelanjutan, evaluasi & optimasi skala.",
          },
        ]
      : [
          {
            label: "Discovery",
            x: 110,
            aiUtil: "28%",
            note: "Data readiness audit & high-impact AI opportunity mapping.",
          },
          {
            label: "Validation",
            x: 315,
            aiUtil: "46%",
            note: "RAG proof-of-concept & measurable ROI modeling.",
          },
          {
            label: "Architecture",
            x: 520,
            aiUtil: "72%",
            note: "Production data pipelines, security & governance guardrails.",
          },
          {
            label: "Rollout",
            x: 725,
            aiUtil: "88%",
            note: "Workflow integration, enablement & enterprise adoption.",
          },
          {
            label: "Scale & Ops",
            x: 920,
            aiUtil: "96%",
            note: "Continuous telemetry, evaluation & multi-unit scaling.",
          },
        ];

  const yLevels =
    lang === "id"
      ? [
          { label: "tinggi", y: 68 },
          { label: "sedang", y: 156 },
          { label: "rendah", y: 244 },
        ]
      : [
          { label: "high", y: 68 },
          { label: "medium", y: 156 },
          { label: "low", y: 244 },
        ];

  return (
    <div
      className={`rounded-3xl border p-6 sm:p-8 md:p-10 relative overflow-hidden transition-colors duration-500 ${
        isDark
          ? "border-zinc-800/90 bg-[#07070a]"
          : "border-slate-200 bg-white shadow-sm"
      }`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-10 w-[440px] h-[220px] rounded-full bg-[#7E3B72]/15 blur-[105px]"
      />

      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-8 relative z-10">
        <p
          className={`text-base sm:text-lg max-w-xl leading-relaxed ${
            isDark ? "text-zinc-200" : "text-slate-800"
          }`}
        >
          {lang === "id"
            ? "Transformasi AI berjalan lintas strategi, arsitektur data, dan otomasi. Kami mengelola tumpang tindih tiap fase dari awal hingga produksi."
            : "Your AI adoption runs across strategy, data architecture, and automation. We manage the overlap from start to finish."}
        </p>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <button
            type="button"
            onClick={() =>
              setActiveSeries(
                activeSeries === "strategy" ? "all" : "strategy"
              )
            }
            className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border transition-all ${
              activeSeries === "strategy"
                ? "border-[#4C73E8] bg-[#182B64]/50 text-white"
                : isDark
                ? "border-zinc-800 bg-zinc-950/80 text-zinc-300 hover:border-zinc-600 hover:text-white"
                : "border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-400"
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-[#4C73E8]" />
            <span>{lang === "id" ? "Strategi & Data" : "Strategy & Data"}</span>
          </button>

          <button
            type="button"
            onClick={() =>
              setActiveSeries(
                activeSeries === "architecture" ? "all" : "architecture"
              )
            }
            className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border transition-all ${
              activeSeries === "architecture"
                ? "border-[#A78BFA] bg-[#543772]/45 text-white"
                : isDark
                ? "border-zinc-800 bg-zinc-950/80 text-zinc-300 hover:border-zinc-600 hover:text-white"
                : "border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-400"
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-[#A78BFA]" />
            <span>{lang === "id" ? "RAG & Sistem" : "RAG & Systems"}</span>
          </button>

          <button
            type="button"
            onClick={() =>
              setActiveSeries(
                activeSeries === "automation" ? "all" : "automation"
              )
            }
            className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border transition-all ${
              activeSeries === "automation"
                ? "border-[#1871e5] bg-[#1871e5]/25 text-white"
                : isDark
                ? "border-zinc-800 bg-zinc-950/80 text-zinc-300 hover:border-zinc-600 hover:text-white"
                : "border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-400"
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-[#1871e5]" />
            <span>{lang === "id" ? "Otomasi" : "Automation"}</span>
          </button>

          <div
            className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border font-mono text-[11px] ${
              isDark
                ? "border-zinc-800/90 bg-zinc-950/90 text-zinc-300"
                : "border-slate-200 bg-slate-50 text-slate-700"
            }`}
          >
            <span
              className={`w-3 h-[1.5px] border-t border-dashed ${
                isDark ? "border-white/80" : "border-slate-800"
              }`}
            />
            <span>
              {lang === "id"
                ? "Adopsi AI per Q4 2026"
                : "AI Utilization as for Q4 2026"}
            </span>
          </div>
        </div>
      </div>

      <div className="relative w-full overflow-x-auto">
        <div className="min-w-[680px] relative">
          <svg
            viewBox="0 0 1000 280"
            className="w-full h-auto block select-none"
            role="img"
            aria-label="Commitment and AI utilization wave chart"
          >
            <defs>
              <linearGradient id="gradStrategy" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#182B64" stopOpacity="0.82" />
                <stop offset="55%" stopColor="#2A489E" stopOpacity="0.42" />
                <stop offset="100%" stopColor="#09090b" stopOpacity="0.0" />
              </linearGradient>

              <linearGradient
                id="gradArchitecture"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#543772" stopOpacity="0.78" />
                <stop offset="55%" stopColor="#7E3B72" stopOpacity="0.46" />
                <stop offset="100%" stopColor="#09090b" stopOpacity="0.02" />
              </linearGradient>

              <linearGradient
                id="gradAutomation"
                x1="15%"
                y1="0%"
                x2="95%"
                y2="80%"
              >
                <stop offset="0%" stopColor="#543772" stopOpacity="0.06" />
                <stop offset="55%" stopColor="#7E3B72" stopOpacity="0.52" />
                <stop offset="100%" stopColor="#1871e5" stopOpacity="0.38" />
              </linearGradient>
            </defs>

            {yLevels.map((lvl) => (
              <g key={lvl.label}>
                <line
                  x1="92"
                  y1={lvl.y}
                  x2="985"
                  y2={lvl.y}
                  stroke={
                    isDark ? "rgba(255,255,255,0.06)" : "rgba(15,23,42,0.08)"
                  }
                  strokeWidth="1"
                />
                <text
                  x="12"
                  y={lvl.y + 4}
                  fill={isDark ? "#a1a1aa" : "#64748b"}
                  fontSize="12"
                  fontFamily="var(--font-inter), sans-serif"
                >
                  {lvl.label}
                </text>
              </g>
            ))}

            {phases.map((p) => (
              <line
                key={p.label}
                x1={p.x}
                y1="24"
                x2={p.x}
                y2="255"
                stroke={
                  isDark ? "rgba(255,255,255,0.05)" : "rgba(15,23,42,0.06)"
                }
                strokeWidth="1"
              />
            ))}

            <g
              className="transition-opacity duration-500"
              style={{
                opacity:
                  activeSeries === "all" || activeSeries === "strategy" ? 1 : 0.14,
              }}
            >
              <path
                d="M 92 108 C 210 112, 290 158, 415 196 C 535 232, 690 245, 985 248 L 985 256 L 92 256 Z"
                fill="url(#gradStrategy)"
              />
            </g>

            <g
              className="transition-opacity duration-500"
              style={{
                opacity:
                  activeSeries === "all" || activeSeries === "architecture"
                    ? 1
                    : 0.14,
              }}
            >
              <path
                d="M 92 224 C 240 226, 390 102, 535 104 C 675 106, 780 218, 985 232 L 985 256 L 92 256 Z"
                fill="url(#gradArchitecture)"
              />
            </g>

            <g
              className="transition-opacity duration-500"
              style={{
                opacity:
                  activeSeries === "all" || activeSeries === "automation"
                    ? 1
                    : 0.14,
              }}
            >
              <path
                d="M 92 248 C 360 248, 560 224, 720 118 C 815 56, 900 84, 985 162 L 985 256 L 92 256 Z"
                fill="url(#gradAutomation)"
              />
            </g>

            <path
              d="M 92 126 C 240 134, 420 226, 635 224 C 775 222, 855 48, 985 132"
              fill="none"
              stroke={isDark ? "rgba(255,255,255,0.78)" : "rgba(84,55,114,0.8)"}
              strokeWidth="1.75"
              strokeDasharray="5 6"
            />

            {phases.map((p, idx) => (
              <g
                key={p.label}
                onMouseEnter={() => setHoveredPhase(idx)}
                onMouseLeave={() => setHoveredPhase(null)}
                className="cursor-pointer"
              >
                <rect
                  x={p.x - 55}
                  y="20"
                  width="110"
                  height="238"
                  fill="transparent"
                />
                {hoveredPhase === idx && (
                  <line
                    x1={p.x}
                    y1="24"
                    x2={p.x}
                    y2="255"
                    stroke="rgba(24, 113, 229, 0.9)"
                    strokeWidth="1.25"
                    strokeDasharray="3 3"
                  />
                )}
              </g>
            ))}
          </svg>

          <div
            className={`grid grid-cols-5 pt-3 border-t text-xs sm:text-sm ${
              isDark ? "border-zinc-800/80" : "border-slate-200"
            }`}
          >
            {phases.map((p, idx) => (
              <button
                key={p.label}
                type="button"
                onMouseEnter={() => setHoveredPhase(idx)}
                onMouseLeave={() => setHoveredPhase(null)}
                onClick={() => setHoveredPhase(hoveredPhase === idx ? null : idx)}
                className={`text-left pr-2 transition-colors ${
                  hoveredPhase === idx
                    ? isDark
                      ? "text-white font-medium"
                      : "text-[#1871e5] font-semibold"
                    : isDark
                    ? "text-zinc-400 hover:text-white"
                    : "text-slate-600 hover:text-slate-950"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div
        className={`mt-5 pt-4 border-t flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs ${
          isDark
            ? "border-zinc-900 text-zinc-400"
            : "border-slate-200 text-slate-600"
        }`}
      >
        <span className="font-mono text-zinc-500">
          {lang === "id" ? "Komitmen / Fase" : "Commitment / Phase"}
        </span>
        {hoveredPhase !== null ? (
          <p className={isDark ? "text-zinc-200" : "text-slate-800"}>
            <span className="text-[#1871e5] font-mono mr-2 font-semibold">
              {phases[hoveredPhase].label} · AI {phases[hoveredPhase].aiUtil}
            </span>
            {phases[hoveredPhase].note}
          </p>
        ) : (
          <p className="text-zinc-500">
            {lang === "id"
              ? "Arahkan atau klik fase maupun tombol warna untuk memfilter alur."
              : "Hover or click a phase or color pill to inspect and filter the track."}
          </p>
        )}
      </div>
    </div>
  );
}

const CLIENT_LOGOS = [
  { name: "Nusantara Bank", darkSrc: "/logos/logo1.png", lightSrc: "/logos/logo1dark.png" },
  { name: "MedikaCare Group", darkSrc: "/logos/logo1.png", lightSrc: "/logos/logo1dark.png" },
  { name: "Logistik Prima", darkSrc: "/logos/logo1.png", lightSrc: "/logos/logo1dark.png" },
  { name: "Karsa Retail", darkSrc: "/logos/logo1.png", lightSrc: "/logos/logo1dark.png" },
  { name: "Artha Finansial", darkSrc: "/logos/logo1.png", lightSrc: "/logos/logo1dark.png" },
  { name: "Sentra Manufaktur", darkSrc: "/logos/logo1.png", lightSrc: "/logos/logo1dark.png" },
  { name: "Veloce Telecom", darkSrc: "/logos/logo1.png", lightSrc: "/logos/logo1dark.png" },
  { name: "Cakrawala Energy", darkSrc: "/logos/logo1.png", lightSrc: "/logos/logo1dark.png" },
];

const COPY = {
  id: {
    nav: {
      about: "Tentang",
      services: "Layanan",
      cases: "Studi Kasus",
      testimonials: "Testimoni",
      contact: "Kontak",
    },
    hero: {
      kicker: "AI Strategy · Enterprise RAG · Intelligent Systems",
      line1: "Arsitektur AI yang",
      line1Italic: "presisi,",
      line2: "dirancang untuk",
      line2Italic: "skala bisnis.",
      desc: "Kami mendampingi organisasi merumuskan strategi kecerdasan buatan, mengintegrasikan data internal secara aman, dan mengotomatisasi proses inti dengan dampak yang terukur.",
      ctaPrimary: "Jadwalkan Konsultasi",
      ctaSecondary: "Studi Kasus",
    },
    social: {
      heading: "Dipercaya 120+ Perusahaan & Institusi",
      badge: "VERIFIED ENTERPRISE TRACK RECORD",
      metrics: [
        { index: "01", value: "120+", label: "Organisasi & institusi mitra" },
        { index: "02", value: "3.4x", label: "Rata-rata ROI tahun pertama" },
        { index: "03", value: "ISO 27001", label: "Kepatuhan keamanan & privasi" },
        { index: "04", value: "99.9%", label: "Reliabilitas sistem produksi" },
      ],
    },
    about: {
      kicker: "01 / Tentang Kami",
      line1: "Konsultasi AI yang fokus",
      line2Italic: "pada eksekusi nyata.",
      imageUrl:
        "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80",
      p1: "Meridian AI membantu perusahaan menavigasi adopsi kecerdasan buatan secara terstruktur—tanpa terjebak jargon atau proyek percobaan yang berhenti di tengah jalan.",
      p2: "Visi kami adalah menjadikan AI sebagai kapabilitas operasional yang aman, transparan, dan terukur. Keunggulan kami terletak pada kombinasi strategi bisnis, rekayasa sistem data, serta independensi penuh dari vendor model tertentu.",
      pillars: [
        {
          tag: "VISI",
          text: "Menjadi mitra rujukan transformasi AI enterprise yang beretika dan berdampak.",
        },
        {
          tag: "MISI",
          text: "Menghadirkan solusi AI berbasis data akurat dengan tata kelola yang dapat diaudit.",
        },
        {
          tag: "KEUNGGULAN",
          text: "Tim konsultan senior, arsitektur agnostik model, dan fokus pada ROI terukur.",
        },
      ],
    },
    services: {
      kicker: "02 / Layanan Utama",
      line1: "Kapabilitas inti untuk",
      line2Italic: "setiap tahap adopsi.",
      desc: "Dirancang modular agar dapat dimulai dari asesmen strategis hingga sistem produksi penuh.",
      items: [
        {
          code: "01 / ADVISORY",
          title: "AI Strategy & Readiness",
          description:
            "Evaluasi kesiapan data, infrastruktur, dan alur kerja bisnis untuk menyusun peta jalan implementasi AI yang realistis dan terukur.",
          benefit:
            "Menghindari eksperimen AI mahal yang tidak berdampak pada bottom-line.",
          deliverables: [
            "Data Maturity Audit",
            "ROI Modeling",
            "90-Day Execution Blueprint",
          ],
        },
        {
          code: "02 / KNOWLEDGE",
          title: "Enterprise RAG & Custom LLM",
          description:
            "Asisten cerdas berbasis repositori dokumen internal perusahaan lengkap dengan sitasi sumber akurat dan pembatasan akses per peran.",
          benefit:
            "Akses jawaban berbasis SOP & kebijakan internal dalam hitungan detik.",
          deliverables: [
            "Hybrid Vector Search",
            "Role-Based Access Control",
            "Zero-Hallucination Guard",
          ],
        },
        {
          code: "03 / AUTOMATION",
          title: "Intelligent Workflow Automation",
          description:
            "Otomatisasi ekstraksi dokumen, pemrosesan klaim, rekonsiliasi data, dan triase layanan dengan kontrol human-in-the-loop.",
          benefit: "Mengurangi beban kerja manual berulang hingga 65%.",
          deliverables: [
            "Multi-Modal Document OCR",
            "ERP & CRM Integration",
            "Human-in-the-Loop UI",
          ],
        },
        {
          code: "04 / GOVERNANCE",
          title: "AI Governance & Security",
          description:
            "Penerapan guardrails keamanan prompt, enkripsi data sensitif, evaluasi akurasi model, serta kerangka kepatuhan regulasi.",
          benefit:
            "Keamanan data perusahaan terjaga penuh tanpa kebocoran ke publik.",
          deliverables: [
            "PII Redaction Layer",
            "Automated Eval Pipeline",
            "Regulatory Compliance",
          ],
        },
      ],
    },
    cases: {
      kicker: "03 / Portofolio & Studi Kasus",
      headingPrefix: "Bukti implementasi dengan",
      headingItalic: "hasil terukur.",
      items: [
        {
          id: "nusantara",
          num: "CASE 01",
          client: "Nusantara Bank",
          sector: "Perbankan & Keuangan",
          title: "Asisten Kepatuhan & Regulasi Internal Berbasis Enterprise RAG",
          beforeAfter:
            "Before: Pencarian SOP manual 45 menit → After: Jawaban tersitasi 3 menit.",
          impact: "-71% waktu riset",
          image:
            "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=960&q=80",
        },
        {
          id: "logistik",
          num: "CASE 02",
          client: "Logistik Prima",
          sector: "Rantai Pasok & Distribusi",
          title:
            "Otomatisasi Ekstraksi Dokumen Pengiriman & Prediksi Stok Multi-Gudang",
          beforeAfter:
            "Before: Input faktur manual rentan selisih → After: Akurasi ekstraksi 99.2%.",
          impact: "-28% stok berlebih",
          image:
            "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=960&q=80",
        },
        {
          id: "medikacare",
          num: "CASE 03",
          client: "MedikaCare Group",
          sector: "Layanan Kesehatan",
          title: "Sistem Triase & Ringkasan Otomatis Interaksi Layanan Pasien",
          beforeAfter:
            "Before: Antrean eskalasi lambat → After: Respons awal 2.8x lebih cepat.",
          impact: "94% kepuasan user",
          image:
            "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=960&q=80",
        },
        {
          id: "karsa",
          num: "CASE 04",
          client: "Karsa Retail",
          sector: "Omnichannel Commerce",
          title: "Mesin Rekomendasi Katalog & Peramalan Permintaan Musiman",
          beforeAfter:
            "Before: Kampanye seragam margin tipis → After: Konversi keranjang naik 31%.",
          impact: "+31% konversi",
          image:
            "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=960&q=80",
        },
      ],
    },
    testimonials: {
      kicker: "04 / Testimoni Klien",
      line1: "Dipercaya oleh para",
      line2Italic: "pemimpin transformasi.",
      items: [
        {
          rating: 5,
          quote:
            "Meridian AI membantu kami memilah inisiatif AI yang benar-benar menghasilkan efisiensi operasional. Dalam 10 minggu, sistem berjalan stabil di produksi.",
          name: "Hendrawan Wijaya",
          role: "VP of Digital Transformation",
          company: "Nusantara Bank",
        },
        {
          rating: 5,
          quote:
            "Pendekatan keamanan data dan tata kelola mereka membuat tim IT serta legal kami yakin sejak hari pertama. Kini dipakai ratusan staf setiap hari.",
          name: "Ratna Kusuma",
          role: "Chief Information Officer",
          company: "MedikaCare Group",
        },
        {
          rating: 5,
          quote:
            "Bukan sekadar teori, tim konsultan mereka turun langsung merapikan arsitektur data hingga memberikan penghematan biaya nyata pada kuartal pertama.",
          name: "Bima Prakoso",
          role: "Head of Operations",
          company: "Logistik Prima",
        },
        {
          rating: 5,
          quote:
            "Kualitas rekayasa dan kejelasan komunikasi mereka sangat terstruktur. Setiap fase memiliki metrik keberhasilan yang jelas bagi manajemen.",
          name: "Clarissa Tan",
          role: "Director of Product & Data",
          company: "Karsa Retail",
        },
      ],
    },
    contact: {
      kicker: "05 / Kontak & Konsultasi",
      line1: "Mulai diskusi",
      line2Italic: "strategi AI Anda.",
      desc: "Sampaikan tantangan atau rencana implementasi AI di organisasi Anda. Tim konsultan kami siap membantu memetakan langkah yang paling tepat.",
      emailLabel: "EMAIL",
      phoneLabel: "TELEPON",
      phoneVal: "(021) 5098-7654",
      addressLabel: "ALAMAT KANTOR",
      addressVal:
        "Menara Sudirman Lt. 18, Jl. Jend. Sudirman Kav. 60, Jakarta Selatan 12190",
      successTitle: "Permintaan konsultasi terkirim.",
      successBody:
        "Konsultan kami akan menghubungi Anda maksimal dalam 1x24 jam kerja.",
      resetBtn: "Kirim pesan lain",
      nameLabel: "Nama Lengkap *",
      namePlaceholder: "Andi Pratama",
      emailInputLabel: "Email Kerja *",
      emailPlaceholder: "andi@perusahaan.co.id",
      companyLabel: "Nama Perusahaan",
      companyPlaceholder: "PT Nusantara Digital",
      serviceLabel: "Layanan Utama",
      briefLabel: "Ringkasan Kebutuhan *",
      briefPlaceholder:
        "Ceritakan secara singkat tujuan bisnis, proses yang ingin diotomatisasi, atau kebutuhan sistem AI Anda...",
      submitBtn: "Kirim Permintaan Konsultasi →",
    },
    footer: {
      rights:
        "PT Meridian Konsultan Kecerdasan Buatan. All Rights Reserved.",
      location: "Jakarta Selatan · Indonesia",
    },
  },
  en: {
    nav: {
      about: "About",
      services: "Services",
      cases: "Case Studies",
      testimonials: "Testimonials",
      contact: "Contact",
    },
    hero: {
      kicker: "AI Strategy · Enterprise RAG · Intelligent Systems",
      line1: "AI architecture that is",
      line1Italic: "precise,",
      line2: "engineered for",
      line2Italic: "enterprise scale.",
      desc: "We partner with organizations to shape AI strategy, connect internal knowledge securely, and automate core workflows with measurable outcomes.",
      ctaPrimary: "Book a Consultation",
      ctaSecondary: "Case Studies",
    },
    social: {
      heading: "Trusted by 120+ Enterprises & Institutions",
      badge: "VERIFIED ENTERPRISE TRACK RECORD",
      metrics: [
        { index: "01", value: "120+", label: "Partner organizations" },
        { index: "02", value: "3.4x", label: "Average first-year ROI" },
        { index: "03", value: "ISO 27001", label: "Security & privacy compliance" },
        { index: "04", value: "99.9%", label: "Production system reliability" },
      ],
    },
    about: {
      kicker: "01 / About Us",
      line1: "AI advisory focused",
      line2Italic: "on real execution.",
      imageUrl:
        "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80",
      p1: "Meridian AI helps enterprises navigate AI adoption with discipline—moving past buzzwords and stalled proof-of-concepts into dependable operations.",
      p2: "Our vision is to make AI a safe, transparent, and measurable capability. What sets us apart is combining business strategy, data engineering, and complete model independence.",
      pillars: [
        {
          tag: "VISION",
          text: "To be a trusted benchmark for ethical, high-impact enterprise AI transformation.",
        },
        {
          tag: "MISSION",
          text: "Deliver grounded AI systems backed by accurate data and auditable governance.",
        },
        {
          tag: "ADVANTAGE",
          text: "Senior practitioners, model-agnostic architecture, and clear ROI accountability.",
        },
      ],
    },
    services: {
      kicker: "02 / Core Services",
      line1: "Foundational capabilities for",
      line2Italic: "every stage of adoption.",
      desc: "Modular engagements designed to scale from strategic readiness to full production.",
      items: [
        {
          code: "01 / ADVISORY",
          title: "AI Strategy & Readiness",
          description:
            "Assess data maturity, infrastructure, and business workflows to build a realistic, high-ROI AI roadmap.",
          benefit:
            "Avoid costly AI experiments that fail to move core business metrics.",
          deliverables: [
            "Data Maturity Audit",
            "ROI Modeling",
            "90-Day Execution Blueprint",
          ],
        },
        {
          code: "02 / KNOWLEDGE",
          title: "Enterprise RAG & Custom LLM",
          description:
            "Internal knowledge assistants grounded in company documents with source citations and role-based access control.",
          benefit:
            "Instant, verifiable answers from internal SOPs and policies.",
          deliverables: [
            "Hybrid Vector Search",
            "Role-Based Access Control",
            "Zero-Hallucination Guard",
          ],
        },
        {
          code: "03 / AUTOMATION",
          title: "Intelligent Workflow Automation",
          description:
            "Automate document extraction, claims handling, data reconciliation, and service triage with human-in-the-loop oversight.",
          benefit: "Cut repetitive manual workload by up to 65%.",
          deliverables: [
            "Multi-Modal Document OCR",
            "ERP & CRM Integration",
            "Human-in-the-Loop UI",
          ],
        },
        {
          code: "04 / GOVERNANCE",
          title: "AI Governance & Security",
          description:
            "Implement prompt guardrails, sensitive data protection, automated model evaluation, and regulatory alignment.",
          benefit:
            "Keep proprietary company data protected with zero public leakage.",
          deliverables: [
            "PII Redaction Layer",
            "Automated Eval Pipeline",
            "Regulatory Compliance",
          ],
        },
      ],
    },
    cases: {
      kicker: "03 / Portfolio & Case Studies",
      headingPrefix: "Proven deployments with",
      headingItalic: "measurable impact.",
      items: [
        {
          id: "nusantara",
          num: "CASE 01",
          client: "Nusantara Bank",
          sector: "Banking & Finance",
          title: "Internal Compliance & Policy Assistant Powered by Enterprise RAG",
          beforeAfter:
            "Before: 45-min manual SOP lookup → After: Cited answers in 3 mins.",
          impact: "-71% research time",
          image:
            "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=960&q=80",
        },
        {
          id: "logistik",
          num: "CASE 02",
          client: "Logistik Prima",
          sector: "Supply Chain & Logistics",
          title:
            "Automated Shipment Document Extraction & Multi-Warehouse Stock Forecasting",
          beforeAfter:
            "Before: Error-prone manual invoices → After: 99.2% extraction accuracy.",
          impact: "-28% overstock",
          image:
            "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=960&q=80",
        },
        {
          id: "medikacare",
          num: "CASE 03",
          client: "MedikaCare Group",
          sector: "Healthcare",
          title: "Patient Service Triage & Automated Interaction Summarization",
          beforeAfter:
            "Before: Slow escalation queues → After: 2.8x faster initial response.",
          impact: "94% user satisfaction",
          image:
            "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=960&q=80",
        },
        {
          id: "karsa",
          num: "CASE 04",
          client: "Karsa Retail",
          sector: "Omnichannel Commerce",
          title: "Catalog Recommendation Engine & Seasonal Demand Forecasting",
          beforeAfter:
            "Before: Flat promotions with thin margin → After: +31% cart conversion.",
          impact: "+31% conversion",
          image:
            "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=960&q=80",
        },
      ],
    },
    testimonials: {
      kicker: "04 / Client Testimonials",
      line1: "Trusted by leaders",
      line2Italic: "driving transformation.",
      items: [
        {
          rating: 5,
          quote:
            "Meridian AI helped us prioritize AI initiatives that actually move operational efficiency. Within 10 weeks, the system was running reliably in production.",
          name: "Hendrawan Wijaya",
          role: "VP of Digital Transformation",
          company: "Nusantara Bank",
        },
        {
          rating: 5,
          quote:
            "Their data security and governance approach gave our IT and legal teams confidence from day one. Hundreds of staff now use it daily.",
          name: "Ratna Kusuma",
          role: "Chief Information Officer",
          company: "MedikaCare Group",
        },
        {
          rating: 5,
          quote:
            "Far beyond theory, their consultants worked hands-on to clean our data architecture and delivered tangible cost savings in the first quarter.",
          name: "Bima Prakoso",
          role: "Head of Operations",
          company: "Logistik Prima",
        },
        {
          rating: 5,
          quote:
            "Engineering rigor and clear communication throughout. Every milestone carried clear business metrics for executive leadership.",
          name: "Clarissa Tan",
          role: "Director of Product & Data",
          company: "Karsa Retail",
        },
      ],
    },
    contact: {
      kicker: "05 / Contact & Advisory",
      line1: "Start a conversation on",
      line2Italic: "your AI strategy.",
      desc: "Share your challenges or upcoming AI initiatives. Our advisory team will help map out the right path forward.",
      emailLabel: "EMAIL",
      phoneLabel: "PHONE",
      phoneVal: "(021) 5098-7654",
      addressLabel: "OFFICE",
      addressVal:
        "Menara Sudirman Fl. 18, Jl. Jend. Sudirman Kav. 60, South Jakarta 12190",
      successTitle: "Consultation request received.",
      successBody:
        "Our advisory team will follow up within 1 business day.",
      resetBtn: "Send another message",
      nameLabel: "Full Name *",
      namePlaceholder: "Andi Pratama",
      emailInputLabel: "Work Email *",
      emailPlaceholder: "andi@company.com",
      companyLabel: "Company",
      companyPlaceholder: "PT Nusantara Digital",
      serviceLabel: "Primary Service",
      briefLabel: "Project Brief *",
      briefPlaceholder:
        "Briefly share your business goals, workflows to automate, or AI system requirements...",
      submitBtn: "Send Consultation Request →",
    },
    footer: {
      rights:
        "PT Meridian Konsultan Kecerdasan Buatan. All Rights Reserved.",
      location: "South Jakarta · Indonesia",
    },
  },
} as const;

export default function MeridianStudioPage() {
  const [lang, setLang] = useState<Lang>("id");
  const [theme, setTheme] = useState<ThemeMode>("dark");
  const [localePulse, setLocalePulse] = useState(false);

  const t = COPY[lang];
  const isDark = theme === "dark";

  const [isLoaded, setIsLoaded] = useState(false);
  const [showPreloader, setShowPreloader] = useState(true);
  const [scrollY, setScrollY] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [activeServiceIdx, setActiveServiceIdx] = useState<number>(0);

  const cursorDotRef = useRef<HTMLDivElement>(null);
  const cursorRingRef = useRef<HTMLDivElement>(null);
  const mousePos = useRef({ x: -100, y: -100 });
  const ringPos = useRef({ x: -100, y: -100 });
  const [cursorLabel, setCursorLabel] = useState<string | null>(null);
  const [cursorActive, setCursorActive] = useState(false);

  const [heroMouse, setHeroMouse] = useState({ x: 50, y: 30 });

  const caseSectionRef = useRef<HTMLElement>(null);
  const caseTrackRef = useRef<HTMLDivElement>(null);
  const [caseTranslateX, setCaseTranslateX] = useState(0);
  const [caseProgress, setCaseProgress] = useState(0);

  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    service: "AI Strategy & Readiness",
    brief: "",
  });

  const triggerLocaleAnim = () => {
    setLocalePulse(true);
    window.setTimeout(() => setLocalePulse(false), 380);
  };

  const handleSelectLang = (next: Lang) => {
    if (next === lang) return;
    setLang(next);
    triggerLocaleAnim();
  };

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
    triggerLocaleAnim();
  };

  const handlePreloaderFinish = () => {
    setShowPreloader(false);
    setIsLoaded(true);
  };

  useEffect(() => {
    const safetyTimer = setTimeout(() => setIsLoaded(true), 1250);
    return () => clearTimeout(safetyTimer);
  }, []);

  useEffect(() => {
    let rafId: number;

    const onMouseMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY };

      if (cursorDotRef.current) {
        cursorDotRef.current.style.transform = `translate3d(${e.clientX - 4}px, ${
          e.clientY - 4
        }px, 0)`;
      }

      const target = e.target as HTMLElement | null;
      const customLabelEl = target?.closest("[data-cursor]") as HTMLElement | null;
      const interactiveEl = target?.closest(
        "a, button, article, input, select, textarea"
      );

      if (customLabelEl) {
        setCursorLabel(customLabelEl.getAttribute("data-cursor"));
        setCursorActive(true);
      } else if (interactiveEl) {
        setCursorLabel(null);
        setCursorActive(true);
      } else {
        setCursorLabel(null);
        setCursorActive(false);
      }
    };

    const animateRing = () => {
      ringPos.current.x += (mousePos.current.x - ringPos.current.x) * 0.16;
      ringPos.current.y += (mousePos.current.y - ringPos.current.y) * 0.16;

      if (cursorRingRef.current) {
        cursorRingRef.current.style.transform = `translate3d(${ringPos.current.x}px, ${ringPos.current.y}px, 0) translate(-50%, -50%)`;
      }

      rafId = requestAnimationFrame(animateRing);
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    rafId = requestAnimationFrame(animateRing);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      setScrollY(window.scrollY);

      if (caseSectionRef.current && caseTrackRef.current) {
        const rect = caseSectionRef.current.getBoundingClientRect();
        const maxScrollable = rect.height - window.innerHeight;

        if (maxScrollable > 0) {
          const progress = Math.max(0, Math.min(1, -rect.top / maxScrollable));
          setCaseProgress(progress);

          const maxShift = Math.max(
            0,
            caseTrackRef.current.scrollWidth - window.innerWidth + 80
          );
          setCaseTranslateX(-progress * maxShift);
        }
      }

      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(handleScroll);
        ticking = true;
      }
    };

    handleScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  const handleHeroMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setHeroMouse({ x, y });
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div
      className={`min-h-screen relative transition-colors duration-500 ${
        isDark ? "bg-[#09090b] text-zinc-100" : "bg-[#f8fafc] text-slate-900"
      }`}
    >
      {showPreloader && (
        <Preloader onFinish={handlePreloaderFinish} lang={lang} theme={theme} />
      )}

      <div
        ref={cursorDotRef}
        aria-hidden="true"
        className="hidden lg:block pointer-events-none fixed top-0 left-0 z-[95] w-2 h-2 rounded-full bg-[#1871e5]"
      />
      <div
        ref={cursorRingRef}
        aria-hidden="true"
        className="hidden lg:flex pointer-events-none fixed top-0 left-0 z-[94] items-center justify-center rounded-full transition-[width,height,background-color,border-color] duration-300 ease-out"
        style={{
          width: cursorLabel ? 76 : cursorActive ? 46 : 28,
          height: cursorLabel ? 76 : cursorActive ? 46 : 28,
          border: cursorLabel
            ? "1px solid rgba(24, 113, 229, 0.9)"
            : cursorActive
            ? "1px solid rgba(24, 113, 229, 0.65)"
            : isDark
            ? "1px solid rgba(255, 255, 255, 0.22)"
            : "1px solid rgba(15, 23, 42, 0.25)",
          backgroundColor: cursorLabel
            ? "rgba(24, 113, 229, 0.92)"
            : cursorActive
            ? "rgba(24, 113, 229, 0.10)"
            : "transparent",
        }}
      >
        {cursorLabel && (
          <span className="text-[10px] font-mono font-bold tracking-[0.16em] text-white uppercase">
            {cursorLabel}
          </span>
        )}
      </div>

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
          <a href="#" className="flex items-center gap-3 group">
            <span className="w-2.5 h-2.5 rounded-full bg-[#1871e5] transition-transform duration-300 group-hover:scale-125" />
            <span
              className={`text-sm font-semibold tracking-[0.2em] uppercase group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-[#7C9CFF] group-hover:via-[#C4B5FD] group-hover:to-[#1871e5] transition-all duration-300 ${
                isDark ? "text-zinc-50" : "text-slate-900"
              }`}
            >
              Meridian <span className="text-[#1871e5]">AI</span>
            </span>
          </a>

          <nav
            className={`hidden md:flex items-center gap-8 text-xs uppercase tracking-[0.16em] ${
              isDark ? "text-zinc-400" : "text-slate-600"
            }`}
          >
            <a
              href="#tentang"
              className={`transition-colors duration-300 ${
                isDark ? "hover:text-white" : "hover:text-[#1871e5]"
              }`}
            >
              {t.nav.about}
            </a>
            <a
              href="#layanan"
              className={`transition-colors duration-300 ${
                isDark ? "hover:text-white" : "hover:text-[#1871e5]"
              }`}
            >
              {t.nav.services}
            </a>
            <a
              href="#portofolio"
              className={`transition-colors duration-300 ${
                isDark ? "hover:text-white" : "hover:text-[#1871e5]"
              }`}
            >
              {t.nav.cases}
            </a>
            <a
              href="#testimoni"
              className={`transition-colors duration-300 ${
                isDark ? "hover:text-white" : "hover:text-[#1871e5]"
              }`}
            >
              {t.nav.testimonials}
            </a>
          </nav>

          <div className="hidden md:flex items-center gap-2.5">
            <a
              href="#kontak"
              className={`group relative inline-flex items-center gap-2 px-5 py-2.5 rounded-full border text-xs uppercase tracking-[0.14em] font-medium overflow-hidden hover:border-transparent transition-all duration-300 ${
                isDark
                  ? "border-zinc-700 bg-zinc-900/70 text-zinc-100"
                  : "border-slate-300 bg-white text-slate-900"
              }`}
            >
              <span className="relative z-10 group-hover:text-white transition-colors duration-300">
                {t.nav.contact}
              </span>
              <span className="relative z-10 group-hover:text-white group-hover:translate-x-0.5 transition-all duration-300">
                →
              </span>
              <span className="absolute inset-0 bg-gradient-to-r from-[#182B64] via-[#543772] to-[#1871e5] translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
            </a>

            <ThemeToggle theme={theme} onToggle={handleToggleTheme} />
            <LanguageDropdown
              lang={lang}
              theme={theme}
              onSelect={handleSelectLang}
            />
          </div>

          <div className="flex md:hidden items-center gap-1.5">
            <ThemeToggle theme={theme} onToggle={handleToggleTheme} />
            <LanguageDropdown
              lang={lang}
              theme={theme}
              onSelect={handleSelectLang}
            />
            <button
              type="button"
              aria-label="Menu"
              onClick={() => setMenuOpen(!menuOpen)}
              className={`p-2 ${
                isDark
                  ? "text-zinc-300 hover:text-white"
                  : "text-slate-700 hover:text-slate-950"
              }`}
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {menuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.6}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.6}
                    d="M4 7h16M4 12h16M4 17h16"
                  />
                )}
              </svg>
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
            <a
              href="#tentang"
              onClick={() => setMenuOpen(false)}
              className="block hover:text-[#1871e5]"
            >
              {t.nav.about}
            </a>
            <a
              href="#layanan"
              onClick={() => setMenuOpen(false)}
              className="block hover:text-[#1871e5]"
            >
              {t.nav.services}
            </a>
            <a
              href="#portofolio"
              onClick={() => setMenuOpen(false)}
              className="block hover:text-[#1871e5]"
            >
              {t.nav.cases}
            </a>
            <a
              href="#testimoni"
              onClick={() => setMenuOpen(false)}
              className="block hover:text-[#1871e5]"
            >
              {t.nav.testimonials}
            </a>
            <a
              href="#kontak"
              onClick={() => setMenuOpen(false)}
              className="block text-center py-3 rounded-full bg-gradient-to-r from-[#182B64] via-[#543772] to-[#1871e5] text-white font-semibold"
            >
              {t.nav.contact}
            </a>
          </div>
        )}
      </header>

      <div
        className={`transition-all duration-500 ${
          localePulse ? "opacity-85 scale-[0.998]" : "opacity-100 scale-100"
        }`}
      >
        <section
          onMouseMove={handleHeroMouseMove}
          className={`relative min-h-screen flex flex-col justify-between pt-32 pb-14 md:pt-40 md:pb-16 bg-architectural-grid overflow-hidden border-b transition-colors duration-500 ${
            isDark ? "border-zinc-900" : "border-slate-200"
          }`}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-500"
            style={{
              background: `radial-gradient(640px circle at ${heroMouse.x}% ${heroMouse.y}%, rgba(24, 113, 229, 0.16), transparent 65%)`,
            }}
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-40 top-20 w-[680px] h-[680px] rounded-full border border-[#7E3B72]/25 flex items-center justify-center"
            style={{
              transform: `translate3d(0, ${scrollY * 0.16}px, 0) rotate(${
                scrollY * 0.04
              }deg)`,
              willChange: "transform",
            }}
          >
            <div
              className={`w-[460px] h-[460px] rounded-full border border-dashed ${
                isDark ? "border-zinc-800/80" : "border-slate-300/80"
              }`}
            />
          </div>

          <div className="max-w-[1320px] mx-auto px-6 md:px-12 w-full relative z-10 my-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
              <div className="lg:col-span-8">
                <MaskedText ready={isLoaded} delay={100}>
                  <p
                    className={`text-xs font-mono uppercase tracking-[0.2em] mb-6 ${
                      isDark ? "text-[#C4B5FD]" : "text-[#1871e5]"
                    }`}
                  >
                    {t.hero.kicker}
                  </p>
                </MaskedText>

                <h1
                  className={`text-4xl sm:text-6xl md:text-7xl lg:text-[5.2rem] font-semibold tracking-tight leading-[1.06] ${
                    isDark ? "text-zinc-50" : "text-slate-900"
                  }`}
                >
                  <MaskedText ready={isLoaded} delay={220}>
                    {t.hero.line1}{" "}
                    <span className="font-serif italic font-normal text-[1.08em] text-transparent bg-clip-text bg-gradient-to-r from-[#7C9CFF] via-[#C4B5FD] to-[#1871e5] pr-2">
                      {t.hero.line1Italic}
                    </span>
                  </MaskedText>
                  <MaskedText ready={isLoaded} delay={360}>
                    {t.hero.line2}{" "}
                    <span
                      className={`font-serif italic font-normal text-[1.08em] pr-2 ${
                        isDark ? "text-zinc-200" : "text-slate-700"
                      }`}
                    >
                      {t.hero.line2Italic}
                    </span>
                  </MaskedText>
                </h1>
              </div>

              <div className="lg:col-span-4 space-y-6">
                <Reveal ready={isLoaded} delay={480}>
                  <p
                    className={`text-sm md:text-base leading-relaxed ${
                      isDark ? "text-zinc-400" : "text-slate-600"
                    }`}
                  >
                    {t.hero.desc}
                  </p>

                  <div className="pt-4 flex flex-wrap items-center gap-3">
                    <a
                      href="#kontak"
                      data-cursor="CHAT"
                      className="px-6 py-3.5 rounded-full bg-gradient-to-r from-[#182B64] via-[#543772] to-[#1871e5] text-white text-xs uppercase tracking-[0.14em] font-semibold hover:brightness-110 transition-all duration-300 hover:scale-[1.03]"
                    >
                      {t.hero.ctaPrimary}
                    </a>
                    <a
                      href="#portofolio"
                      className={`px-6 py-3.5 rounded-full border text-xs uppercase tracking-[0.14em] font-medium transition-all duration-300 ${
                        isDark
                          ? "border-zinc-800 text-zinc-300 hover:border-white hover:text-white"
                          : "border-slate-300 text-slate-700 hover:border-[#1871e5] hover:text-[#1871e5]"
                      }`}
                    >
                      {t.hero.ctaSecondary}
                    </a>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>

          <div className="max-w-[1320px] mx-auto px-6 md:px-12 w-full pt-8 flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.18em] text-zinc-500">
            <span>Meridian AI Consultancy</span>
            <span>Jakarta · Singapore</span>
          </div>
        </section>

        <section
          className={`py-16 md:py-20 border-b overflow-hidden transition-colors duration-500 ${
            isDark
              ? "border-zinc-900 bg-zinc-950/50"
              : "border-slate-200 bg-slate-100/70"
          }`}
        >
          <div className="max-w-[1320px] mx-auto px-6 md:px-12 mb-8 flex items-center justify-between">
            <p className="text-xs font-mono uppercase tracking-[0.18em] text-zinc-500">
              {t.social.heading}
            </p>
            <span
              className={`hidden sm:inline text-xs font-mono ${
                isDark ? "text-[#C4B5FD]" : "text-[#1871e5]"
              }`}
            >
              {t.social.badge}
            </span>
          </div>

          <div className="relative w-full overflow-hidden pause-on-hover py-3">
            <div className="animate-logo-marquee flex items-center gap-12 md:gap-16">
              {[...CLIENT_LOGOS, ...CLIENT_LOGOS].map((logo, i) => (
                <div
                  key={`${logo.name}-${i}`}
                  className="shrink-0 h-9 md:h-10 flex items-center justify-center opacity-65 hover:opacity-100 transition-opacity duration-300"
                >
                  <img
                    src={isDark ? logo.darkSrc : logo.lightSrc}
                    alt={logo.name}
                    loading="lazy"
                    className="max-h-full w-auto object-contain transition-all duration-300"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="max-w-[1320px] mx-auto px-6 md:px-12 mt-12">
            <div
              className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l ${
                isDark ? "border-zinc-800/80" : "border-slate-200"
              }`}
            >
              {t.social.metrics.map((m, idx) => (
                <Reveal key={m.index} delay={idx * 80}>
                  <div
                    className={`group p-7 border-r border-b transition-colors h-full ${
                      isDark
                        ? "border-zinc-800/80 bg-[#09090b]/60 hover:bg-zinc-900/40"
                        : "border-slate-200 bg-white/80 hover:bg-blue-50/40"
                    }`}
                  >
                    <span
                      className={`text-xs font-mono ${
                        isDark ? "text-[#C4B5FD]" : "text-[#1871e5]"
                      }`}
                    >
                      {m.index}
                    </span>
                    <p
                      className={`text-3xl md:text-4xl font-semibold tracking-tight group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-[#7C9CFF] group-hover:via-[#C4B5FD] group-hover:to-[#1871e5] transition-all duration-300 mt-3 ${
                        isDark ? "text-zinc-50" : "text-slate-900"
                      }`}
                    >
                      {m.value}
                    </p>
                    <p className="text-sm text-zinc-500 mt-1.5">{m.label}</p>
                  </div>
                </Reveal>
              ))}
            </div>

            <div className="mt-10">
              <PhaseWaveChart lang={lang} theme={theme} />
            </div>
          </div>
        </section>

        <section
          id="tentang"
          className={`relative py-24 md:py-36 border-b overflow-hidden transition-colors duration-500 ${
            isDark ? "border-zinc-900 bg-[#09090b]" : "border-slate-200 bg-[#f8fafc]"
          }`}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-full lg:w-[62%] overflow-hidden"
          >
            <img
              src={t.about.imageUrl}
              alt=""
              loading="lazy"
              className={`w-full h-full object-cover object-left transition-all duration-700 ${
                isDark
                  ? "opacity-45 grayscale contrast-125"
                  : "opacity-30 grayscale contrast-110"
              }`}
            />
            <div
              className={`absolute inset-0 bg-gradient-to-r ${
                isDark
                  ? "from-[#09090b]/25 via-[#09090b]/75 to-[#09090b]"
                  : "from-[#f8fafc]/35 via-[#f8fafc]/80 to-[#f8fafc]"
              }`}
            />
            <div
              className={`absolute inset-0 bg-gradient-to-b ${
                isDark
                  ? "from-[#09090b]/70 via-transparent to-[#09090b]/85"
                  : "from-[#f8fafc]/75 via-transparent to-[#f8fafc]/90"
              }`}
            />
          </div>

          <div className="max-w-[1320px] mx-auto px-6 md:px-12 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              <div className="lg:col-span-5">
                <MaskedText>
                  <p
                    className={`text-xs font-mono uppercase tracking-[0.2em] mb-4 ${
                      isDark ? "text-[#C4B5FD]" : "text-[#1871e5]"
                    }`}
                  >
                    {t.about.kicker}
                  </p>
                </MaskedText>
                <h2
                  className={`text-3xl md:text-5xl font-semibold tracking-tight leading-[1.15] ${
                    isDark ? "text-zinc-50" : "text-slate-900"
                  }`}
                >
                  <MaskedText delay={100}>{t.about.line1}</MaskedText>
                  <MaskedText delay={220}>
                    <span className="font-serif italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-[#7C9CFF] via-[#C4B5FD] to-[#1871e5]">
                      {t.about.line2Italic}
                    </span>
                  </MaskedText>
                </h2>
              </div>

              <div className="lg:col-span-7 space-y-7">
                <Reveal delay={150}>
                  <p
                    className={`text-base md:text-xl leading-relaxed ${
                      isDark ? "text-zinc-200" : "text-slate-800"
                    }`}
                  >
                    {t.about.p1}
                  </p>
                  <p
                    className={`text-sm md:text-base leading-relaxed mt-4 ${
                      isDark ? "text-zinc-300/90" : "text-slate-600"
                    }`}
                  >
                    {t.about.p2}
                  </p>
                </Reveal>

                <Reveal delay={240}>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
                    {t.about.pillars.map((pillar) => (
                      <div
                        key={pillar.tag}
                        className={`group p-6 rounded-2xl border backdrop-blur-md transition-colors ${
                          isDark
                            ? "border-zinc-800/80 bg-zinc-950/75 hover:border-[#1871e5]/60"
                            : "border-slate-200 bg-white/85 hover:border-[#1871e5]/60 shadow-xs"
                        }`}
                      >
                        <p
                          className={`text-xs font-mono mb-2 transition-all ${
                            isDark ? "text-[#C4B5FD]" : "text-[#1871e5]"
                          }`}
                        >
                          {pillar.tag}
                        </p>
                        <p
                          className={`text-sm leading-relaxed transition-colors ${
                            isDark
                              ? "text-zinc-200 group-hover:text-white"
                              : "text-slate-700 group-hover:text-slate-950"
                          }`}
                        >
                          {pillar.text}
                        </p>
                      </div>
                    ))}
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        <section
          id="layanan"
          className={`py-24 md:py-36 border-b transition-colors duration-500 ${
            isDark
              ? "border-zinc-900 bg-zinc-950/40"
              : "border-slate-200 bg-slate-100/60"
          }`}
        >
          <div className="max-w-[1320px] mx-auto px-6 md:px-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
              <div>
                <MaskedText>
                  <p
                    className={`text-xs font-mono uppercase tracking-[0.2em] mb-3 ${
                      isDark ? "text-[#C4B5FD]" : "text-[#1871e5]"
                    }`}
                  >
                    {t.services.kicker}
                  </p>
                </MaskedText>
                <h2
                  className={`text-3xl md:text-5xl font-semibold tracking-tight leading-[1.15] ${
                    isDark ? "text-zinc-50" : "text-slate-900"
                  }`}
                >
                  <MaskedText delay={100}>{t.services.line1}</MaskedText>
                  <MaskedText delay={220}>
                    <span className="font-serif italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-[#7C9CFF] via-[#C4B5FD] to-[#1871e5]">
                      {t.services.line2Italic}
                    </span>
                  </MaskedText>
                </h2>
              </div>
              <Reveal delay={200}>
                <p
                  className={`text-sm max-w-sm leading-relaxed ${
                    isDark ? "text-zinc-400" : "text-slate-600"
                  }`}
                >
                  {t.services.desc}
                </p>
              </Reveal>
            </div>

            <div
              className={`border-t ${
                isDark ? "border-zinc-800/80" : "border-slate-200"
              }`}
            >
              {t.services.items.map((srv, idx) => {
                const isOpen = activeServiceIdx === idx;
                return (
                  <Reveal key={srv.code} delay={idx * 70}>
                    <div
                      onMouseEnter={() => setActiveServiceIdx(idx)}
                      onClick={() => setActiveServiceIdx(idx)}
                      className={`group border-b transition-colors duration-500 cursor-pointer ${
                        isDark
                          ? `border-zinc-800/80 ${
                              isOpen ? "bg-zinc-900/35" : "hover:bg-zinc-900/20"
                            }`
                          : `border-slate-200 ${
                              isOpen ? "bg-white" : "hover:bg-white/70"
                            }`
                      }`}
                    >
                      <div className="py-8 md:py-10 px-4 md:px-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                        <div className="lg:col-span-3 flex items-center justify-between lg:justify-start gap-4">
                          <span
                            className={`text-xs font-mono tracking-widest ${
                              isDark ? "text-[#C4B5FD]" : "text-[#1871e5]"
                            }`}
                          >
                            {srv.code}
                          </span>
                          <span
                            className={`lg:hidden w-8 h-8 rounded-full border flex items-center justify-center text-xs transition-transform duration-300 ${
                              isOpen
                                ? "border-[#1871e5] text-[#1871e5] rotate-45"
                                : "border-zinc-700 text-zinc-500"
                            }`}
                          >
                            ↗
                          </span>
                        </div>

                        <div className="lg:col-span-5">
                          <h3
                            className={`text-2xl md:text-3xl font-semibold tracking-tight group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-[#7C9CFF] group-hover:via-[#C4B5FD] group-hover:to-[#1871e5] transition-all duration-300 ${
                              isDark ? "text-zinc-200" : "text-slate-900"
                            }`}
                          >
                            {srv.title}
                          </h3>
                          <p
                            className={`text-sm mt-2 font-medium ${
                              isDark ? "text-[#C4B5FD]" : "text-[#1871e5]"
                            }`}
                          >
                            {srv.benefit}
                          </p>
                        </div>

                        <div className="lg:col-span-4 flex flex-col justify-between gap-5">
                          <p
                            className={`text-sm leading-relaxed transition-colors ${
                              isDark
                                ? "text-zinc-400 group-hover:text-zinc-200"
                                : "text-slate-600 group-hover:text-slate-900"
                            }`}
                          >
                            {srv.description}
                          </p>

                          <div className="flex flex-wrap gap-2">
                            {srv.deliverables.map((item) => (
                              <span
                                key={item}
                                className={`px-3 py-1 rounded-full border text-[11px] font-mono transition-colors ${
                                  isDark
                                    ? "border-zinc-800 bg-[#09090b] text-zinc-400 group-hover:border-zinc-700 group-hover:text-white"
                                    : "border-slate-200 bg-slate-50 text-slate-600 group-hover:border-slate-300 group-hover:text-slate-900"
                                }`}
                              >
                                {item}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        <section
          id="portofolio"
          ref={caseSectionRef}
          className={`relative h-[260vh] border-b transition-colors duration-500 ${
            isDark
              ? "border-zinc-900 bg-[#09090b]"
              : "border-slate-200 bg-[#f8fafc]"
          }`}
        >
          <div className="sticky top-0 min-h-screen pt-28 pb-12 flex flex-col justify-center overflow-x-clip">
            <div className="max-w-[1320px] mx-auto px-6 md:px-12 w-full mb-8">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                  <p
                    className={`text-xs font-mono uppercase tracking-[0.2em] mb-2 ${
                      isDark ? "text-[#C4B5FD]" : "text-[#1871e5]"
                    }`}
                  >
                    {t.cases.kicker}
                  </p>
                  <h2
                    className={`text-3xl md:text-5xl font-semibold tracking-tight leading-[1.2] py-1 ${
                      isDark ? "text-zinc-50" : "text-slate-900"
                    }`}
                  >
                    {t.cases.headingPrefix}{" "}
                    <span className="font-serif italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-[#7C9CFF] via-[#C4B5FD] to-[#1871e5]">
                      {t.cases.headingItalic}
                    </span>
                  </h2>
                </div>

                <span className="text-xs font-mono text-zinc-500">
                  0
                  {Math.min(
                    t.cases.items.length,
                    Math.floor(caseProgress * t.cases.items.length) + 1
                  )}{" "}
                  / 0{t.cases.items.length}
                </span>
              </div>
            </div>

            <div className="w-full">
              <div
                ref={caseTrackRef}
                style={{
                  transform: `translate3d(${caseTranslateX}px, 0, 0)`,
                  willChange: "transform",
                }}
                className="flex gap-6 px-6 md:px-[max(3rem,calc((100vw-1320px)/2+3rem))] transition-transform duration-150 ease-out"
              >
                {t.cases.items.map((item) => (
                  <article
                    key={item.id}
                    data-cursor="CASE"
                    className={`group shrink-0 w-[85vw] sm:w-[420px] md:w-[460px] rounded-3xl border overflow-hidden flex flex-col justify-between hover:border-[#1871e5]/60 transition-colors duration-300 ${
                      isDark
                        ? "border-zinc-800/90 bg-zinc-950/90"
                        : "border-slate-200 bg-white shadow-xs"
                    }`}
                  >
                    <div>
                      <div
                        className={`relative aspect-[16/9] w-full overflow-hidden border-b ${
                          isDark
                            ? "border-zinc-800/80 bg-zinc-900"
                            : "border-slate-200 bg-slate-100"
                        }`}
                      >
                        <img
                          src={item.image}
                          alt={item.title}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 brightness-90"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/75 via-transparent to-transparent" />
                        <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-zinc-950/85 backdrop-blur-md border border-zinc-800 text-[11px] font-mono text-zinc-300">
                          {item.num}
                        </span>
                        <span className="absolute top-3.5 right-3.5 px-3.5 py-1 rounded-full bg-zinc-950/85 backdrop-blur-md border border-[#1871e5]/50 text-xs font-medium text-[#7C9CFF]">
                          {item.impact}
                        </span>
                      </div>

                      <div className="p-6">
                        <div className="flex items-center justify-between text-xs text-zinc-500 mb-2.5">
                          <span
                            className={`font-semibold ${
                              isDark ? "text-zinc-200" : "text-slate-900"
                            }`}
                          >
                            {item.client}
                          </span>
                          <span>{item.sector}</span>
                        </div>
                        <h3
                          className={`text-lg md:text-xl font-medium leading-snug transition-colors ${
                            isDark
                              ? "text-zinc-100 group-hover:text-white"
                              : "text-slate-900 group-hover:text-[#1871e5]"
                          }`}
                        >
                          {item.title}
                        </h3>
                      </div>
                    </div>

                    <div className="px-6 pb-6">
                      <div
                        className={`p-3.5 rounded-2xl border text-xs leading-relaxed ${
                          isDark
                            ? "bg-[#09090b] border-zinc-800/80 text-zinc-400"
                            : "bg-slate-50 border-slate-200 text-slate-600"
                        }`}
                      >
                        {item.beforeAfter}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <div className="max-w-[1320px] mx-auto px-6 md:px-12 w-full mt-8">
              <div
                className={`h-[2px] w-full rounded-full overflow-hidden ${
                  isDark ? "bg-zinc-900" : "bg-slate-200"
                }`}
              >
                <div
                  className="h-full bg-gradient-to-r from-[#284599] via-[#7E3B72] to-[#1871e5] transition-all duration-100"
                  style={{ width: `${Math.max(12, caseProgress * 100)}%` }}
                />
              </div>
            </div>
          </div>
        </section>

        <section
          id="testimoni"
          className={`py-24 md:py-36 border-b overflow-hidden transition-colors duration-500 ${
            isDark
              ? "border-zinc-900 bg-zinc-950/40"
              : "border-slate-200 bg-slate-100/60"
          }`}
        >
          <div className="max-w-[1320px] mx-auto px-6 md:px-12 mb-14">
            <MaskedText>
              <p
                className={`text-xs font-mono uppercase tracking-[0.2em] mb-3 ${
                  isDark ? "text-[#C4B5FD]" : "text-[#1871e5]"
                }`}
              >
                {t.testimonials.kicker}
              </p>
            </MaskedText>
            <h2
              className={`text-3xl md:text-5xl font-semibold tracking-tight leading-[1.15] ${
                isDark ? "text-zinc-50" : "text-slate-900"
              }`}
            >
              <MaskedText delay={100}>{t.testimonials.line1}</MaskedText>
              <MaskedText delay={220}>
                <span className="font-serif italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-[#7C9CFF] via-[#C4B5FD] to-[#1871e5]">
                  {t.testimonials.line2Italic}
                </span>
              </MaskedText>
            </h2>
          </div>

          <div className="relative w-full overflow-hidden pause-on-hover">
            <div
              className={`pointer-events-none absolute inset-y-0 left-0 w-14 md:w-28 bg-gradient-to-r to-transparent z-10 ${
                isDark ? "from-[#09090b]" : "from-[#f8fafc]"
              }`}
            />
            <div
              className={`pointer-events-none absolute inset-y-0 right-0 w-14 md:w-28 bg-gradient-to-l to-transparent z-10 ${
                isDark ? "from-[#09090b]" : "from-[#f8fafc]"
              }`}
            />

            <div className="animate-testimonial-marquee flex gap-6 py-2">
              {[...t.testimonials.items, ...t.testimonials.items].map(
                (item, idx) => (
                  <blockquote
                    key={`${item.name}-${idx}`}
                    className={`group w-[330px] sm:w-[420px] shrink-0 p-8 rounded-3xl border hover:border-[#1871e5]/50 transition-colors flex flex-col justify-between ${
                      isDark
                        ? "border-zinc-800/80 bg-[#09090b]"
                        : "border-slate-200 bg-white shadow-xs"
                    }`}
                  >
                    <div>
                      <StarRating count={item.rating} />
                      <p
                        className={`text-sm md:text-base leading-relaxed transition-colors ${
                          isDark
                            ? "text-zinc-300 group-hover:text-white"
                            : "text-slate-700 group-hover:text-slate-950"
                        }`}
                      >
                        &ldquo;{item.quote}&rdquo;
                      </p>
                    </div>

                    <div
                      className={`mt-8 pt-5 border-t flex items-center justify-between ${
                        isDark ? "border-zinc-900" : "border-slate-100"
                      }`}
                    >
                      <div>
                        <p
                          className={`text-sm font-semibold ${
                            isDark ? "text-zinc-100" : "text-slate-900"
                          }`}
                        >
                          {item.name}
                        </p>
                        <p className="text-xs text-zinc-500 mt-0.5">
                          {item.role} ·{" "}
                          <span
                            className={
                              isDark ? "text-[#C4B5FD]" : "text-[#1871e5]"
                            }
                          >
                            {item.company}
                          </span>
                        </p>
                      </div>
                    </div>
                  </blockquote>
                )
              )}
            </div>
          </div>
        </section>

        <section id="kontak" className="py-24 md:py-36">
          <div className="max-w-[1320px] mx-auto px-6 md:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
              <div className="lg:col-span-5">
                <MaskedText>
                  <p
                    className={`text-xs font-mono uppercase tracking-[0.2em] mb-3 ${
                      isDark ? "text-[#C4B5FD]" : "text-[#1871e5]"
                    }`}
                  >
                    {t.contact.kicker}
                  </p>
                </MaskedText>
                <h2
                  className={`text-3xl md:text-5xl font-semibold tracking-tight leading-[1.15] mb-6 ${
                    isDark ? "text-zinc-50" : "text-slate-900"
                  }`}
                >
                  <MaskedText delay={100}>{t.contact.line1}</MaskedText>
                  <MaskedText delay={220}>
                    <span className="font-serif italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-[#7C9CFF] via-[#C4B5FD] to-[#1871e5]">
                      {t.contact.line2Italic}
                    </span>
                  </MaskedText>
                </h2>

                <Reveal delay={280}>
                  <p
                    className={`text-sm md:text-base leading-relaxed mb-8 ${
                      isDark ? "text-zinc-400" : "text-slate-600"
                    }`}
                  >
                    {t.contact.desc}
                  </p>

                  <div
                    className={`space-y-4 text-sm border-t pt-6 ${
                      isDark ? "border-zinc-900" : "border-slate-200"
                    }`}
                  >
                    <div>
                      <span className="block text-xs font-mono text-zinc-500 mb-0.5">
                        {t.contact.emailLabel}
                      </span>
                      <a
                        href="mailto:partners@meridian-ai.id"
                        className={`transition-colors ${
                          isDark
                            ? "text-zinc-200 hover:text-white"
                            : "text-slate-800 hover:text-[#1871e5]"
                        }`}
                      >
                        partners@meridian-ai.id
                      </a>
                    </div>
                    <div>
                      <span className="block text-xs font-mono text-zinc-500 mb-0.5">
                        {t.contact.phoneLabel}
                      </span>
                      <span
                        className={isDark ? "text-zinc-200" : "text-slate-800"}
                      >
                        {t.contact.phoneVal}
                      </span>
                    </div>
                    <div>
                      <span className="block text-xs font-mono text-zinc-500 mb-0.5">
                        {t.contact.addressLabel}
                      </span>
                      <p
                        className={isDark ? "text-zinc-300" : "text-slate-700"}
                      >
                        {t.contact.addressVal}
                      </p>
                    </div>
                  </div>
                </Reveal>
              </div>

              <div className="lg:col-span-7">
                <Reveal delay={150}>
                  <div
                    className={`p-8 md:p-10 rounded-3xl border ${
                      isDark
                        ? "border-zinc-800/90 bg-zinc-950/80"
                        : "border-slate-200 bg-white shadow-xs"
                    }`}
                  >
                    {submitted ? (
                      <div className="py-12 text-center space-y-4">
                        <div className="w-12 h-12 rounded-full bg-[#1871e5]/15 border border-[#1871e5]/40 text-[#1871e5] flex items-center justify-center mx-auto font-semibold">
                          ✓
                        </div>
                        <h3
                          className={`text-2xl font-semibold ${
                            isDark ? "text-zinc-50" : "text-slate-900"
                          }`}
                        >
                          {t.contact.successTitle}
                        </h3>
                        <p
                          className={`text-sm max-w-md mx-auto leading-relaxed ${
                            isDark ? "text-zinc-400" : "text-slate-600"
                          }`}
                        >
                          {t.contact.successBody}
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            setSubmitted(false);
                            setForm({
                              name: "",
                              email: "",
                              company: "",
                              service: "AI Strategy & Readiness",
                              brief: "",
                            });
                          }}
                          className={`mt-4 px-5 py-2.5 rounded-full border text-xs uppercase tracking-wider ${
                            isDark
                              ? "border-zinc-800 text-zinc-300 hover:border-white hover:text-white"
                              : "border-slate-300 text-slate-700 hover:border-[#1871e5] hover:text-[#1871e5]"
                          }`}
                        >
                          {t.contact.resetBtn}
                        </button>
                      </div>
                    ) : (
                      <form onSubmit={onSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                          <div>
                            <label
                              htmlFor="name"
                              className={`block text-xs font-mono uppercase tracking-wider mb-2 ${
                                isDark ? "text-zinc-400" : "text-slate-600"
                              }`}
                            >
                              {t.contact.nameLabel}
                            </label>
                            <input
                              id="name"
                              type="text"
                              required
                              placeholder={t.contact.namePlaceholder}
                              value={form.name}
                              onChange={(e) =>
                                setForm({ ...form, name: e.target.value })
                              }
                              className={`w-full px-4 py-3.5 rounded-2xl border text-sm focus:outline-none focus:border-[#1871e5] transition-colors ${
                                isDark
                                  ? "bg-[#09090b] border-zinc-800 text-zinc-100 placeholder-zinc-600"
                                  : "bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400"
                              }`}
                            />
                          </div>
                          <div>
                            <label
                              htmlFor="email"
                              className={`block text-xs font-mono uppercase tracking-wider mb-2 ${
                                isDark ? "text-zinc-400" : "text-slate-600"
                              }`}
                            >
                              {t.contact.emailInputLabel}
                            </label>
                            <input
                              id="email"
                              type="email"
                              required
                              placeholder={t.contact.emailPlaceholder}
                              value={form.email}
                              onChange={(e) =>
                                setForm({ ...form, email: e.target.value })
                              }
                              className={`w-full px-4 py-3.5 rounded-2xl border text-sm focus:outline-none focus:border-[#1871e5] transition-colors ${
                                isDark
                                  ? "bg-[#09090b] border-zinc-800 text-zinc-100 placeholder-zinc-600"
                                  : "bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400"
                              }`}
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                          <div>
                            <label
                              htmlFor="company"
                              className={`block text-xs font-mono uppercase tracking-wider mb-2 ${
                                isDark ? "text-zinc-400" : "text-slate-600"
                              }`}
                            >
                              {t.contact.companyLabel}
                            </label>
                            <input
                              id="company"
                              type="text"
                              placeholder={t.contact.companyPlaceholder}
                              value={form.company}
                              onChange={(e) =>
                                setForm({ ...form, company: e.target.value })
                              }
                              className={`w-full px-4 py-3.5 rounded-2xl border text-sm focus:outline-none focus:border-[#1871e5] transition-colors ${
                                isDark
                                  ? "bg-[#09090b] border-zinc-800 text-zinc-100 placeholder-zinc-600"
                                  : "bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400"
                              }`}
                            />
                          </div>
                          <div>
                            <label
                              htmlFor="service"
                              className={`block text-xs font-mono uppercase tracking-wider mb-2 ${
                                isDark ? "text-zinc-400" : "text-slate-600"
                              }`}
                            >
                              {t.contact.serviceLabel}
                            </label>
                            <select
                              id="service"
                              value={form.service}
                              onChange={(e) =>
                                setForm({ ...form, service: e.target.value })
                              }
                              className={`w-full px-4 py-3.5 rounded-2xl border text-sm focus:outline-none focus:border-[#1871e5] transition-colors ${
                                isDark
                                  ? "bg-[#09090b] border-zinc-800 text-zinc-100"
                                  : "bg-slate-50 border-slate-200 text-slate-900"
                              }`}
                            >
                              {t.services.items.map((srv) => (
                                <option key={srv.code} value={srv.title}>
                                  {srv.title}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>

                        <div>
                          <label
                            htmlFor="brief"
                            className={`block text-xs font-mono uppercase tracking-wider mb-2 ${
                              isDark ? "text-zinc-400" : "text-slate-600"
                            }`}
                          >
                            {t.contact.briefLabel}
                          </label>
                          <textarea
                            id="brief"
                            rows={4}
                            required
                            placeholder={t.contact.briefPlaceholder}
                            value={form.brief}
                            onChange={(e) =>
                              setForm({ ...form, brief: e.target.value })
                            }
                            className={`w-full px-4 py-3.5 rounded-2xl border text-sm focus:outline-none focus:border-[#1871e5] transition-colors resize-none ${
                              isDark
                                ? "bg-[#09090b] border-zinc-800 text-zinc-100 placeholder-zinc-600"
                                : "bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400"
                            }`}
                          />
                        </div>

                        <button
                          type="submit"
                          className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-gradient-to-r from-[#182B64] via-[#543772] to-[#1871e5] text-white text-xs uppercase tracking-[0.14em] font-semibold hover:brightness-110 transition-all duration-300"
                        >
                          {t.contact.submitBtn}
                        </button>
                      </form>
                    )}
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        <footer
          className={`relative border-t pt-16 pb-10 overflow-hidden transition-colors duration-500 ${
            isDark
              ? "border-zinc-900 bg-[#09090b]"
              : "border-slate-200 bg-[#f8fafc]"
          }`}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 left-1/2 -translate-x-1/2 w-[820px] h-[260px] rounded-full bg-[#7E3B72]/15 blur-[110px]"
          />

          <div className="max-w-[1320px] mx-auto px-6 md:px-12 relative z-10">
            <div
              className={`flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-14 border-b ${
                isDark ? "border-zinc-900/90" : "border-slate-200"
              }`}
            >
              <nav
                className={`flex flex-wrap items-center gap-x-8 gap-y-3 text-xs font-mono uppercase tracking-[0.16em] ${
                  isDark ? "text-zinc-400" : "text-slate-600"
                }`}
              >
                <a
                  href="#tentang"
                  className={`transition-colors duration-300 ${
                    isDark ? "hover:text-white" : "hover:text-[#1871e5]"
                  }`}
                >
                  {t.nav.about}
                </a>
                <a
                  href="#layanan"
                  className={`transition-colors duration-300 ${
                    isDark ? "hover:text-white" : "hover:text-[#1871e5]"
                  }`}
                >
                  {t.nav.services}
                </a>
                <a
                  href="#portofolio"
                  className={`transition-colors duration-300 ${
                    isDark ? "hover:text-white" : "hover:text-[#1871e5]"
                  }`}
                >
                  {t.nav.cases}
                </a>
                <a
                  href="#testimoni"
                  className={`transition-colors duration-300 ${
                    isDark ? "hover:text-white" : "hover:text-[#1871e5]"
                  }`}
                >
                  {t.nav.testimonials}
                </a>
                <a
                  href="#kontak"
                  className={`transition-colors duration-300 ${
                    isDark ? "hover:text-white" : "hover:text-[#1871e5]"
                  }`}
                >
                  {t.nav.contact}
                </a>
              </nav>

              <div
                className={`flex items-center gap-6 text-xs font-mono uppercase tracking-[0.16em] ${
                  isDark ? "text-zinc-400" : "text-slate-600"
                }`}
              >
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-[#7C9CFF] hover:via-[#C4B5FD] hover:to-[#1871e5] transition-all duration-300"
                >
                  <span>LinkedIn</span>
                  <span className="text-[10px]">↗</span>
                </a>
                <a
                  href="https://x.com"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-[#7C9CFF] hover:via-[#C4B5FD] hover:to-[#1871e5] transition-all duration-300"
                >
                  <span>X (Twitter)</span>
                  <span className="text-[10px]">↗</span>
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-[#7C9CFF] hover:via-[#C4B5FD] hover:to-[#1871e5] transition-all duration-300"
                >
                  <span>Instagram</span>
                  <span className="text-[10px]">↗</span>
                </a>
              </div>
            </div>

            <div className="py-10 md:py-14 flex items-center justify-center select-none">
              <a
                href="#"
                data-cursor="TOP"
                aria-label="Meridian AI"
                className="group relative inline-block text-center cursor-pointer"
              >
                <span className="block text-[13vw] lg:text-[9.8rem] font-semibold tracking-[-0.04em] leading-[0.9] uppercase text-transparent bg-clip-text bg-gradient-to-r from-[#4C73E8] via-[#A78BFA] to-[#1871e5] transition-opacity duration-500 ease-out group-hover:opacity-0">
                  MERIDIAN{" "}
                  <span className="font-serif italic font-normal tracking-normal">
                    AI
                  </span>
                </span>

                <span
                  aria-hidden="true"
                  className={`absolute inset-0 block text-[13vw] lg:text-[9.8rem] font-semibold tracking-[-0.04em] leading-[0.9] uppercase opacity-0 transition-all duration-500 ease-out group-hover:opacity-100 ${
                    isDark
                      ? "text-white drop-shadow-[0_0_28px_rgba(255,255,255,0.22)]"
                      : "text-[#1871e5]"
                  }`}
                >
                  MERIDIAN{" "}
                  <span className="font-serif italic font-normal tracking-normal">
                    AI
                  </span>
                </span>
              </a>
            </div>

            <div
              className={`pt-8 border-t flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[11px] font-mono uppercase tracking-[0.14em] text-zinc-500 ${
                isDark ? "border-zinc-900/90" : "border-slate-200"
              }`}
            >
              <p>
                © {new Date().getFullYear()} {t.footer.rights}
              </p>
              <p className={isDark ? "text-zinc-400" : "text-slate-600"}>
                {t.footer.location}
              </p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}