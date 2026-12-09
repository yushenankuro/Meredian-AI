"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Navbar, { Lang, ThemeMode } from "@/components/Navbar";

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

export default function ServicesPage() {
  const [lang, setLang] = useState<Lang>("id");
  const [theme, setTheme] = useState<ThemeMode>("dark");
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const savedLang = window.localStorage.getItem("meridian_lang") as Lang | null;
    const savedTheme = window.localStorage.getItem("meridian_theme") as ThemeMode | null;
    if (savedLang === "id" || savedLang === "en") setLang(savedLang);
    if (savedTheme === "dark" || savedTheme === "light") setTheme(savedTheme);
  }, []);

  const handleSelectLang = (next: Lang) => {
    setLang(next);
    window.localStorage.setItem("meridian_lang", next);
  };

  const handleToggleTheme = () => {
    setTheme((prev) => {
      const next = prev === "dark" ? "light" : "dark";
      window.localStorage.setItem("meridian_theme", next);
      return next;
    });
  };

  const isDark = theme === "dark";

  const services =
    lang === "id"
      ? [
          {
            code: "01 / ADVISORY",
            title: "AI Strategy & Readiness",
            duration: "2 – 4 Minggu",
            impact: "Menghindari eksperimen AI mahal yang tidak berdampak pada bottom-line.",
            summary:
              "Evaluasi kesiapan data, infrastruktur, dan alur kerja bisnis untuk menyusun peta jalan implementasi AI yang realistis, terukur, dan selaras dengan target finansial.",
            deliverables: [
              "Data Maturity Audit",
              "Use-Case Prioritization & ROI Matrix",
              "90-Day Execution Blueprint",
              "Executive Alignment Deck",
            ],
            image:
              "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80",
          },
          {
            code: "02 / KNOWLEDGE",
            title: "Enterprise RAG & Custom LLM",
            duration: "6 – 10 Minggu",
            impact: "Akses jawaban berbasis SOP & kebijakan internal dalam hitungan detik dengan sitasi.",
            summary:
              "Asisten cerdas berbasis repositori dokumen internal perusahaan lengkap dengan sitasi sumber akurat, pencarian hybrid, dan pembatasan akses per peran (RBAC).",
            deliverables: [
              "Hybrid Vector + BM25 Search",
              "Role-Based Access Control",
              "Paragraph-Level Citation",
              "Zero-Hallucination Guard",
            ],
            image:
              "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
          },
          {
            code: "03 / AUTOMATION",
            title: "Intelligent Workflow Automation",
            duration: "6 – 12 Minggu",
            impact: "Mengurangi beban kerja manual berulang hingga 65%.",
            summary:
              "Otomatisasi ekstraksi dokumen, pemrosesan klaim, rekonsiliasi data, dan triase layanan yang terhubung ke ERP/CRM dengan kontrol human-in-the-loop.",
            deliverables: [
              "Multi-Modal Document OCR",
              "ERP & CRM Integration",
              "Human-in-the-Loop UI",
              "SLA & Latency Monitoring",
            ],
            image:
              "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80",
          },
          {
            code: "04 / GOVERNANCE",
            title: "AI Governance & Security",
            duration: "3 – 6 Minggu",
            impact: "Keamanan data perusahaan terjaga penuh dengan jejak audit siap kepatuhan.",
            summary:
              "Penerapan guardrails keamanan prompt, redaksi data sensitif (PII), evaluasi akurasi model otomatis, serta tata kelola untuk kesiapan audit internal maupun regulator.",
            deliverables: [
              "Automated PII Redaction",
              "Prompt Injection Guardrails",
              "Continuous Eval Pipeline",
              "Immutable Audit Trail",
            ],
            image:
              "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1200&q=80",
          },
        ]
      : [
          {
            code: "01 / ADVISORY",
            title: "AI Strategy & Readiness",
            duration: "2 – 4 Weeks",
            impact: "Avoid costly AI experiments that fail to move core business metrics.",
            summary:
              "Assess data maturity, infrastructure, and business workflows to build a realistic, high-ROI AI roadmap aligned with executive targets.",
            deliverables: [
              "Data Maturity Audit",
              "Use-Case Prioritization & ROI Matrix",
              "90-Day Execution Blueprint",
              "Executive Alignment Deck",
            ],
            image:
              "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80",
          },
          {
            code: "02 / KNOWLEDGE",
            title: "Enterprise RAG & Custom LLM",
            duration: "6 – 10 Weeks",
            impact: "Instant, cited answers from internal SOPs and policies in seconds.",
            summary:
              "Internal knowledge assistants grounded in company repositories with verifiable source citations, hybrid search, and role-based access control.",
            deliverables: [
              "Hybrid Vector + BM25 Search",
              "Role-Based Access Control",
              "Paragraph-Level Citation",
              "Zero-Hallucination Guard",
            ],
            image:
              "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
          },
          {
            code: "03 / AUTOMATION",
            title: "Intelligent Workflow Automation",
            duration: "6 – 12 Weeks",
            impact: "Cut repetitive manual workload by up to 65%.",
            summary:
              "Automate document extraction, claims processing, data reconciliation, and service triage integrated with ERP/CRM and human-in-the-loop oversight.",
            deliverables: [
              "Multi-Modal Document OCR",
              "ERP & CRM Integration",
              "Human-in-the-Loop UI",
              "SLA & Latency Monitoring",
            ],
            image:
              "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80",
          },
          {
            code: "04 / GOVERNANCE",
            title: "AI Governance & Security",
            duration: "3 – 6 Weeks",
            impact: "Keep proprietary data protected with audit-ready compliance logs.",
            summary:
              "Deploy prompt security guardrails, automated PII redaction, regression evaluation suites, and governance frameworks ready for risk and regulatory review.",
            deliverables: [
              "Automated PII Redaction",
              "Prompt Injection Guardrails",
              "Continuous Eval Pipeline",
              "Immutable Audit Trail",
            ],
            image:
              "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1200&q=80",
          },
        ];

  const current = services[activeIdx];

  return (
    <div
      className={`min-h-screen flex flex-col justify-between transition-colors duration-500 ${
        isDark ? "bg-[#09090b] text-zinc-100" : "bg-[#f8fafc] text-slate-900"
      }`}
    >
      <Navbar
        lang={lang}
        theme={theme}
        onSelectLang={handleSelectLang}
        onToggleTheme={handleToggleTheme}
      />

      <main className="pt-32 pb-24 flex-1">
        <section className="max-w-[1320px] mx-auto px-6 md:px-12 pb-16">
          <MaskedText delay={60}>
            <p
              className={`text-xs font-mono uppercase tracking-[0.2em] mb-4 ${
                isDark ? "text-[#C4B5FD]" : "text-[#1871e5]"
              }`}
            >
              {lang === "id" ? "02 / LAYANAN KONSULTASI & IMPLEMENTASI" : "02 / ADVISORY & DELIVERY SERVICES"}
            </p>
          </MaskedText>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-semibold tracking-tight leading-[1.08] max-w-4xl">
            <MaskedText delay={160}>
              {lang === "id" ? "Layanan AI modular untuk " : "Modular AI services for "}
              <span className="font-serif italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-[#7C9CFF] via-[#C4B5FD] to-[#1871e5]">
                {lang === "id" ? "dampak bisnis terukur." : "measurable business impact."}
              </span>
            </MaskedText>
          </h1>

          <Reveal delay={260}>
            <p
              className={`mt-6 text-base md:text-lg max-w-2xl leading-relaxed ${
                isDark ? "text-zinc-400" : "text-slate-600"
              }`}
            >
              {lang === "id"
                ? "Setiap layanan dapat dijalankan bertahap—mulai dari pemetaan strategi 90 hari hingga sistem produksi dengan tata kelola penuh."
                : "Every engagement is structured modularly—from a 90-day strategic roadmap to governed production deployment."}
            </p>
          </Reveal>
        </section>

        <section
          className={`py-16 border-y ${
            isDark ? "border-zinc-900 bg-zinc-950/50" : "border-slate-200 bg-slate-100/70"
          }`}
        >
          <div className="max-w-[1320px] mx-auto px-6 md:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              <div className="lg:col-span-5 space-y-3">
                {services.map((srv, idx) => {
                  const active = activeIdx === idx;
                  return (
                    <button
                      key={srv.code}
                      type="button"
                      onClick={() => setActiveIdx(idx)}
                      className={`w-full text-left p-5 rounded-2xl border transition-all duration-300 ${
                        active
                          ? "border-[#1871e5] bg-[#1871e5]/15 shadow-sm"
                          : isDark
                          ? "border-zinc-800 bg-[#09090b] hover:border-zinc-700"
                          : "border-slate-200 bg-white hover:border-slate-300"
                      }`}
                    >
                      <div className="flex items-center justify-between text-[11px] font-mono text-[#1871e5]">
                        <span>{srv.code}</span>
                        <span className="text-zinc-500">{srv.duration}</span>
                      </div>
                      <h2 className="text-lg font-semibold mt-1">{srv.title}</h2>
                    </button>
                  );
                })}
              </div>

              <div
                className={`lg:col-span-7 rounded-3xl border overflow-hidden flex flex-col justify-between ${
                  isDark
                    ? "border-zinc-800 bg-[#09090b]"
                    : "border-slate-200 bg-white shadow-xs"
                }`}
              >
                <div className="aspect-[16/7] w-full overflow-hidden relative">
                  <img
                    src={current.image}
                    alt={current.title}
                    className="w-full h-full object-cover transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                  <span className="absolute bottom-4 left-6 text-xs font-mono text-[#7C9CFF]">
                    {current.code} · {current.duration}
                  </span>
                </div>

                <div className="p-7 md:p-8 space-y-5">
                  <h3 className="text-2xl font-semibold">{current.title}</h3>
                  <p
                    className={`text-xs font-medium px-3.5 py-2 rounded-xl border ${
                      isDark
                        ? "bg-[#1871e5]/10 border-[#1871e5]/30 text-[#7C9CFF]"
                        : "bg-blue-50 border-blue-200 text-[#1871e5]"
                    }`}
                  >
                    {current.impact}
                  </p>
                  <p
                    className={`text-sm leading-relaxed ${
                      isDark ? "text-zinc-400" : "text-slate-600"
                    }`}
                  >
                    {current.summary}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {current.deliverables.map((item) => (
                      <span
                        key={item}
                        className={`px-3 py-1 rounded-full border text-[11px] font-mono ${
                          isDark
                            ? "border-zinc-800 bg-zinc-950 text-zinc-300"
                            : "border-slate-200 bg-slate-50 text-slate-700"
                        }`}
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="max-w-[1320px] mx-auto px-6 md:px-12 pt-16">
          <Reveal>
            <div
              className={`p-8 md:p-10 rounded-3xl border flex flex-col md:flex-row items-start md:items-center justify-between gap-6 ${
                isDark
                  ? "border-zinc-800 bg-zinc-950"
                  : "border-slate-200 bg-white"
              }`}
            >
              <div>
                <h3 className="text-xl md:text-2xl font-semibold">
                  {lang === "id"
                    ? "Siap memetakan kebutuhan AI untuk tim Anda?"
                    : "Ready to scope AI initiatives for your team?"}
                </h3>
                <p
                  className={`text-sm mt-1 ${
                    isDark ? "text-zinc-400" : "text-slate-600"
                  }`}
                >
                  {lang === "id"
                    ? "Konsultasikan prioritas use-case dan estimasi dampak bersama konsultan kami."
                    : "Discuss priority use cases and expected ROI with our advisory partners."}
                </p>
              </div>
              <Link
                href="/#kontak"
                className="px-6 py-3.5 rounded-full bg-gradient-to-r from-[#182B64] via-[#543772] to-[#1871e5] text-white text-xs uppercase tracking-[0.14em] font-semibold shrink-0"
              >
                {lang === "id" ? "Jadwalkan Konsultasi →" : "Book Consultation →"}
              </Link>
            </div>
          </Reveal>
        </section>
      </main>

      <footer
        className={`border-t py-10 px-6 md:px-12 ${
          isDark
            ? "border-zinc-900 bg-[#09090b]"
            : "border-slate-200 bg-[#f8fafc]"
        }`}
      >
        <div className="max-w-[1320px] mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[11px] font-mono uppercase tracking-[0.14em] text-zinc-500">
          <p>© {new Date().getFullYear()} Meridian AI · Jakarta · Singapore</p>
          <div className="flex gap-6">
            <Link href="/" className="hover:text-[#1871e5]">
              {lang === "id" ? "Beranda" : "Home"}
            </Link>
            <Link href="/wawasan" className="hover:text-[#1871e5]">
              {lang === "id" ? "Wawasan" : "Insights"}
            </Link>
            <Link href="/#kontak" className="hover:text-[#1871e5]">
              {lang === "id" ? "Kontak" : "Contact"}
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}