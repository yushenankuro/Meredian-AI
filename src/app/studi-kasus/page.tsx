"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Navbar, { Lang, ThemeMode } from "@/components/Navbar";

type SectorFilter =
  | "All"
  | "Banking & Finance"
  | "Supply Chain & Logistics"
  | "Healthcare"
  | "Omnichannel Commerce";

interface CaseStudy {
  id: string;
  num: string;
  client: string;
  sectorId: string;
  sectorEn: string;
  sectorKey: Exclude<SectorFilter, "All">;
  impact: string;
  durationId: string;
  durationEn: string;
  image: string;
  titleId: string;
  titleEn: string;
  beforeAfterId: string;
  beforeAfterEn: string;
  challengeId: string;
  challengeEn: string;
  solutionId: string;
  solutionEn: string;
  stack: string[];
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

const CASE_STUDIES: CaseStudy[] = [
  {
    id: "nusantara",
    num: "CASE 01",
    client: "Nusantara Bank",
    sectorId: "Perbankan & Keuangan",
    sectorEn: "Banking & Finance",
    sectorKey: "Banking & Finance",
    impact: "-71% waktu riset",
    durationId: "10 Minggu · Produksi",
    durationEn: "10 Weeks · Production",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
    titleId: "Asisten Kepatuhan & Regulasi Internal Berbasis Enterprise RAG",
    titleEn: "Internal Compliance & Policy Assistant Powered by Enterprise RAG",
    beforeAfterId:
      "Before: Pencarian SOP manual 45 menit → After: Jawaban tersitasi 3 menit.",
    beforeAfterEn:
      "Before: 45-min manual SOP lookup → After: Cited answers in 3 mins.",
    challengeId:
      "Tim kepatuhan dan cabang menelusuri ribuan halaman surat edaran, kebijakan kredit, dan SOP internal secara manual sehingga memperlambat verifikasi aturan.",
    challengeEn:
      "Compliance and branch teams sifted through thousands of pages of circulars, credit policies, and SOPs manually, slowing regulatory checks.",
    solutionId:
      "Membangun sistem RAG hybrid dengan sitasi pasal per halaman, pembatasan akses berbasis peran (RBAC), dan evaluasi grounding otomatis di lingkungan private VPC.",
    solutionEn:
      "Deployed a hybrid RAG assistant with page-level source citations, role-based access control (RBAC), and automated grounding checks inside a private VPC.",
    stack: ["Hybrid Vector + BM25", "RBAC ACL", "Private VPC", "Citation Verifier"],
  },
  {
    id: "logistik",
    num: "CASE 02",
    client: "Logistik Prima",
    sectorId: "Rantai Pasok & Distribusi",
    sectorEn: "Supply Chain & Logistics",
    sectorKey: "Supply Chain & Logistics",
    impact: "-28% stok berlebih",
    durationId: "12 Minggu · Produksi",
    durationEn: "12 Weeks · Production",
    image:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80",
    titleId:
      "Otomatisasi Ekstraksi Dokumen Pengiriman & Prediksi Stok Multi-Gudang",
    titleEn:
      "Automated Shipment Document Extraction & Multi-Warehouse Stock Forecasting",
    beforeAfterId:
      "Before: Input faktur manual rentan selisih → After: Akurasi ekstraksi 99.2%.",
    beforeAfterEn:
      "Before: Error-prone manual invoices → After: 99.2% extraction accuracy.",
    challengeId:
      "Format surat jalan, manifest, dan faktur vendor yang beragam menyebabkan bottleneck input data serta ketidakseimbangan stok antar cabang.",
    challengeEn:
      "Varying delivery notes, manifests, and vendor invoices created entry bottlenecks and stock imbalances across regional warehouses.",
    solutionId:
      "Menggabungkan OCR multi-modal dengan validasi anomali otomatis ke ERP serta model peramalan permintaan berbasis historis dan musim distribusi.",
    solutionEn:
      "Paired multi-modal document OCR with automated ERP validation checks and demand forecasting across regional distribution hubs.",
    stack: ["Multi-Modal OCR", "ERP Sync", "Demand Forecasting", "Human-in-the-Loop"],
  },
  {
    id: "medikacare",
    num: "CASE 03",
    client: "MedikaCare Group",
    sectorId: "Layanan Kesehatan",
    sectorEn: "Healthcare",
    sectorKey: "Healthcare",
    impact: "94% kepuasan user",
    durationId: "8 Minggu · Produksi",
    durationEn: "8 Weeks · Production",
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80",
    titleId: "Sistem Triase & Ringkasan Otomatis Interaksi Layanan Pasien",
    titleEn: "Patient Service Triage & Automated Interaction Summarization",
    beforeAfterId:
      "Before: Antrean eskalasi lambat → After: Respons awal 2.8x lebih cepat.",
    beforeAfterEn:
      "Before: Slow escalation queues → After: 2.8x faster initial response.",
    challengeId:
      "Volume pertanyaan pasien yang tinggi membuat agen layanan kesulitan mengklasifikasikan urgensi dan merangkum riwayat percakapan lintas kanal.",
    challengeEn:
      "High inquiry volumes made it difficult for service agents to triage urgency quickly and summarize multi-channel conversation histories.",
    solutionId:
      "Merancang pipeline klasifikasi prioritas dan ringkasan terstruktur dengan redaksi otomatis data sensitif (PII) serta eskalasi langsung ke petugas berwenang.",
    solutionEn:
      "Built priority triage and structured interaction summaries with automated PII redaction and seamless handoff to specialist coordinators.",
    stack: ["PII Redaction", "Intent Triage", "CRM Handoff", "Audit Logging"],
  },
  {
    id: "karsa",
    num: "CASE 04",
    client: "Karsa Retail",
    sectorId: "Omnichannel Commerce",
    sectorEn: "Omnichannel Commerce",
    sectorKey: "Omnichannel Commerce",
    impact: "+31% konversi",
    durationId: "9 Minggu · Produksi",
    durationEn: "9 Weeks · Production",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
    titleId: "Mesin Rekomendasi Katalog & Peramalan Permintaan Musiman",
    titleEn: "Catalog Recommendation Engine & Seasonal Demand Forecasting",
    beforeAfterId:
      "Before: Kampanye seragam margin tipis → After: Konversi keranjang naik 31%.",
    beforeAfterEn:
      "Before: Flat promotions with thin margin → After: +31% cart conversion.",
    challengeId:
      "Promosi massal yang tidak tersegmentasi menekan margin saat puncak kampanye sementara SKU unggulan sering kehabisan stok lebih awal.",
    challengeEn:
      "Broad, unsegmented promotions compressed margins during peak campaigns while top SKUs ran out of stock prematurely.",
    solutionId:
      "Menghubungkan rekomendasi produk kontekstual dengan proyeksi stok per kanal agar kampanye hanya mendorong item dengan ketersediaan dan margin sehat.",
    solutionEn:
      "Connected contextual product recommendations with channel-level stock availability so campaigns highlight high-margin, in-stock items.",
    stack: ["Hybrid Ranking", "Stock-Aware Scoring", "A/B Eval Suite", "Real-Time Telemetry"],
  },
];

const SECTORS: { key: SectorFilter; labelId: string; labelEn: string }[] = [
  { key: "All", labelId: "Semua Sektor", labelEn: "All Sectors" },
  { key: "Banking & Finance", labelId: "Perbankan & Keuangan", labelEn: "Banking & Finance" },
  { key: "Supply Chain & Logistics", labelId: "Rantai Pasok", labelEn: "Supply Chain & Logistics" },
  { key: "Healthcare", labelId: "Kesehatan", labelEn: "Healthcare" },
  { key: "Omnichannel Commerce", labelId: "Commerce", labelEn: "Omnichannel Commerce" },
];

export default function CaseStudiesPage() {
  const [lang, setLang] = useState<Lang>("id");
  const [theme, setTheme] = useState<ThemeMode>("dark");
  const [selectedSector, setSelectedSector] = useState<SectorFilter>("All");
  const [activeCase, setActiveCase] = useState<CaseStudy | null>(null);

  useEffect(() => {
    const savedLang = window.localStorage.getItem("meridian_lang") as Lang | null;
    const savedTheme = window.localStorage.getItem(
      "meridian_theme"
    ) as ThemeMode | null;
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
  const filteredCases =
    selectedSector === "All"
      ? CASE_STUDIES
      : CASE_STUDIES.filter((c) => c.sectorKey === selectedSector);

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
        <section className="max-w-[1320px] mx-auto px-6 md:px-12 pb-14">
          <MaskedText delay={60}>
            <p
              className={`text-xs font-mono uppercase tracking-[0.2em] mb-4 ${
                isDark ? "text-[#C4B5FD]" : "text-[#1871e5]"
              }`}
            >
              {lang === "id"
                ? "03 / STUDI KASUS & PROYEK PRODUKSI"
                : "03 / CASE STUDIES & PRODUCTION PROJECTS"}
            </p>
          </MaskedText>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-semibold tracking-tight leading-[1.08] max-w-4xl">
            <MaskedText delay={160}>
              {lang === "id"
                ? "Bukti implementasi dengan "
                : "Proven deployments with "}
              <span className="font-serif italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-[#7C9CFF] via-[#C4B5FD] to-[#1871e5]">
                {lang === "id" ? "hasil terukur." : "measurable impact."}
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
                ? "Ringkasan proyek implementasi AI lintas industri—mulai dari tantangan operasional, arsitektur solusi, hingga metrik sebelum dan sesudah produksi."
                : "Selected production AI projects across industries—covering operational challenges, solution architecture, and before-versus-after metrics."}
            </p>
          </Reveal>

          <div className="flex flex-wrap gap-2 mt-10">
            {SECTORS.map((sec) => {
              const active = selectedSector === sec.key;
              return (
                <button
                  key={sec.key}
                  type="button"
                  onClick={() => setSelectedSector(sec.key)}
                  className={`px-4 py-2 rounded-full border text-xs font-mono transition-all ${
                    active
                      ? "border-[#1871e5] bg-[#1871e5] text-white"
                      : isDark
                      ? "border-zinc-800 bg-zinc-950 text-zinc-400 hover:text-white"
                      : "border-slate-300 bg-white text-slate-600 hover:text-slate-950"
                  }`}
                >
                  {lang === "id" ? sec.labelId : sec.labelEn}
                </button>
              );
            })}
          </div>
        </section>

        <section className="max-w-[1320px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredCases.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 80}>
                <article
                  onClick={() => setActiveCase(item)}
                  className={`group cursor-pointer rounded-3xl border overflow-hidden h-full flex flex-col justify-between transition-all duration-300 hover:border-[#1871e5]/60 ${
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
                        alt={lang === "id" ? item.titleId : item.titleEn}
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

                    <div className="p-6 md:p-7">
                      <div className="flex items-center justify-between text-xs text-zinc-500 mb-2.5">
                        <span
                          className={`font-semibold ${
                            isDark ? "text-zinc-200" : "text-slate-900"
                          }`}
                        >
                          {item.client}
                        </span>
                        <span>{lang === "id" ? item.sectorId : item.sectorEn}</span>
                      </div>

                      <h2
                        className={`text-xl md:text-2xl font-semibold leading-snug mb-3 transition-colors ${
                          isDark
                            ? "text-zinc-100 group-hover:text-white"
                            : "text-slate-900 group-hover:text-[#1871e5]"
                        }`}
                      >
                        {lang === "id" ? item.titleId : item.titleEn}
                      </h2>

                      <p
                        className={`text-sm leading-relaxed ${
                          isDark ? "text-zinc-400" : "text-slate-600"
                        }`}
                      >
                        {lang === "id" ? item.solutionId : item.solutionEn}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 md:px-7 pb-6 space-y-4">
                    <div
                      className={`p-3.5 rounded-2xl border text-xs leading-relaxed ${
                        isDark
                          ? "bg-[#09090b] border-zinc-800/80 text-zinc-300"
                          : "bg-slate-50 border-slate-200 text-slate-700"
                      }`}
                    >
                      {lang === "id" ? item.beforeAfterId : item.beforeAfterEn}
                    </div>

                    <div className="flex items-center justify-between text-xs font-mono text-zinc-500">
                      <span>{lang === "id" ? item.durationId : item.durationEn}</span>
                      <span className="text-[#1871e5]">
                        {lang === "id" ? "Detail Proyek →" : "Project Brief →"}
                      </span>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div
              className={`mt-16 p-8 md:p-10 rounded-3xl border flex flex-col md:flex-row items-start md:items-center justify-between gap-6 ${
                isDark
                  ? "border-zinc-800 bg-zinc-950"
                  : "border-slate-200 bg-white"
              }`}
            >
              <div>
                <h3 className="text-xl md:text-2xl font-semibold">
                  {lang === "id"
                    ? "Punya use-case proyek yang ingin diuji kelayakan & ROI-nya?"
                    : "Have a project use case ready to scope for ROI?"}
                </h3>
                <p
                  className={`text-sm mt-1 ${
                    isDark ? "text-zinc-400" : "text-slate-600"
                  }`}
                >
                  {lang === "id"
                    ? "Diskusikan target operasional dan arsitektur yang paling sesuai dengan tim kami."
                    : "Discuss operational targets and the right architecture with our team."}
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

        {activeCase && (
          <div
            onClick={() => setActiveCase(null)}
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
                  {activeCase.num} · {activeCase.client} ·{" "}
                  {lang === "id" ? activeCase.durationId : activeCase.durationEn}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveCase(null)}
                  className="text-sm"
                >
                  ✕
                </button>
              </div>

              <h3 className="text-2xl font-semibold leading-snug">
                {lang === "id" ? activeCase.titleId : activeCase.titleEn}
              </h3>

              <div
                className={`p-3.5 rounded-2xl border text-xs font-medium ${
                  isDark
                    ? "bg-[#1871e5]/10 border-[#1871e5]/30 text-[#7C9CFF]"
                    : "bg-blue-50 border-blue-200 text-[#1871e5]"
                }`}
              >
                {lang === "id"
                  ? activeCase.beforeAfterId
                  : activeCase.beforeAfterEn}
              </div>

              <div className="space-y-2 text-sm">
                <p className="text-xs font-mono uppercase tracking-wider text-zinc-500">
                  {lang === "id" ? "Tantangan Bisnis" : "Business Challenge"}
                </p>
                <p className={isDark ? "text-zinc-300" : "text-slate-700"}>
                  {lang === "id"
                    ? activeCase.challengeId
                    : activeCase.challengeEn}
                </p>
              </div>

              <div className="space-y-2 text-sm">
                <p className="text-xs font-mono uppercase tracking-wider text-zinc-500">
                  {lang === "id" ? "Solusi & Implementasi" : "Solution & Delivery"}
                </p>
                <p className={isDark ? "text-zinc-300" : "text-slate-700"}>
                  {lang === "id"
                    ? activeCase.solutionId
                    : activeCase.solutionEn}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                {activeCase.stack.map((tag) => (
                  <span
                    key={tag}
                    className={`px-3 py-1 rounded-full border text-[11px] font-mono ${
                      isDark
                        ? "border-zinc-800 bg-[#09090b] text-zinc-300"
                        : "border-slate-200 bg-slate-50 text-slate-700"
                    }`}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="pt-4 flex justify-end">
                <Link
                  href="/#kontak"
                  onClick={() => setActiveCase(null)}
                  className="px-5 py-2.5 rounded-full bg-gradient-to-r from-[#182B64] via-[#543772] to-[#1871e5] text-white text-xs uppercase tracking-wider font-semibold"
                >
                  {lang === "id"
                    ? "Diskusikan Proyek Serupa →"
                    : "Discuss Similar Project →"}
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
            <Link href="/layanan" className="hover:text-[#1871e5]">
              {lang === "id" ? "Layanan" : "Services"}
            </Link>
            <Link href="/wawasan" className="hover:text-[#1871e5]">
              {lang === "id" ? "Wawasan" : "Insights"}
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}