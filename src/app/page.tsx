"use client";

import React, { useEffect, useRef, useState } from "react";

// ============================================================================
// UTILITY COMPONENT: Smooth Scroll Reveal
// ============================================================================
function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`reveal-transition ${
        isVisible ? "reveal-visible" : "reveal-hidden"
      } ${className}`}
    >
      {children}
    </div>
  );
}

// ============================================================================
// ABSTRACT SVG ARTWORKS UNTUK KARTU STUDI KASUS
// ============================================================================
function CaseArtwork({ variant }: { variant: number }) {
  if (variant === 1) {
    return (
      <svg
        viewBox="0 0 600 360"
        fill="none"
        className="w-full h-full object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105"
      >
        <rect width="600" height="360" fill="#0D0D11" />
        <circle cx="300" cy="180" r="145" stroke="#27272A" strokeWidth="1" />
        <circle
          cx="300"
          cy="180"
          r="95"
          stroke="#2DD4BF"
          strokeOpacity="0.45"
          strokeWidth="1.2"
          strokeDasharray="5 6"
        />
        <circle
          cx="300"
          cy="180"
          r="45"
          fill="#2DD4BF"
          fillOpacity="0.1"
          stroke="#2DD4BF"
          strokeWidth="1.5"
        />
        <line x1="90" y1="180" x2="510" y2="180" stroke="#27272A" />
        <circle cx="395" cy="180" r="5" fill="#2DD4BF" />
      </svg>
    );
  }
  if (variant === 2) {
    return (
      <svg
        viewBox="0 0 600 360"
        fill="none"
        className="w-full h-full object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105"
      >
        <rect width="600" height="360" fill="#0D0D11" />
        {[0, 1, 2, 3].map((i) => (
          <rect
            key={i}
            x={135 + i * 32}
            y={68 + i * 20}
            width="230"
            height="145"
            rx="16"
            stroke={i === 0 ? "#2DD4BF" : "#27272A"}
            strokeOpacity={i === 0 ? 0.75 : 0.85}
            strokeWidth="1.2"
          />
        ))}
        <path
          d="M80 280 C 190 280, 230 100, 350 100 C 440 100, 470 225, 530 225"
          stroke="#2DD4BF"
          strokeWidth="1.5"
        />
        <circle cx="350" cy="100" r="5" fill="#2DD4BF" />
      </svg>
    );
  }
  if (variant === 3) {
    return (
      <svg
        viewBox="0 0 600 360"
        fill="none"
        className="w-full h-full object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105"
      >
        <rect width="600" height="360" fill="#0D0D11" />
        <g stroke="#27272A" strokeWidth="1">
          <rect x="130" y="65" width="105" height="105" rx="12" />
          <rect
            x="247"
            y="65"
            width="105"
            height="105"
            rx="12"
            stroke="#2DD4BF"
            strokeOpacity="0.6"
          />
          <rect x="364" y="65" width="105" height="105" rx="12" />
          <rect x="130" y="182" width="105" height="105" rx="12" />
          <rect x="247" y="182" width="105" height="105" rx="12" />
          <rect
            x="364"
            y="182"
            width="105"
            height="105"
            rx="12"
            stroke="#2DD4BF"
            strokeOpacity="0.35"
          />
        </g>
        <circle
          cx="299.5"
          cy="117.5"
          r="24"
          fill="#2DD4BF"
          fillOpacity="0.16"
          stroke="#2DD4BF"
          strokeWidth="1.4"
        />
        <circle cx="416.5" cy="234.5" r="6" fill="#2DD4BF" />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 600 360"
      fill="none"
      className="w-full h-full object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105"
    >
      <rect width="600" height="360" fill="#0D0D11" />
      <polygon points="300,55 460,275 140,275" stroke="#27272A" strokeWidth="1.2" />
      <polygon
        points="300,105 415,255 185,255"
        stroke="#2DD4BF"
        strokeOpacity="0.55"
        strokeWidth="1.2"
      />
      <circle
        cx="300"
        cy="195"
        r="28"
        fill="#2DD4BF"
        fillOpacity="0.14"
        stroke="#2DD4BF"
      />
    </svg>
  );
}

// ============================================================================
// DATA KONTEN
// ============================================================================
const CLIENTS = [
  "Nusantara Bank",
  "MedikaCare Group",
  "Logistik Prima",
  "Karsa Retail",
  "Artha Finansial",
  "Sentra Manufaktur",
  "Veloce Telecom",
  "Cakrawala Energy",
];

const STATS = [
  { value: "120+", label: "Perusahaan & institusi mitra" },
  { value: "3.4x", label: "Rata-rata ROI tahun pertama" },
  { value: "ISO 27001", label: "Standar keamanan & privasi data" },
  { value: "99.9%", label: "Uptime sistem AI produksi" },
];

const SERVICES = [
  {
    number: "01",
    tag: "Advisory",
    title: "AI Strategy & Readiness",
    description:
      "Audit menyeluruh atas kesiapan data, arsitektur TI, dan proses bisnis untuk menyusun peta jalan adopsi AI yang realistis.",
    benefit: "Menghindari pemborosan investasi pada eksperimen AI tanpa dampak finansial.",
    span: "md:col-span-7",
  },
  {
    number: "02",
    tag: "Knowledge Engine",
    title: "Enterprise RAG & Custom LLM",
    description:
      "Asisten cerdas berbasis dokumen internal resmi perusahaan lengkap dengan sitasi sumber akurat dan hak akses per divisi.",
    benefit: "Pencarian informasi lintas ribuan SOP selesai dalam hitungan detik.",
    span: "md:col-span-5",
  },
  {
    number: "03",
    tag: "Automation",
    title: "Intelligent Workflow Automation",
    description:
      "Otomatisasi ekstraksi dokumen, validasi invoice, pemrosesan klaim, dan triase layanan dengan kontrol human-in-the-loop.",
    benefit: "Memangkas beban kerja administratif berulang hingga 65%.",
    span: "md:col-span-5",
  },
  {
    number: "04",
    tag: "Compliance",
    title: "AI Governance & Security",
    description:
      "Perancangan guardrails keamanan prompt, enkripsi data sensitif, serta kerangka tata kelola AI sesuai regulasi industri.",
    benefit: "Perlindungan penuh terhadap kebocoran data rahasia perusahaan.",
    span: "md:col-span-7",
  },
];

const CASE_STUDIES = [
  {
    id: "nusantara",
    client: "Nusantara Bank",
    sector: "Perbankan & Keuangan",
    title: "Asisten Kepatuhan & Regulasi Internal Berbasis Enterprise RAG",
    beforeAfter: "Before: Riset SOP manual 45 menit → After: Jawaban tersitasi 3 menit.",
    metric: "-71% waktu riset",
    variant: 1,
  },
  {
    id: "logistik",
    client: "Logistik Prima",
    sector: "Rantai Pasok & Distribusi",
    title: "Otomatisasi Dokumen Pengiriman & Prediksi Stok Multi-Gudang",
    beforeAfter: "Before: Input invoice manual rawan salah → After: Akurasi ekstraksi 99.2%.",
    metric: "-28% stok berlebih",
    variant: 2,
  },
  {
    id: "medikacare",
    client: "MedikaCare Group",
    sector: "Layanan Kesehatan",
    title: "Sistem Triase & Ringkasan Otomatis Interaksi Layanan Pasien",
    beforeAfter: "Before: Antrean tiket eskalasi menumpuk → After: Respons awal 2.8x lebih cepat.",
    metric: "94% kepuasan user",
    variant: 3,
  },
  {
    id: "karsa",
    client: "Karsa Retail",
    sector: "Omnichannel Commerce",
    title: "Mesin Rekomendasi Katalog & Peramalan Permintaan Musiman",
    beforeAfter: "Before: Promosi generik margin tipis → After: Konversi keranjang naik 31%.",
    metric: "+31% konversi",
    variant: 4,
  },
];

const TESTIMONIALS = [
  {
    quote:
      "Meridian AI membantu kami memilah inisiatif AI yang benar-benar menghasilkan efisiensi operasional. Dalam 10 minggu, sistem sudah berjalan stabil di produksi.",
    name: "Hendrawan Wijaya",
    role: "VP of Digital Transformation",
    company: "Nusantara Bank",
  },
  {
    quote:
      "Pendekatan keamanan data dan tata kelola mereka membuat divisi IT serta legal kami merasa tenang sejak hari pertama. Kini dipakai ratusan staf setiap hari.",
    name: "Ratna Kusuma",
    role: "Chief Information Officer",
    company: "MedikaCare Group",
  },
  {
    quote:
      "Bukan sekadar teori, tim konsultan mereka turun langsung merapikan arsitektur data kami hingga memberikan penghematan biaya nyata di kuartal pertama.",
    name: "Bima Prakoso",
    role: "Head of Operations",
    company: "Logistik Prima",
  },
  {
    quote:
      "Kualitas rekayasa dan kejelasan komunikasi mereka jauh di atas konsultan konvensional. Setiap milestone terukur jelas dari sisi teknis maupun bisnis.",
    name: "Clarissa Tan",
    role: "Director of Product & Data",
    company: "Karsa Retail",
  },
];

// ============================================================================
// MAIN PAGE COMPONENT
// ============================================================================
export default function MeridianStudioStylePage() {
  const [scrollY, setScrollY] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Refs & State untuk Sticky Scroll-Linked Horizontal Parallax (Studi Kasus)
  const caseSectionRef = useRef<HTMLElement>(null);
  const caseTrackRef = useRef<HTMLDivElement>(null);
  const [caseTranslateX, setCaseTranslateX] = useState(0);
  const [caseProgress, setCaseProgress] = useState(0);

  const [formState, setFormState] = useState({
    name: "",
    email: "",
    company: "",
    topic: "AI Strategy & Readiness",
    message: "",
  });

  // Scroll Listener untuk Hero Parallax + Sticky Case Studies Horizontal Scrub
  useEffect(() => {
    let ticking = false;

    const updateOnScroll = () => {
      setScrollY(window.scrollY);

      if (caseSectionRef.current && caseTrackRef.current) {
        const sectionRect = caseSectionRef.current.getBoundingClientRect();
        const scrollableDistance = sectionRect.height - window.innerHeight;

        if (scrollableDistance > 0) {
          // Hitung progres 0 -> 1 selama berada di dalam section Studi Kasus
          const rawProgress = -sectionRect.top / scrollableDistance;
          const clamped = Math.max(0, Math.min(1, rawProgress));
          setCaseProgress(clamped);

          // Hitung jarak geser maksimal dari lebar track kartu dikurangi lebar viewport
          const maxShift = Math.max(
            0,
            caseTrackRef.current.scrollWidth - window.innerWidth + 96
          );
          setCaseTranslateX(-clamped * maxShift);
        }
      }

      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateOnScroll);
        ticking = true;
      }
    };

    updateOnScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", updateOnScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", updateOnScroll);
    };
  }, []);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100 relative">
      {/* ====================================================================
          FLOATING PILL NAVBAR
      ==================================================================== */}
      <header className="fixed top-4 inset-x-0 z-50 px-4 sm:px-6">
        <div
          className={`max-w-6xl mx-auto rounded-full transition-all duration-500 ease-out-expo px-6 py-3.5 flex items-center justify-between ${
            scrollY > 24
              ? "bg-[#09090b]/85 backdrop-blur-xl border border-zinc-800/90 shadow-[0_12px_40px_rgba(0,0,0,0.6)]"
              : "bg-zinc-950/40 backdrop-blur-md border border-zinc-800/50"
          }`}
        >
          <a href="#" className="flex items-center gap-2.5">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-50" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-teal-400" />
            </span>
            <span className="text-base font-semibold tracking-tight text-zinc-50">
              MERIDIAN <span className="text-teal-400 font-normal">AI</span>
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-8 text-xs font-medium uppercase tracking-wider text-zinc-400">
            <a href="#tentang" className="hover:text-zinc-100 transition-colors">
              Tentang
            </a>
            <a href="#layanan" className="hover:text-zinc-100 transition-colors">
              Layanan
            </a>
            <a href="#portofolio" className="hover:text-zinc-100 transition-colors">
              Studi Kasus
            </a>
            <a href="#testimoni" className="hover:text-zinc-100 transition-colors">
              Testimoni
            </a>
          </nav>

          <div className="hidden md:flex items-center">
            <a
              href="#kontak"
              className="px-5 py-2 text-xs font-semibold uppercase tracking-wider rounded-full bg-teal-400 text-zinc-950 hover:bg-teal-300 transition-all duration-300 hover:scale-[1.03] active:scale-[0.98]"
            >
              Konsultasi
            </a>
          </div>

          <button
            type="button"
            aria-label="Toggle Menu"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-1.5 text-zinc-300 hover:text-white"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.7} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.7} d="M4 8h16M4 16h16" />
              )}
            </svg>
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden max-w-6xl mx-auto mt-2 rounded-3xl bg-[#09090b]/95 backdrop-blur-xl border border-zinc-800 p-6 space-y-4">
            <div className="flex flex-col space-y-3 text-sm text-zinc-300">
              <a href="#tentang" onClick={() => setMobileMenuOpen(false)} className="hover:text-teal-400">
                Tentang Kami
              </a>
              <a href="#layanan" onClick={() => setMobileMenuOpen(false)} className="hover:text-teal-400">
                Layanan Utama
              </a>
              <a href="#portofolio" onClick={() => setMobileMenuOpen(false)} className="hover:text-teal-400">
                Studi Kasus
              </a>
              <a href="#testimoni" onClick={() => setMobileMenuOpen(false)} className="hover:text-teal-400">
                Testimoni Klien
              </a>
            </div>
            <a
              href="#kontak"
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full text-center py-3 rounded-full bg-teal-400 text-zinc-950 font-semibold text-sm"
            >
              Hubungi Kami
            </a>
          </div>
        )}
      </header>

      {/* ====================================================================
          1. HERO SECTION
      ==================================================================== */}
      <section className="relative min-h-screen flex flex-col justify-center pt-36 pb-20 md:pt-44 md:pb-28 bg-subtle-grid overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden flex items-center justify-center"
        >
          <svg
            viewBox="0 0 1000 1000"
            fill="none"
            className="w-[920px] h-[920px] md:w-[1180px] md:h-[1180px] opacity-60"
            style={{
              transform: `translate3d(0, ${scrollY * 0.16}px, 0) rotate(${scrollY * 0.02}deg)`,
              transition: "transform 100ms linear",
            }}
          >
            <defs>
              <radialGradient id="heroGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#2DD4BF" stopOpacity="0.16" />
                <stop offset="65%" stopColor="#2DD4BF" stopOpacity="0.02" />
                <stop offset="100%" stopColor="#09090B" stopOpacity="0" />
              </radialGradient>
            </defs>
            <circle cx="500" cy="500" r="460" fill="url(#heroGlow)" />
            <circle cx="500" cy="500" r="440" stroke="#27272A" strokeWidth="1" />
            <circle
              cx="500"
              cy="500"
              r="325"
              stroke="#2DD4BF"
              strokeOpacity="0.24"
              strokeWidth="1"
              strokeDasharray="6 10"
            />
            <circle cx="500" cy="500" r="205" stroke="#27272A" strokeWidth="1" />
            <circle cx="500" cy="60" r="4.5" fill="#2DD4BF" />
          </svg>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 w-full">
          <div className="max-w-5xl">
            <Reveal>
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-zinc-800 bg-zinc-900/70 backdrop-blur-sm mb-8">
                <span className="h-1.5 w-1.5 rounded-full bg-teal-400" />
                <span className="text-xs font-medium uppercase tracking-widest text-zinc-300">
                  Strategic AI Consultancy &amp; Engineering
                </span>
              </div>
            </Reveal>

            <Reveal delay={100}>
              <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-[5rem] font-semibold tracking-tight text-zinc-50 leading-[1.06]">
                Merancang sistem AI yang bekerja dengan{" "}
                <span className="font-serif italic font-normal tracking-normal text-[1.08em] text-transparent bg-clip-text bg-gradient-to-r from-teal-300 via-teal-400 to-teal-200 pr-2">
                  presisi &amp; dampak nyata.
                </span>
              </h1>
            </Reveal>

            <Reveal delay={200}>
              <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
                <p className="lg:col-span-7 text-lg md:text-xl text-zinc-400 leading-relaxed">
                  Kami mendampingi perusahaan membangun strategi kecerdasan buatan, sistem pengetahuan internal berbasis RAG, dan otomatisasi operasional dengan standar keamanan enterprise.
                </p>

                <div className="lg:col-span-5 flex flex-wrap lg:justify-end items-center gap-4">
                  <a
                    href="#kontak"
                    className="px-7 py-3.5 rounded-full bg-teal-400 text-zinc-950 font-semibold text-sm hover:bg-teal-300 transition-all duration-300 ease-out-expo hover:scale-[1.03] shadow-[0_0_30px_rgba(45,212,191,0.22)]"
                  >
                    Hubungi Kami
                  </a>
                  <a
                    href="#portofolio"
                    className="px-7 py-3.5 rounded-full border border-zinc-800 bg-zinc-900/60 text-zinc-200 font-medium text-sm hover:border-zinc-600 hover:bg-zinc-900 transition-all duration-300"
                  >
                    Eksplorasi Kasus
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ====================================================================
          2. SOCIAL PROOF / KREDIBILITAS
      ==================================================================== */}
      <section className="py-16 border-y border-zinc-900 bg-zinc-950/60 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-10 mb-8">
          <p className="text-xs font-medium uppercase tracking-widest text-zinc-500">
            Dipercaya 120+ Perusahaan &amp; Institusi Terkemuka
          </p>
        </div>

        <div className="relative w-full overflow-hidden pause-on-hover py-2">
          <div className="animate-marquee-slow flex items-center gap-4">
            {[...CLIENTS, ...CLIENTS].map((client, index) => (
              <div
                key={`${client}-${index}`}
                className="px-7 py-3.5 rounded-full border border-zinc-800/80 bg-[#09090b] text-sm font-medium text-zinc-400 hover:text-teal-300 hover:border-teal-400/40 transition-colors whitespace-nowrap"
              >
                {client}
              </div>
            ))}
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 md:px-10 mt-12 pt-10 border-t border-zinc-900">
          <Reveal>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {STATS.map((stat) => (
                <div key={stat.label}>
                  <p className="text-3xl md:text-4xl font-semibold tracking-tight text-zinc-50">
                    {stat.value}
                  </p>
                  <p className="mt-1.5 text-sm text-zinc-500">{stat.label}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ====================================================================
          3. TENTANG KAMI (ABOUT US)
      ==================================================================== */}
      <section id="tentang" className="py-24 md:py-36 border-b border-zinc-900">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <Reveal>
                <p className="text-xs font-medium uppercase tracking-widest text-teal-400 mb-4">
                  Tentang Kami
                </p>
                <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-zinc-50 leading-[1.12] mb-8">
                  Mengubah kompleksitas AI menjadi{" "}
                  <span className="font-serif italic font-normal text-teal-400">
                    keunggulan operasional.
                  </span>
                </h2>
                <p className="text-zinc-400 text-base md:text-lg leading-relaxed mb-8">
                  Meridian AI lahir untuk menjembatani celah antara potensi teknologi kecerdasan buatan dan realitas bisnis perusahaan. Setiap arsitektur dirancang bersama konsultan senior agar terintegrasi mulus dengan alur kerja dan standar keamanan Anda.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-6 rounded-3xl border border-zinc-800/80 bg-zinc-950/60">
                    <span className="text-xs font-mono text-teal-400">01 / VISI &amp; MISI</span>
                    <h3 className="text-zinc-100 font-medium mt-2 mb-1.5">AI yang Terukur &amp; Etis</h3>
                    <p className="text-sm text-zinc-500 leading-relaxed">
                      Membangun fondasi kecerdasan buatan yang transparan, aman diaudit, dan berdampak langsung pada efisiensi tim.
                    </p>
                  </div>
                  <div className="p-6 rounded-3xl border border-zinc-800/80 bg-zinc-950/60">
                    <span className="text-xs font-mono text-teal-400">02 / KEUNGGULAN</span>
                    <h3 className="text-zinc-100 font-medium mt-2 mb-1.5">Agnostik &amp; Senior-Led</h3>
                    <p className="text-sm text-zinc-500 leading-relaxed">
                      Bebas memilih model terbaik sesuai kebutuhan biaya dan privasi tanpa ketergantungan pada satu vendor.
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-5">
              <Reveal delay={150}>
                <div className="relative aspect-square rounded-3xl border border-zinc-800/80 bg-zinc-950/90 p-8 flex items-center justify-center overflow-hidden">
                  <svg viewBox="0 0 400 400" fill="none" className="w-full h-full">
                    <circle cx="200" cy="200" r="155" stroke="#27272A" strokeWidth="1" />
                    <circle cx="200" cy="200" r="115" stroke="#2DD4BF" strokeOpacity="0.35" strokeDasharray="3 6" />
                    <circle cx="200" cy="200" r="72" stroke="#3F3F46" />
                    <circle cx="200" cy="200" r="30" stroke="#2DD4BF" strokeWidth="1.5" />
                    <circle cx="200" cy="200" r="5" fill="#2DD4BF" />
                    <line x1="200" y1="20" x2="200" y2="380" stroke="#27272A" />
                    <line x1="200" y1="200" x2="380" y2="200" stroke="#27272A" />
                    <circle cx="315" cy="200" r="4.5" fill="#2DD4BF" />
                  </svg>
                  <div className="absolute bottom-5 left-6 right-6 flex justify-between text-[11px] font-mono text-zinc-500">
                    <span>MERIDIAN ADVISORY</span>
                    <span className="text-teal-400">JKT · SGP</span>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          4. LAYANAN UTAMA (Asymmetric Bento Grid)
      ==================================================================== */}
      <section id="layanan" className="py-24 md:py-36 bg-zinc-950/40 border-b border-zinc-900">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <Reveal>
            <div className="max-w-2xl mb-16">
              <p className="text-xs font-medium uppercase tracking-widest text-teal-400 mb-3">
                Layanan Utama
              </p>
              <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-zinc-50">
                Kapabilitas inti dari{" "}
                <span className="font-serif italic font-normal text-teal-400">
                  audit hingga produksi.
                </span>
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {SERVICES.map((service, idx) => (
              <Reveal key={service.number} delay={idx * 100} className={service.span}>
                <div className="group h-full p-8 md:p-10 rounded-3xl border border-zinc-800/80 bg-[#09090b] transition-all duration-500 ease-out-expo hover:border-teal-400/50 hover:-translate-y-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-8">
                      <span className="px-3.5 py-1 rounded-full border border-zinc-800 bg-zinc-900/80 text-xs font-mono text-teal-400">
                        {service.number} · {service.tag}
                      </span>
                      <span className="w-9 h-9 rounded-full border border-zinc-800 flex items-center justify-center text-zinc-400 group-hover:border-teal-400 group-hover:text-teal-400 transition-colors">
                        ↗
                      </span>
                    </div>

                    <h3 className="text-2xl font-semibold text-zinc-100 mb-3 tracking-tight">
                      {service.title}
                    </h3>
                    <p className="text-zinc-400 text-sm md:text-base leading-relaxed mb-8">
                      {service.description}
                    </p>
                  </div>

                  <div className="pt-5 border-t border-zinc-900">
                    <span className="block text-[11px] font-mono uppercase tracking-wider text-teal-400 mb-1">
                      Manfaat Bagi Klien
                    </span>
                    <p className="text-sm text-zinc-200">{service.benefit}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================================
          5. PORTOFOLIO / STUDI KASUS (STICKY SCROLL-LINKED HORIZONTAL PARALLAX)
      ==================================================================== */}
      <section
        id="portofolio"
        ref={caseSectionRef}
        className="relative h-[280vh] border-b border-zinc-900 bg-[#09090b]"
      >
        {/* Sticky Viewport Container: Mengunci layar saat di-scroll & menggeser kartu ke samping */}
        <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 md:px-10 w-full mb-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <p className="text-xs font-medium uppercase tracking-widest text-teal-400 mb-3">
                  Portofolio &amp; Studi Kasus
                </p>
                <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-zinc-50">
                  Bukti implementasi dengan{" "}
                  <span className="font-serif italic font-normal text-teal-400">
                    hasil terukur.
                  </span>
                </h2>
              </div>

              <span className="text-xs font-mono text-zinc-500">
                0{Math.min(CASE_STUDIES.length, Math.floor(caseProgress * CASE_STUDIES.length) + 1)} / 0{CASE_STUDIES.length}
              </span>
            </div>
          </div>

          {/* Track Kartu yang Bergerak Mengikuti Scroll Vertikal */}
          <div className="w-full">
            <div
              ref={caseTrackRef}
              style={{
                transform: `translate3d(${caseTranslateX}px, 0, 0)`,
                willChange: "transform",
              }}
              className="flex gap-7 px-6 md:px-[max(2.5rem,calc((100vw-80rem)/2+2.5rem))] transition-transform duration-150 ease-out"
            >
              {CASE_STUDIES.map((project) => (
                <article
                  key={project.id}
                  className="group shrink-0 w-[85vw] sm:w-[430px] md:w-[470px] rounded-3xl border border-zinc-800/90 bg-zinc-950/80 overflow-hidden flex flex-col justify-between transition-colors duration-500 hover:border-teal-400/50"
                >
                  <div>
                    <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-zinc-800/80 bg-[#0D0D11]">
                      <CaseArtwork variant={project.variant} />
                      <span className="absolute top-4 right-4 px-3.5 py-1 rounded-full bg-zinc-950/85 backdrop-blur-md border border-zinc-800 text-xs font-medium text-teal-400">
                        {project.metric}
                      </span>
                    </div>

                    <div className="p-7">
                      <div className="flex items-center justify-between text-xs text-zinc-500 mb-3">
                        <span className="font-semibold text-zinc-200">{project.client}</span>
                        <span>{project.sector}</span>
                      </div>
                      <h3 className="text-xl font-medium text-zinc-100 leading-snug group-hover:text-white transition-colors">
                        {project.title}
                      </h3>
                    </div>
                  </div>

                  <div className="px-7 pb-7">
                    <div className="p-4 rounded-2xl bg-[#09090b] border border-zinc-800/80 text-xs text-zinc-400 leading-relaxed">
                      {project.beforeAfter}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Progress Line Minimalis */}
          <div className="max-w-7xl mx-auto px-6 md:px-10 w-full mt-10">
            <div className="h-[2px] w-full bg-zinc-900 rounded-full overflow-hidden">
              <div
                className="h-full bg-teal-400 transition-all duration-100"
                style={{ width: `${Math.max(12, caseProgress * 100)}%` }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          6. TESTIMONI KLIEN (AUTO-SCROLLING CAROUSEL)
      ==================================================================== */}
      <section id="testimoni" className="py-24 md:py-36 bg-zinc-950/40 border-b border-zinc-900 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-10 mb-14">
          <Reveal>
            <div>
              <p className="text-xs font-medium uppercase tracking-widest text-teal-400 mb-3">
                Testimoni Klien
              </p>
              <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-zinc-50">
                Dipercaya oleh para{" "}
                <span className="font-serif italic font-normal text-teal-400">
                  pemimpin industri.
                </span>
              </h2>
            </div>
          </Reveal>
        </div>

        <div className="relative w-full overflow-hidden pause-on-hover">
          <div className="pointer-events-none absolute inset-y-0 left-0 w-16 md:w-32 bg-gradient-to-r from-[#09090b] to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-16 md:w-32 bg-gradient-to-l from-[#09090b] to-transparent z-10" />

          <div className="animate-marquee-testimonials flex gap-6 py-2">
            {[...TESTIMONIALS, ...TESTIMONIALS].map((item, idx) => (
              <blockquote
                key={`${item.name}-${idx}`}
                className="w-[330px] sm:w-[420px] shrink-0 p-8 rounded-3xl border border-zinc-800/80 bg-[#09090b] hover:border-teal-400/40 transition-colors flex flex-col justify-between"
              >
                <p className="text-zinc-300 text-sm md:text-base leading-relaxed">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <footer className="mt-8 pt-5 border-t border-zinc-900">
                  <p className="font-medium text-zinc-100 text-sm">{item.name}</p>
                  <p className="text-xs text-zinc-500 mt-0.5">
                    {item.role} · <span className="text-teal-400">{item.company}</span>
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================================
          7. KONTAK & PENUTUP (FOOTER)
      ==================================================================== */}
      <section id="kontak" className="py-24 md:py-36 relative">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-5">
              <Reveal>
                <p className="text-xs font-medium uppercase tracking-widest text-teal-400 mb-3">
                  Kontak &amp; Konsultasi
                </p>
                <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-zinc-50 leading-[1.1] mb-6">
                  Mulai diskusi{" "}
                  <span className="font-serif italic font-normal text-teal-400">
                    strategi AI Anda.
                  </span>
                </h2>
                <p className="text-zinc-400 leading-relaxed mb-8">
                  Jadwalkan sesi konsultasi awal bersama tim konsultan senior kami untuk memetakan peluang otomatisasi dan efisiensi di perusahaan Anda.
                </p>

                <div className="mb-8">
                  <a
                    href="https://wa.me/6281234567890"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-teal-400/10 border border-teal-400/40 text-teal-300 text-sm font-medium hover:bg-teal-400 hover:text-zinc-950 transition-all duration-300"
                  >
                    <span>Chat Langsung via WhatsApp</span>
                    <span>↗</span>
                  </a>
                </div>

                <div className="space-y-4 text-sm border-t border-zinc-900 pt-6">
                  <div>
                    <span className="block text-zinc-500 text-xs mb-0.5">Email</span>
                    <a href="mailto:partners@meridian-ai.id" className="text-zinc-200 hover:text-teal-400 transition-colors">
                      partners@meridian-ai.id
                    </a>
                  </div>
                  <div>
                    <span className="block text-zinc-500 text-xs mb-0.5">Nomor Telepon</span>
                    <span className="text-zinc-200">(021) 5098-7654</span>
                  </div>
                  <div>
                    <span className="block text-zinc-500 text-xs mb-0.5">Alamat Kantor</span>
                    <p className="text-zinc-300">
                      Menara Sudirman Lt. 18, Jl. Jend. Sudirman Kav. 60, Jakarta Selatan 12190
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-7">
              <Reveal delay={120}>
                <div className="p-8 md:p-10 rounded-3xl border border-zinc-800/90 bg-zinc-950/80">
                  {submitted ? (
                    <div className="py-12 text-center space-y-4">
                      <div className="w-12 h-12 rounded-full bg-teal-400/15 border border-teal-400/40 text-teal-400 flex items-center justify-center mx-auto">
                        ✓
                      </div>
                      <h3 className="text-2xl font-semibold text-zinc-50">
                        Permintaan konsultasi terkirim.
                      </h3>
                      <p className="text-zinc-400 max-w-md mx-auto text-sm leading-relaxed">
                        Terima kasih, {formState.name || "Mitra"}. Konsultan kami akan menghubungi Anda maksimal dalam 1x24 jam kerja.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(false);
                          setFormState({
                            name: "",
                            email: "",
                            company: "",
                            topic: "AI Strategy & Readiness",
                            message: "",
                          });
                        }}
                        className="mt-4 inline-flex items-center px-5 py-2.5 rounded-full border border-zinc-800 text-xs font-medium text-zinc-300 hover:border-zinc-600 transition-colors"
                      >
                        Kirim pesan lain
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleFormSubmit} className="space-y-6">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div>
                          <label htmlFor="name" className="block text-xs font-medium text-zinc-400 mb-2">
                            Nama Lengkap *
                          </label>
                          <input
                            id="name"
                            type="text"
                            required
                            placeholder="Andi Pratama"
                            value={formState.name}
                            onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                            className="w-full px-4 py-3 rounded-2xl bg-[#09090b] border border-zinc-800 text-zinc-100 placeholder-zinc-600 text-sm focus:outline-none focus:border-teal-400 transition-colors"
                          />
                        </div>
                        <div>
                          <label htmlFor="email" className="block text-xs font-medium text-zinc-400 mb-2">
                            Email Kerja *
                          </label>
                          <input
                            id="email"
                            type="email"
                            required
                            placeholder="andi@perusahaan.co.id"
                            value={formState.email}
                            onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                            className="w-full px-4 py-3 rounded-2xl bg-[#09090b] border border-zinc-800 text-zinc-100 placeholder-zinc-600 text-sm focus:outline-none focus:border-teal-400 transition-colors"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div>
                          <label htmlFor="company" className="block text-xs font-medium text-zinc-400 mb-2">
                            Nama Perusahaan
                          </label>
                          <input
                            id="company"
                            type="text"
                            placeholder="PT Nusantara Digital"
                            value={formState.company}
                            onChange={(e) => setFormState({ ...formState, company: e.target.value })}
                            className="w-full px-4 py-3 rounded-2xl bg-[#09090b] border border-zinc-800 text-zinc-100 placeholder-zinc-600 text-sm focus:outline-none focus:border-teal-400 transition-colors"
                          />
                        </div>
                        <div>
                          <label htmlFor="topic" className="block text-xs font-medium text-zinc-400 mb-2">
                            Layanan yang Diminati
                          </label>
                          <select
                            id="topic"
                            value={formState.topic}
                            onChange={(e) => setFormState({ ...formState, topic: e.target.value })}
                            className="w-full px-4 py-3 rounded-2xl bg-[#09090b] border border-zinc-800 text-zinc-100 text-sm focus:outline-none focus:border-teal-400 transition-colors"
                          >
                            <option value="AI Strategy & Readiness">AI Strategy &amp; Readiness</option>
                            <option value="Enterprise RAG & Custom LLM">Enterprise RAG &amp; Custom LLM</option>
                            <option value="Intelligent Workflow Automation">Intelligent Workflow Automation</option>
                            <option value="AI Governance & Security">AI Governance &amp; Security</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label htmlFor="message" className="block text-xs font-medium text-zinc-400 mb-2">
                          Kebutuhan &amp; Tujuan Proyek *
                        </label>
                        <textarea
                          id="message"
                          rows={4}
                          required
                          placeholder="Jelaskan secara singkat tantangan bisnis atau sistem AI yang ingin Anda bangun..."
                          value={formState.message}
                          onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                          className="w-full px-4 py-3 rounded-2xl bg-[#09090b] border border-zinc-800 text-zinc-100 placeholder-zinc-600 text-sm focus:outline-none focus:border-teal-400 transition-colors resize-none"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-teal-400 text-zinc-950 font-semibold text-sm hover:bg-teal-300 transition-all duration-300 ease-out-expo hover:scale-[1.02] active:scale-[0.98]"
                      >
                        Kirim Permintaan Konsultasi
                      </button>
                    </form>
                  )}
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-zinc-900 py-14 bg-[#09090b]">
        <div className="max-w-7xl mx-auto px-6 md:px-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <div className="flex items-center gap-2.5 mb-2">
              <span className="h-2.5 w-2.5 rounded-full bg-teal-400" />
              <span className="text-base font-semibold tracking-tight text-zinc-100">
                MERIDIAN <span className="text-teal-400 font-normal">AI</span>
              </span>
            </div>
            <p className="text-xs text-zinc-500">
              © {new Date().getFullYear()} PT Meridian Konsultan Kecerdasan Buatan. All rights reserved.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-7 text-xs text-zinc-400">
            <a href="#tentang" className="hover:text-zinc-100 transition-colors">
              Tentang Kami
            </a>
            <a href="#layanan" className="hover:text-zinc-100 transition-colors">
              Layanan
            </a>
            <a href="#portofolio" className="hover:text-zinc-100 transition-colors">
              Studi Kasus
            </a>
            <a href="#testimoni" className="hover:text-zinc-100 transition-colors">
              Testimoni
            </a>
            <span className="text-zinc-800">|</span>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-teal-400 transition-colors">
              LinkedIn
            </a>
            <a href="https://x.com" target="_blank" rel="noreferrer" className="hover:text-teal-400 transition-colors">
              X (Twitter)
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-teal-400 transition-colors">
              Instagram
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}