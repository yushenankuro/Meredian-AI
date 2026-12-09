"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Navbar, { Lang, ThemeMode } from "@/components/Navbar";

type Category = "All" | "Executive Strategy" | "RAG & Data" | "Governance";

interface Article {
  id: string;
  category: Exclude<Category, "All">;
  date: string;
  readTime: string;
  author: string;
  role: string;
  image: string;
  titleId: string;
  titleEn: string;
  excerptId: string;
  excerptEn: string;
  takeawaysId: string[];
  takeawaysEn: string[];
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

const ARTICLES: Article[] = [
  {
    id: "roi-90-days",
    category: "Executive Strategy",
    date: "Dec 2026",
    readTime: "6 min read",
    author: "Dr. Aditya Pratama",
    role: "Managing Partner · AI Strategy",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80",
    titleId: "Menyusun Roadmap AI 90 Hari Tanpa Terjebak Proof-of-Concept",
    titleEn: "Building a 90-Day AI Roadmap Without Getting Stuck in PoC Purgatory",
    excerptId:
      "Mengapa 70% proyek AI korporat berhenti di tahap demo, serta kerangka memilih 2 use-case pertama yang berdampak langsung pada efisiensi biaya.",
    excerptEn:
      "Why 70% of enterprise AI pilots stall after demos, and a practical framework for selecting your first two high-ROI production use cases.",
    takeawaysId: [
      "Mulai dari proses dengan dokumen terstruktur dan volume tiket tinggi, bukan proyek riset terbuka.",
      "Tetapkan metrik baseline sebelum pengembangan (waktu proses manual, tingkat eskalasi, biaya per transaksi).",
      "Libatkan tim keamanan & kepatuhan sejak minggu ke-2, bukan menjelang peluncuran.",
    ],
    takeawaysEn: [
      "Start with high-volume document or triage workflows rather than open-ended research bets.",
      "Lock baseline operational metrics before building (handling time, escalation rate, cost per ticket).",
      "Bring InfoSec and Legal into the loop in week 2 rather than right before launch.",
    ],
  },
  {
    id: "rag-citation",
    category: "RAG & Data",
    date: "Nov 2026",
    readTime: "7 min read",
    author: "Nadia Kartika",
    role: "Principal Data & RAG Architect",
    image:
      "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=1200&q=80",
    titleId: "Mengapa Layout-Aware Chunking Menentukan Akurasi Enterprise RAG",
    titleEn: "Why Layout-Aware Chunking Determines Enterprise RAG Accuracy",
    excerptId:
      "Dokumen regulasi, tabel tarif, dan SOP internal sering rusak jika dipotong sembarangan. Pelajari teknik menjaga konteks dan sitasi halaman.",
    excerptEn:
      "Regulatory circulars, pricing tables, and internal SOPs break under naive text splitting. How to preserve hierarchy and page-level citations.",
    takeawaysId: [
      "Gunakan parser berbasis struktur bab dan tabel sebelum membuat embedding vektor.",
      "Kombinasikan pencarian vektor dengan BM25 agar kode produk dan nomor pasal regulasi tetap akurat.",
      "Wajibkan model menyertakan kutipan pasal sumber atau menolak menjawab jika konteks tidak ditemukan.",
    ],
    takeawaysEn: [
      "Parse section hierarchies and tables structurally before generating vector embeddings.",
      "Pair dense vectors with BM25 keyword search so policy codes and clause numbers match reliably.",
      "Enforce strict source grounding so the assistant abstains when evidence is missing.",
    ],
  },
  {
    id: "when-not-llm",
    category: "Executive Strategy",
    date: "Oct 2026",
    readTime: "5 min read",
    author: "Reza Mahendra",
    role: "Director of Intelligent Automation",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
    titleId: "Kapan Perusahaan Sebaiknya Tidak Menggunakan Generative AI",
    titleEn: "When Enterprises Should Not Use Generative AI",
    excerptId:
      "Tidak semua masalah membutuhkan LLM. Panduan membedakan kasus yang lebih cepat, murah, dan deterministik dengan ML klasik atau otomasi aturan.",
    excerptEn:
      "Not every workflow calls for an LLM. A pragmatic guide to choosing deterministic rules or classical forecasting over generative models.",
    takeawaysId: [
      "Peramalan stok numerik dan deteksi anomali transaksi jauh lebih stabil dengan model tabular klasik.",
      "Gunakan LLM hanya pada titik yang membutuhkan pemahaman bahasa alami atau sintesis dokumen tidak terstruktur.",
      "Arsitektur hybrid menurunkan biaya komputasi hingga 60% dibanding memaksakan LLM di semua langkah.",
    ],
    takeawaysEn: [
      "Numeric demand forecasting and fraud scoring perform far more reliably with classical tabular models.",
      "Reserve LLMs for unstructured language understanding, synthesis, and multi-document reasoning.",
      "Hybrid pipelines cut compute spend by up to 60% compared to LLM-everywhere designs.",
    ],
  },
  {
    id: "rbac-governance",
    category: "Governance",
    date: "Sep 2026",
    readTime: "8 min read",
    author: "Dr. Aditya Pratama",
    role: "Managing Partner · AI Strategy",
    image:
      "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1200&q=80",
    titleId: "Checklist Tata Kelola & RBAC Sebelum Asisten AI Dipakai Internal",
    titleEn: "Governance & RBAC Checklist Before Internal AI Rollout",
    excerptId:
      "Langkah konkret mencegah staf junior mengakses dokumen kompensasi atau laporan keuangan rahasia melalui pertanyaan ke asisten AI.",
    excerptEn:
      "Concrete safeguards to prevent unauthorized staff from surfacing confidential HR or financial files through natural-language prompts.",
    takeawaysId: [
      "Sinkronkan metadata izin akses dokumen secara real-time dengan identitas pengguna.",
      "Terapkan redaksi otomatis NIK, nomor rekening, dan data medis sebelum masuk log pemantauan.",
      "Simpan log audit pertanyaan dan dokumen rujukan untuk kebutuhan investigasi kepatuhan.",
    ],
    takeawaysEn: [
      "Enforce document-level ACL metadata filtering at retrieval time based on user identity.",
      "Redact national IDs, account numbers, and medical identifiers prior to telemetry logging.",
      "Retain immutable query-and-citation audit logs for compliance investigations.",
    ],
  },
];

const CATEGORIES: Category[] = ["All", "Executive Strategy", "RAG & Data", "Governance"];

export default function InsightsPage() {
  const [lang, setLang] = useState<Lang>("id");
  const [theme, setTheme] = useState<ThemeMode>("dark");
  const [selected, setSelected] = useState<Category>("All");
  const [activePost, setActivePost] = useState<Article | null>(null);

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
  const featured = ARTICLES[0];
  const filtered =
    selected === "All"
      ? ARTICLES
      : ARTICLES.filter((item) => item.category === selected);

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
              {lang === "id"
                ? "02 / WAWASAN & RISET EKSEKUTIF"
                : "02 / EXECUTIVE INSIGHTS & RESEARCH"}
            </p>
          </MaskedText>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-semibold tracking-tight leading-[1.08] max-w-4xl">
            <MaskedText delay={160}>
              {lang === "id" ? "Perspektif lapangan untuk " : "Field notes for "}
              <span className="font-serif italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-[#7C9CFF] via-[#C4B5FD] to-[#1871e5]">
                {lang === "id" ? "keputusan AI." : "enterprise AI decisions."}
              </span>
            </MaskedText>
          </h1>

          <Reveal delay={280}>
            <div
              onClick={() => setActivePost(featured)}
              className={`mt-12 group cursor-pointer rounded-3xl border overflow-hidden grid grid-cols-1 lg:grid-cols-12 transition-all duration-300 hover:border-[#1871e5]/60 ${
                isDark
                  ? "border-zinc-800 bg-zinc-950/90"
                  : "border-slate-200 bg-white shadow-xs"
              }`}
            >
              <div className="lg:col-span-6 aspect-[16/10] lg:aspect-auto overflow-hidden">
                <img
                  src={featured.image}
                  alt={lang === "id" ? featured.titleId : featured.titleEn}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="lg:col-span-6 p-8 md:p-10 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 text-xs font-mono mb-4">
                    <span className="px-3 py-1 rounded-full bg-[#1871e5]/15 text-[#1871e5]">
                      FEATURED BRIEF
                    </span>
                    <span className="text-zinc-500">
                      {featured.date} · {featured.readTime}
                    </span>
                  </div>
                  <h2 className="text-2xl md:text-3xl font-semibold leading-snug group-hover:text-[#1871e5] transition-colors">
                    {lang === "id" ? featured.titleId : featured.titleEn}
                  </h2>
                  <p
                    className={`mt-4 text-sm md:text-base leading-relaxed ${
                      isDark ? "text-zinc-400" : "text-slate-600"
                    }`}
                  >
                    {lang === "id" ? featured.excerptId : featured.excerptEn}
                  </p>
                </div>
                <div className="mt-8 pt-5 border-t border-zinc-800/40 flex items-center justify-between text-xs">
                  <div>
                    <p className="font-semibold">{featured.author}</p>
                    <p className="text-zinc-500">{featured.role}</p>
                  </div>
                  <span className="font-mono text-[#1871e5]">
                    {lang === "id" ? "Baca Ringkasan →" : "Read Brief →"}
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        <section className="max-w-[1320px] mx-auto px-6 md:px-12">
          <div className="flex flex-wrap gap-2 mb-10">
            {CATEGORIES.map((cat) => {
              const active = selected === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelected(cat)}
                  className={`px-4 py-2 rounded-full border text-xs font-mono transition-all ${
                    active
                      ? "border-[#1871e5] bg-[#1871e5] text-white"
                      : isDark
                      ? "border-zinc-800 bg-zinc-950 text-zinc-400 hover:text-white"
                      : "border-slate-300 bg-white text-slate-600 hover:text-slate-950"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filtered.map((post, idx) => (
              <Reveal key={post.id} delay={idx * 80}>
                <article
                  onClick={() => setActivePost(post)}
                  className={`group cursor-pointer rounded-3xl border overflow-hidden h-full flex flex-col justify-between transition-all duration-300 hover:border-[#1871e5]/60 ${
                    isDark
                      ? "border-zinc-800 bg-zinc-950/80"
                      : "border-slate-200 bg-white shadow-xs"
                  }`}
                >
                  <div>
                    <div className="aspect-[16/9] overflow-hidden">
                      <img
                        src={post.image}
                        alt={lang === "id" ? post.titleId : post.titleEn}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-7">
                      <div className="flex items-center justify-between text-[11px] font-mono text-zinc-500 mb-3">
                        <span className="text-[#1871e5]">{post.category}</span>
                        <span>
                          {post.date} · {post.readTime}
                        </span>
                      </div>
                      <h3 className="text-xl font-semibold leading-snug mb-3 group-hover:text-[#1871e5] transition-colors">
                        {lang === "id" ? post.titleId : post.titleEn}
                      </h3>
                      <p
                        className={`text-sm leading-relaxed ${
                          isDark ? "text-zinc-400" : "text-slate-600"
                        }`}
                      >
                        {lang === "id" ? post.excerptId : post.excerptEn}
                      </p>
                    </div>
                  </div>

                  <div className="px-7 pb-6 flex items-center justify-between text-xs text-zinc-500">
                    <span>{post.author}</span>
                    <span className="font-mono text-[#1871e5]">
                      {lang === "id" ? "Buka Catatan →" : "Open Brief →"}
                    </span>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {activePost && (
          <div
            onClick={() => setActivePost(null)}
            className="fixed inset-0 z-[80] bg-black/75 backdrop-blur-md flex items-center justify-center p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className={`max-w-2xl w-full rounded-3xl border p-7 md:p-9 space-y-5 max-h-[85vh] overflow-y-auto ${
                isDark
                  ? "bg-zinc-950 border-zinc-800 text-zinc-100"
                  : "bg-white border-slate-200 text-slate-900"
              }`}
            >
              <div className="flex items-center justify-between text-xs font-mono text-[#1871e5]">
                <span>
                  {activePost.category} · {activePost.readTime}
                </span>
                <button
                  type="button"
                  onClick={() => setActivePost(null)}
                  className="text-sm"
                >
                  ✕
                </button>
              </div>
              <h3 className="text-2xl font-semibold leading-snug">
                {lang === "id" ? activePost.titleId : activePost.titleEn}
              </h3>
              <p
                className={`text-sm leading-relaxed ${
                  isDark ? "text-zinc-400" : "text-slate-600"
                }`}
              >
                {lang === "id" ? activePost.excerptId : activePost.excerptEn}
              </p>
              <div className="space-y-3 pt-2">
                <p className="text-xs font-mono uppercase tracking-wider text-zinc-500">
                  {lang === "id" ? "Poin Kunci Konsultan" : "Key Advisory Takeaways"}
                </p>
                <ul className="space-y-2.5 text-sm">
                  {(lang === "id"
                    ? activePost.takeawaysId
                    : activePost.takeawaysEn
                  ).map((pt) => (
                    <li key={pt} className="flex gap-2.5">
                      <span className="text-[#1871e5]">•</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="pt-4 flex justify-end">
                <Link
                  href="/#kontak"
                  onClick={() => setActivePost(null)}
                  className="px-5 py-2.5 rounded-full bg-gradient-to-r from-[#182B64] via-[#543772] to-[#1871e5] text-white text-xs uppercase tracking-wider font-semibold"
                >
                  {lang === "id"
                    ? "Diskusikan Topik Ini →"
                    : "Discuss This Topic →"}
                </Link>
              </div>
            </div>
          </div>
        )}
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
            <Link href="/arsitektur" className="hover:text-[#1871e5]">
              {lang === "id" ? "Arsitektur" : "Architecture"}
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