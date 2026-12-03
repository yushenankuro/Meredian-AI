"use client";

import React, { useEffect, useRef, useState } from "react";

type Lang = "id" | "en";

function Preloader({ onFinish, lang }: { onFinish: () => void; lang: Lang }) {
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

  return (
    <div
      className={`fixed inset-0 z-[100] bg-[#09090b] flex flex-col justify-between p-6 md:p-12 preloader-curtain ${
        exiting ? "-translate-y-full pointer-events-none" : "translate-y-0"
      }`}
    >
      <div className="flex items-center justify-between text-xs font-mono uppercase tracking-[0.2em] text-zinc-500">
        <span className="flex items-center gap-2.5 text-zinc-200">
          <span className="w-2 h-2 rounded-full bg-[#C83A76] animate-pulse" />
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
          <p className="text-7xl sm:text-8xl md:text-[9.5rem] font-semibold tracking-tighter text-zinc-50 leading-none tabular-nums">
            {String(progress).padStart(2, "0")}
            <span className="font-serif italic font-normal text-[#C83A76]">%</span>
          </p>
        </div>
        <p className="mt-4 text-xs font-mono uppercase tracking-[0.22em] text-zinc-500">
          {lang === "id"
            ? "Memuat Arsitektur Kecerdasan Buatan"
            : "Initializing Intelligence Architecture"}
        </p>
      </div>

      <div className="w-full space-y-3">
        <div className="h-[2px] w-full bg-zinc-900 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#284599] via-[#7E3B72] to-[#C83A76] transition-all duration-150 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="flex justify-between text-[11px] font-mono text-zinc-600 uppercase tracking-widest">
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

function LanguageDropdown({
  lang,
  onSelect,
}: {
  lang: Lang;
  onSelect: (next: Lang) => void;
}) {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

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
        className="w-10 h-10 rounded-full flex items-center justify-center text-zinc-200 hover:text-white hover:bg-zinc-900/90 transition-colors"
      >
        <svg
          className="w-5 h-5"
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
        <div className="absolute right-0 mt-2 w-48 rounded-xl bg-zinc-950/95 backdrop-blur-xl border border-zinc-800 shadow-2xl py-2 z-[70]">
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
                    ? "text-white font-semibold bg-zinc-900/70"
                    : "text-zinc-300 hover:text-white hover:bg-zinc-900/40"
                }`}
              >
                <span>{opt.label}</span>
                {active ? (
                  <span className="w-4 h-4 rounded-full bg-white text-zinc-950 flex items-center justify-center text-[10px] font-bold">
                    ✓
                  </span>
                ) : (
                  <span className="w-3.5 h-3.5 rounded-full border border-zinc-600" />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

function PhaseWaveChart({ lang }: { lang: Lang }) {
  const [activeSeries, setActiveSeries] = useState<
    "all" | "strategy" | "architecture" | "automation"
  >("all");
  const [hoveredPhase, setHoveredPhase] = useState<number | null>(null);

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
    <div className="rounded-3xl border border-zinc-800/90 bg-[#07070a] p-6 sm:p-8 md:p-10 relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-10 w-[440px] h-[220px] rounded-full bg-[#7E3B72]/15 blur-[105px]"
      />

      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-8 relative z-10">
        <p className="text-base sm:text-lg text-zinc-200 max-w-xl leading-relaxed">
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
                ? "border-[#3B64D8] bg-[#182B64]/50 text-white"
                : "border-zinc-800 bg-zinc-950/80 text-zinc-300 hover:border-zinc-600 hover:text-white"
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-[#3B64D8]" />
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
                ? "border-[#8A56AC] bg-[#543772]/45 text-white"
                : "border-zinc-800 bg-zinc-950/80 text-zinc-300 hover:border-zinc-600 hover:text-white"
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-[#8A56AC]" />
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
                ? "border-[#C83A76] bg-[#7E3B72]/40 text-white"
                : "border-zinc-800 bg-zinc-950/80 text-zinc-300 hover:border-zinc-600 hover:text-white"
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-[#C83A76]" />
            <span>{lang === "id" ? "Otomasi" : "Automation"}</span>
          </button>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-zinc-800/90 bg-zinc-950/90 text-zinc-300 font-mono text-[11px]">
            <span className="w-3 h-[1.5px] border-t border-dashed border-white/80" />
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
                <stop offset="55%" stopColor="#9D3974" stopOpacity="0.55" />
                <stop offset="100%" stopColor="#C83A76" stopOpacity="0.34" />
              </linearGradient>
            </defs>

            {yLevels.map((lvl) => (
              <g key={lvl.label}>
                <line
                  x1="92"
                  y1={lvl.y}
                  x2="985"
                  y2={lvl.y}
                  stroke="rgba(255,255,255,0.06)"
                  strokeWidth="1"
                />
                <text
                  x="12"
                  y={lvl.y + 4}
                  fill="#a1a1aa"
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
                stroke="rgba(255,255,255,0.05)"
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
              stroke="rgba(255,255,255,0.78)"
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
                    stroke="rgba(200, 58, 118, 0.75)"
                    strokeWidth="1.25"
                    strokeDasharray="3 3"
                  />
                )}
              </g>
            ))}
          </svg>

          <div className="grid grid-cols-5 pt-3 border-t border-zinc-800/80 text-xs sm:text-sm">
            {phases.map((p, idx) => (
              <button
                key={p.label}
                type="button"
                onMouseEnter={() => setHoveredPhase(idx)}
                onMouseLeave={() => setHoveredPhase(null)}
                onClick={() => setHoveredPhase(hoveredPhase === idx ? null : idx)}
                className={`text-left pr-2 transition-colors ${
                  hoveredPhase === idx
                    ? "text-white font-medium"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-5 pt-4 border-t border-zinc-900 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-zinc-400">
        <span className="font-mono text-zinc-500">
          {lang === "id" ? "Komitmen / Fase" : "Commitment / Phase"}
        </span>
        {hoveredPhase !== null ? (
          <p className="text-zinc-200">
            <span className="text-[#D94E87] font-mono mr-2">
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
  { name: "Nusantara Bank", src: "/logos/nusantara-bank.png" },
  { name: "MedikaCare Group", src: "/logos/medikacare.png" },
  { name: "Logistik Prima", src: "/logos/logistik-prima.png" },
  { name: "Karsa Retail", src: "/logos/karsa-retail.png" },
  { name: "Artha Finansial", src: "/logos/artha-finansial.png" },
  { name: "Sentra Manufaktur", src: "/logos/sentra-manufaktur.png" },
  { name: "Veloce Telecom", src: "/logos/veloce-telecom.png" },
  { name: "Cakrawala Energy", src: "/logos/cakrawala-energy.png" },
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
      stripTag: "01 / PRODUCTION ARCHITECTURE",
      stripTopLeft: "ENTERPRISE AI ADVISORY",
      stripTopRight: "ZERO DATA RETENTION",
      stripHeadline:
        "Dari audit kesiapan data hingga deployment sistem AI yang patuh regulasi—ditangani langsung oleh tim konsultan & engineer senior.",
      pills: ["Audit & Roadmap ROI", "Private RAG & Agentic Flow", "Governance & Security"],
      scrollHint: "Gulir Untuk Menjelajah ↓",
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
      wa: "Chat WhatsApp",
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
      stripTag: "01 / PRODUCTION ARCHITECTURE",
      stripTopLeft: "ENTERPRISE AI ADVISORY",
      stripTopRight: "ZERO DATA RETENTION",
      stripHeadline:
        "From data readiness audits to compliant production AI deployment—led directly by senior strategists and systems engineers.",
      pills: [
        "ROI Audits & Roadmaps",
        "Private RAG & Agentic Flow",
        "Governance & Security",
      ],
      scrollHint: "Scroll To Explore ↓",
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
      wa: "Chat on WhatsApp",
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
  const t = COPY[lang];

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
    <div className="min-h-screen bg-[#09090b] text-zinc-100 relative">
      {showPreloader && <Preloader onFinish={handlePreloaderFinish} lang={lang} />}

      <div
        ref={cursorDotRef}
        aria-hidden="true"
        className="hidden lg:block pointer-events-none fixed top-0 left-0 z-[95] w-2 h-2 rounded-full bg-[#C83A76]"
      />
      <div
        ref={cursorRingRef}
        aria-hidden="true"
        className="hidden lg:flex pointer-events-none fixed top-0 left-0 z-[94] items-center justify-center rounded-full transition-[width,height,background-color,border-color] duration-300 ease-out"
        style={{
          width: cursorLabel ? 76 : cursorActive ? 46 : 28,
          height: cursorLabel ? 76 : cursorActive ? 46 : 28,
          border: cursorLabel
            ? "1px solid rgba(200, 58, 118, 0.9)"
            : cursorActive
            ? "1px solid rgba(200, 58, 118, 0.65)"
            : "1px solid rgba(255, 255, 255, 0.22)",
          backgroundColor: cursorLabel
            ? "rgba(200, 58, 118, 0.92)"
            : cursorActive
            ? "rgba(200, 58, 118, 0.10)"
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
            ? "bg-[#09090b]/85 backdrop-blur-xl border-b border-zinc-800/80 py-4"
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-[1320px] mx-auto px-6 md:px-12 flex items-center justify-between">
          <a href="#" className="flex items-center gap-3 group">
            <span className="w-2.5 h-2.5 rounded-full bg-[#C83A76] transition-transform duration-300 group-hover:scale-125" />
            <span className="text-sm font-semibold tracking-[0.2em] uppercase text-zinc-50 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-[#4C73E8] group-hover:via-[#8A56AC] group-hover:to-[#D94E87] transition-all duration-300">
              Meridian <span className="text-[#D94E87]">AI</span>
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-8 text-xs uppercase tracking-[0.16em] text-zinc-400">
            <a
              href="#tentang"
              className="hover:text-white transition-colors duration-300"
            >
              {t.nav.about}
            </a>
            <a
              href="#layanan"
              className="hover:text-white transition-colors duration-300"
            >
              {t.nav.services}
            </a>
            <a
              href="#portofolio"
              className="hover:text-white transition-colors duration-300"
            >
              {t.nav.cases}
            </a>
            <a
              href="#testimoni"
              className="hover:text-white transition-colors duration-300"
            >
              {t.nav.testimonials}
            </a>
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <a
              href="#kontak"
              className="group relative inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-zinc-700 bg-zinc-900/70 text-xs uppercase tracking-[0.14em] font-medium text-zinc-100 overflow-hidden hover:border-transparent transition-all duration-300"
            >
              <span className="relative z-10 group-hover:text-white transition-colors duration-300">
                {t.nav.contact}
              </span>
              <span className="relative z-10 group-hover:text-white group-hover:translate-x-0.5 transition-all duration-300">
                →
              </span>
              <span className="absolute inset-0 bg-gradient-to-r from-[#284599] via-[#7E3B72] to-[#C83A76] translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
            </a>

            <LanguageDropdown lang={lang} onSelect={setLang} />
          </div>

          <div className="flex md:hidden items-center gap-1">
            <LanguageDropdown lang={lang} onSelect={setLang} />
            <button
              type="button"
              aria-label="Menu"
              onClick={() => setMenuOpen(!menuOpen)}
              className="p-2 text-zinc-300 hover:text-white"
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
          <div className="md:hidden bg-[#09090b]/95 backdrop-blur-xl border-b border-zinc-800 px-6 py-7 space-y-4 text-sm">
            <a
              href="#tentang"
              onClick={() => setMenuOpen(false)}
              className="block text-zinc-300 hover:text-white"
            >
              {t.nav.about}
            </a>
            <a
              href="#layanan"
              onClick={() => setMenuOpen(false)}
              className="block text-zinc-300 hover:text-white"
            >
              {t.nav.services}
            </a>
            <a
              href="#portofolio"
              onClick={() => setMenuOpen(false)}
              className="block text-zinc-300 hover:text-white"
            >
              {t.nav.cases}
            </a>
            <a
              href="#testimoni"
              onClick={() => setMenuOpen(false)}
              className="block text-zinc-300 hover:text-white"
            >
              {t.nav.testimonials}
            </a>
            <a
              href="#kontak"
              onClick={() => setMenuOpen(false)}
              className="block text-center py-3 rounded-full bg-gradient-to-r from-[#284599] via-[#7E3B72] to-[#C83A76] text-white font-semibold"
            >
              {t.nav.contact}
            </a>
          </div>
        )}
      </header>

      <section
        onMouseMove={handleHeroMouseMove}
        className="relative min-h-screen flex flex-col justify-between pt-32 pb-14 md:pt-40 md:pb-16 bg-architectural-grid overflow-hidden border-b border-zinc-900"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-500"
          style={{
            background: `radial-gradient(640px circle at ${heroMouse.x}% ${heroMouse.y}%, rgba(126, 59, 114, 0.14), transparent 65%)`,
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
          <div className="w-[460px] h-[460px] rounded-full border border-zinc-800/80 border-dashed" />
        </div>

        <div className="max-w-[1320px] mx-auto px-6 md:px-12 w-full relative z-10 my-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
            <div className="lg:col-span-8">
              <MaskedText ready={isLoaded} delay={100}>
                <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#D94E87] mb-6">
                  {t.hero.kicker}
                </p>
              </MaskedText>

              <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-[5.2rem] font-semibold tracking-tight text-zinc-50 leading-[1.06]">
                <MaskedText ready={isLoaded} delay={220}>
                  {t.hero.line1}{" "}
                  <span className="font-serif italic font-normal text-[1.08em] text-transparent bg-clip-text bg-gradient-to-r from-[#4C73E8] via-[#9D4EDD] to-[#D94E87] pr-2">
                    {t.hero.line1Italic}
                  </span>
                </MaskedText>
                <MaskedText ready={isLoaded} delay={360}>
                  {t.hero.line2}{" "}
                  <span className="font-serif italic font-normal text-[1.08em] text-zinc-200 pr-2">
                    {t.hero.line2Italic}
                  </span>
                </MaskedText>
              </h1>
            </div>

            <div className="lg:col-span-4 space-y-6">
              <Reveal ready={isLoaded} delay={480}>
                <p className="text-sm md:text-base text-zinc-400 leading-relaxed">
                  {t.hero.desc}
                </p>

                <div className="pt-4 flex flex-wrap items-center gap-3">
                  <a
                    href="#kontak"
                    data-cursor="CHAT"
                    className="px-6 py-3.5 rounded-full bg-gradient-to-r from-[#284599] via-[#7E3B72] to-[#C83A76] text-white text-xs uppercase tracking-[0.14em] font-semibold hover:brightness-110 transition-all duration-300 hover:scale-[1.03]"
                  >
                    {t.hero.ctaPrimary}
                  </a>
                  <a
                    href="#portofolio"
                    className="px-6 py-3.5 rounded-full border border-zinc-800 text-xs uppercase tracking-[0.14em] font-medium text-zinc-300 hover:border-white hover:text-white transition-all duration-300"
                  >
                    {t.hero.ctaSecondary}
                  </a>
                </div>
              </Reveal>
            </div>
          </div>

          <Reveal ready={isLoaded} delay={600}>
            <div className="mt-14 rounded-3xl border border-zinc-800/90 bg-zinc-950/80 overflow-hidden grid grid-cols-1 md:grid-cols-12 group hover:border-zinc-700 transition-colors">
              <div className="md:col-span-5 relative min-h-[220px] md:min-h-[260px] overflow-hidden border-b md:border-b-0 md:border-r border-zinc-800/80">
                <img
                  src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80"
                  alt="AI infrastructure"
                  className="w-full h-full object-cover brightness-75 transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent" />
                <span className="absolute bottom-4 left-5 text-xs font-mono text-[#D94E87]">
                  {t.hero.stripTag}
                </span>
              </div>
              <div className="md:col-span-7 p-7 md:p-9 flex flex-col justify-between">
                <div className="flex items-center justify-between text-xs font-mono text-zinc-500">
                  <span>{t.hero.stripTopLeft}</span>
                  <span className="text-[#D94E87]">{t.hero.stripTopRight}</span>
                </div>
                <p className="text-lg md:text-2xl font-medium text-zinc-100 leading-snug my-6">
                  {t.hero.stripHeadline}
                </p>
                <div className="flex flex-wrap gap-3 text-xs text-zinc-400">
                  {t.hero.pills.map((pill) => (
                    <span
                      key={pill}
                      className="px-3 py-1 rounded-full border border-zinc-800 bg-[#09090b] hover:text-white hover:border-zinc-600 transition-colors"
                    >
                      {pill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="max-w-[1320px] mx-auto px-6 md:px-12 w-full pt-8 flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.18em] text-zinc-500">
          <span>Meridian AI Consultancy</span>
          <span className="animate-bounce">{t.hero.scrollHint}</span>
        </div>
      </section>

      <section className="py-16 md:py-20 border-b border-zinc-900 bg-zinc-950/50 overflow-hidden">
        <div className="max-w-[1320px] mx-auto px-6 md:px-12 mb-8 flex items-center justify-between">
          <p className="text-xs font-mono uppercase tracking-[0.18em] text-zinc-500">
            {t.social.heading}
          </p>
          <span className="hidden sm:inline text-xs font-mono text-[#D94E87]">
            {t.social.badge}
          </span>
        </div>

        <div className="relative w-full overflow-hidden pause-on-hover py-3">
          <div className="animate-logo-marquee flex items-center gap-12 md:gap-16">
            {[...CLIENT_LOGOS, ...CLIENT_LOGOS].map((logo, i) => (
              <div
                key={`${logo.name}-${i}`}
                className="shrink-0 h-9 md:h-10 flex items-center justify-center opacity-60 hover:opacity-100 transition-opacity duration-300"
              >
                <img
                  src={logo.src}
                  alt={logo.name}
                  loading="lazy"
                  className="max-h-full w-auto object-contain grayscale hover:grayscale-0 transition-all duration-300"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="max-w-[1320px] mx-auto px-6 md:px-12 mt-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-zinc-800/80">
            {t.social.metrics.map((m, idx) => (
              <Reveal key={m.index} delay={idx * 80}>
                <div className="group p-7 border-r border-b border-zinc-800/80 bg-[#09090b]/60 hover:bg-zinc-900/40 transition-colors h-full">
                  <span className="text-xs font-mono text-[#D94E87]">
                    {m.index}
                  </span>
                  <p className="text-3xl md:text-4xl font-semibold tracking-tight text-zinc-50 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-[#4C73E8] group-hover:via-[#9D4EDD] group-hover:to-[#D94E87] transition-all duration-300 mt-3">
                    {m.value}
                  </p>
                  <p className="text-sm text-zinc-500 mt-1.5">{m.label}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-10">
            <PhaseWaveChart lang={lang} />
          </div>
        </div>
      </section>

      <section id="tentang" className="py-24 md:py-36 border-b border-zinc-900">
        <div className="max-w-[1320px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5">
              <MaskedText>
                <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#D94E87] mb-4">
                  {t.about.kicker}
                </p>
              </MaskedText>
              <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-zinc-50 leading-[1.15]">
                <MaskedText delay={100}>{t.about.line1}</MaskedText>
                <MaskedText delay={220}>
                  <span className="font-serif italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-[#4C73E8] via-[#9D4EDD] to-[#D94E87]">
                    {t.about.line2Italic}
                  </span>
                </MaskedText>
              </h2>
            </div>

            <div className="lg:col-span-7 space-y-7">
              <Reveal delay={150}>
                <p className="text-base md:text-xl text-zinc-300 leading-relaxed">
                  {t.about.p1}
                </p>
                <p className="text-sm md:text-base text-zinc-400 leading-relaxed mt-4">
                  {t.about.p2}
                </p>
              </Reveal>

              <Reveal delay={240}>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
                  {t.about.pillars.map((pillar) => (
                    <div
                      key={pillar.tag}
                      className="group p-6 rounded-2xl border border-zinc-800/80 bg-zinc-950/70 hover:border-[#C83A76]/50 transition-colors"
                    >
                      <p className="text-xs font-mono text-[#D94E87] group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-[#4C73E8] group-hover:to-[#D94E87] transition-all mb-2">
                        {pillar.tag}
                      </p>
                      <p className="text-sm text-zinc-200 group-hover:text-white leading-relaxed transition-colors">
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
        className="py-24 md:py-36 border-b border-zinc-900 bg-zinc-950/40"
      >
        <div className="max-w-[1320px] mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div>
              <MaskedText>
                <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#D94E87] mb-3">
                  {t.services.kicker}
                </p>
              </MaskedText>
              <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-zinc-50 leading-[1.15]">
                <MaskedText delay={100}>{t.services.line1}</MaskedText>
                <MaskedText delay={220}>
                  <span className="font-serif italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-[#4C73E8] via-[#9D4EDD] to-[#D94E87]">
                    {t.services.line2Italic}
                  </span>
                </MaskedText>
              </h2>
            </div>
            <Reveal delay={200}>
              <p className="text-sm text-zinc-400 max-w-sm leading-relaxed">
                {t.services.desc}
              </p>
            </Reveal>
          </div>

          <div className="border-t border-zinc-800/80">
            {t.services.items.map((srv, idx) => {
              const isOpen = activeServiceIdx === idx;
              return (
                <Reveal key={srv.code} delay={idx * 70}>
                  <div
                    onMouseEnter={() => setActiveServiceIdx(idx)}
                    onClick={() => setActiveServiceIdx(idx)}
                    className={`group border-b border-zinc-800/80 transition-colors duration-500 cursor-pointer ${
                      isOpen ? "bg-zinc-900/35" : "hover:bg-zinc-900/20"
                    }`}
                  >
                    <div className="py-8 md:py-10 px-4 md:px-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                      <div className="lg:col-span-3 flex items-center justify-between lg:justify-start gap-4">
                        <span className="text-xs font-mono tracking-widest text-[#D94E87]">
                          {srv.code}
                        </span>
                        <span
                          className={`lg:hidden w-8 h-8 rounded-full border flex items-center justify-center text-xs transition-transform duration-300 ${
                            isOpen
                              ? "border-[#C83A76] text-[#D94E87] rotate-45"
                              : "border-zinc-800 text-zinc-500"
                          }`}
                        >
                          ↗
                        </span>
                      </div>

                      <div className="lg:col-span-5">
                        <h3 className="text-2xl md:text-3xl font-semibold tracking-tight text-zinc-200 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:via-[#C084FC] group-hover:to-[#F472B6] transition-all duration-300">
                          {srv.title}
                        </h3>
                        <p className="text-sm text-[#E879A9] mt-2 font-medium">
                          {srv.benefit}
                        </p>
                      </div>

                      <div className="lg:col-span-4 flex flex-col justify-between gap-5">
                        <p className="text-sm text-zinc-400 group-hover:text-zinc-200 leading-relaxed transition-colors">
                          {srv.description}
                        </p>

                        <div className="flex flex-wrap gap-2">
                          {srv.deliverables.map((item) => (
                            <span
                              key={item}
                              className="px-3 py-1 rounded-full border border-zinc-800 bg-[#09090b] text-[11px] font-mono text-zinc-400 group-hover:border-zinc-700 group-hover:text-white transition-colors"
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
        className="relative h-[260vh] border-b border-zinc-900 bg-[#09090b]"
      >
        <div className="sticky top-0 min-h-screen pt-28 pb-12 flex flex-col justify-center overflow-x-clip">
          <div className="max-w-[1320px] mx-auto px-6 md:px-12 w-full mb-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#D94E87] mb-2">
                  {t.cases.kicker}
                </p>
                <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-zinc-50 leading-[1.2] py-1">
                  {t.cases.headingPrefix}{" "}
                  <span className="font-serif italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-[#4C73E8] via-[#9D4EDD] to-[#D94E87]">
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
                  className="group shrink-0 w-[85vw] sm:w-[420px] md:w-[460px] rounded-3xl border border-zinc-800/90 bg-zinc-950/90 overflow-hidden flex flex-col justify-between hover:border-[#C83A76]/60 transition-colors duration-300"
                >
                  <div>
                    <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-zinc-800/80 bg-zinc-900">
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
                      <span className="absolute top-3.5 right-3.5 px-3.5 py-1 rounded-full bg-zinc-950/85 backdrop-blur-md border border-[#C83A76]/40 text-xs font-medium text-[#E879A9]">
                        {item.impact}
                      </span>
                    </div>

                    <div className="p-6">
                      <div className="flex items-center justify-between text-xs text-zinc-500 mb-2.5">
                        <span className="font-semibold text-zinc-200">
                          {item.client}
                        </span>
                        <span>{item.sector}</span>
                      </div>
                      <h3 className="text-lg md:text-xl font-medium text-zinc-100 group-hover:text-white leading-snug transition-colors">
                        {item.title}
                      </h3>
                    </div>
                  </div>

                  <div className="px-6 pb-6">
                    <div className="p-3.5 rounded-2xl bg-[#09090b] border border-zinc-800/80 text-xs text-zinc-400 leading-relaxed">
                      {item.beforeAfter}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="max-w-[1320px] mx-auto px-6 md:px-12 w-full mt-8">
            <div className="h-[2px] w-full bg-zinc-900 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#284599] via-[#7E3B72] to-[#C83A76] transition-all duration-100"
                style={{ width: `${Math.max(12, caseProgress * 100)}%` }}
              />
            </div>
          </div>
        </div>
      </section>

      <section
        id="testimoni"
        className="py-24 md:py-36 border-b border-zinc-900 bg-zinc-950/40 overflow-hidden"
      >
        <div className="max-w-[1320px] mx-auto px-6 md:px-12 mb-14">
          <MaskedText>
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#D94E87] mb-3">
              {t.testimonials.kicker}
            </p>
          </MaskedText>
          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-zinc-50 leading-[1.15]">
            <MaskedText delay={100}>{t.testimonials.line1}</MaskedText>
            <MaskedText delay={220}>
              <span className="font-serif italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-[#4C73E8] via-[#9D4EDD] to-[#D94E87]">
                {t.testimonials.line2Italic}
              </span>
            </MaskedText>
          </h2>
        </div>

        <div className="relative w-full overflow-hidden pause-on-hover">
          <div className="pointer-events-none absolute inset-y-0 left-0 w-14 md:w-28 bg-gradient-to-r from-[#09090b] to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-14 md:w-28 bg-gradient-to-l from-[#09090b] to-transparent z-10" />

          <div className="animate-testimonial-marquee flex gap-6 py-2">
            {[...t.testimonials.items, ...t.testimonials.items].map(
              (item, idx) => (
                <blockquote
                  key={`${item.name}-${idx}`}
                  className="group w-[330px] sm:w-[420px] shrink-0 p-8 rounded-3xl border border-zinc-800/80 bg-[#09090b] hover:border-[#C83A76]/50 transition-colors flex flex-col justify-between"
                >
                  <div>
                    <StarRating count={item.rating} />
                    <p className="text-sm md:text-base text-zinc-300 group-hover:text-white leading-relaxed transition-colors">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>

                  <div className="mt-8 pt-5 border-t border-zinc-900 flex items-center justify-between">
                    <div>
                      <p className="text-sm font-semibold text-zinc-100">
                        {item.name}
                      </p>
                      <p className="text-xs text-zinc-500 mt-0.5">
                        {item.role} ·{" "}
                        <span className="text-[#E879A9]">{item.company}</span>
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
                <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#D94E87] mb-3">
                  {t.contact.kicker}
                </p>
              </MaskedText>
              <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-zinc-50 leading-[1.15] mb-6">
                <MaskedText delay={100}>{t.contact.line1}</MaskedText>
                <MaskedText delay={220}>
                  <span className="font-serif italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-[#4C73E8] via-[#9D4EDD] to-[#D94E87]">
                    {t.contact.line2Italic}
                  </span>
                </MaskedText>
              </h2>

              <Reveal delay={280}>
                <p className="text-sm md:text-base text-zinc-400 leading-relaxed mb-8">
                  {t.contact.desc}
                </p>

                <div className="mb-8">
                  <a
                    href="https://wa.me/6281234567890"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-gradient-to-r from-[#284599] via-[#7E3B72] to-[#C83A76] text-white text-xs uppercase tracking-[0.14em] font-semibold hover:brightness-110 transition-all duration-300"
                  >
                    <span>{t.contact.wa}</span>
                    <span>↗</span>
                  </a>
                </div>

                <div className="space-y-4 text-sm border-t border-zinc-900 pt-6">
                  <div>
                    <span className="block text-xs font-mono text-zinc-500 mb-0.5">
                      {t.contact.emailLabel}
                    </span>
                    <a
                      href="mailto:partners@meridian-ai.id"
                      className="text-zinc-200 hover:text-white transition-colors"
                    >
                      partners@meridian-ai.id
                    </a>
                  </div>
                  <div>
                    <span className="block text-xs font-mono text-zinc-500 mb-0.5">
                      {t.contact.phoneLabel}
                    </span>
                    <span className="text-zinc-200">{t.contact.phoneVal}</span>
                  </div>
                  <div>
                    <span className="block text-xs font-mono text-zinc-500 mb-0.5">
                      {t.contact.addressLabel}
                    </span>
                    <p className="text-zinc-300">{t.contact.addressVal}</p>
                  </div>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-7">
              <Reveal delay={150}>
                <div className="p-8 md:p-10 rounded-3xl border border-zinc-800/90 bg-zinc-950/80">
                  {submitted ? (
                    <div className="py-12 text-center space-y-4">
                      <div className="w-12 h-12 rounded-full bg-[#C83A76]/15 border border-[#C83A76]/40 text-[#E879A9] flex items-center justify-center mx-auto font-semibold">
                        ✓
                      </div>
                      <h3 className="text-2xl font-semibold text-zinc-50">
                        {t.contact.successTitle}
                      </h3>
                      <p className="text-sm text-zinc-400 max-w-md mx-auto leading-relaxed">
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
                        className="mt-4 px-5 py-2.5 rounded-full border border-zinc-800 text-xs uppercase tracking-wider text-zinc-300 hover:border-white hover:text-white"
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
                            className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2"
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
                            className="w-full px-4 py-3.5 rounded-2xl bg-[#09090b] border border-zinc-800 text-sm text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-[#C83A76] transition-colors"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="email"
                            className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2"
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
                            className="w-full px-4 py-3.5 rounded-2xl bg-[#09090b] border border-zinc-800 text-sm text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-[#C83A76] transition-colors"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div>
                          <label
                            htmlFor="company"
                            className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2"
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
                            className="w-full px-4 py-3.5 rounded-2xl bg-[#09090b] border border-zinc-800 text-sm text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-[#C83A76] transition-colors"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="service"
                            className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2"
                          >
                            {t.contact.serviceLabel}
                          </label>
                          <select
                            id="service"
                            value={form.service}
                            onChange={(e) =>
                              setForm({ ...form, service: e.target.value })
                            }
                            className="w-full px-4 py-3.5 rounded-2xl bg-[#09090b] border border-zinc-800 text-sm text-zinc-100 focus:outline-none focus:border-[#C83A76] transition-colors"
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
                          className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2"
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
                          className="w-full px-4 py-3.5 rounded-2xl bg-[#09090b] border border-zinc-800 text-sm text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-[#C83A76] transition-colors resize-none"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-gradient-to-r from-[#284599] via-[#7E3B72] to-[#C83A76] text-white text-xs uppercase tracking-[0.14em] font-semibold hover:brightness-110 transition-all duration-300"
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

      <footer className="relative border-t border-zinc-900 bg-[#09090b] pt-16 pb-10 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-1/2 -translate-x-1/2 w-[820px] h-[260px] rounded-full bg-[#7E3B72]/15 blur-[110px]"
        />

        <div className="max-w-[1320px] mx-auto px-6 md:px-12 relative z-10">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-14 border-b border-zinc-900/90">
            <nav className="flex flex-wrap items-center gap-x-8 gap-y-3 text-xs font-mono uppercase tracking-[0.16em] text-zinc-400">
              <a
                href="#tentang"
                className="hover:text-white transition-colors duration-300"
              >
                {t.nav.about}
              </a>
              <a
                href="#layanan"
                className="hover:text-white transition-colors duration-300"
              >
                {t.nav.services}
              </a>
              <a
                href="#portofolio"
                className="hover:text-white transition-colors duration-300"
              >
                {t.nav.cases}
              </a>
              <a
                href="#testimoni"
                className="hover:text-white transition-colors duration-300"
              >
                {t.nav.testimonials}
              </a>
              <a
                href="#kontak"
                className="hover:text-white transition-colors duration-300"
              >
                {t.nav.contact}
              </a>
            </nav>

            <div className="flex items-center gap-6 text-xs font-mono uppercase tracking-[0.16em] text-zinc-400">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-[#4C73E8] hover:via-[#9D4EDD] hover:to-[#D94E87] transition-all duration-300"
              >
                <span>LinkedIn</span>
                <span className="text-[10px]">↗</span>
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-[#4C73E8] hover:via-[#9D4EDD] hover:to-[#D94E87] transition-all duration-300"
              >
                <span>X (Twitter)</span>
                <span className="text-[10px]">↗</span>
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-[#4C73E8] hover:via-[#9D4EDD] hover:to-[#D94E87] transition-all duration-300"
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
              <span className="block text-[13vw] lg:text-[9.8rem] font-semibold tracking-[-0.04em] leading-[0.9] uppercase text-transparent bg-clip-text bg-gradient-to-r from-[#4C73E8] via-[#9D4EDD] to-[#D94E87] transition-opacity duration-500 ease-out group-hover:opacity-0">
                MERIDIAN{" "}
                <span className="font-serif italic font-normal tracking-normal">
                  AI
                </span>
              </span>

              <span
                aria-hidden="true"
                className="absolute inset-0 block text-[13vw] lg:text-[9.8rem] font-semibold tracking-[-0.04em] leading-[0.9] uppercase text-white opacity-0 transition-all duration-500 ease-out group-hover:opacity-100 drop-shadow-[0_0_28px_rgba(255,255,255,0.22)]"
              >
                MERIDIAN{" "}
                <span className="font-serif italic font-normal tracking-normal">
                  AI
                </span>
              </span>
            </a>
          </div>

          <div className="pt-8 border-t border-zinc-900/90 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[11px] font-mono uppercase tracking-[0.14em] text-zinc-500">
            <p>© {new Date().getFullYear()} {t.footer.rights}</p>
            <p className="text-zinc-400">{t.footer.location}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}