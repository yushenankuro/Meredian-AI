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

export default function AboutPage() {
  const [lang, setLang] = useState<Lang>("id");
  const [theme, setTheme] = useState<ThemeMode>("dark");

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

  const copy =
    lang === "id"
      ? {
          kicker: "05 / TENTANG MERIDIAN AI",
          line1: "Konsultasi AI yang fokus",
          line2Italic: "pada eksekusi nyata.",
          lead: "Meridian AI mendampingi organisasi menavigasi transformasi kecerdasan buatan secara terstruktur—menjembatani strategi bisnis, arsitektur data, dan tata kelola yang dapat diaudit.",
          storyTitle: "Mengapa Kami Hadir",
          storyP1:
            "Terlalu banyak proyek AI korporat berhenti di tahap demo mengesankan namun gagal memberikan dampak finansial atau operasional. Di sisi lain, adopsi tanpa tata kelola justru memicu risiko kebocoran data dan halusinasi model.",
          storyP2:
            "Kami membangun Meridian AI dengan memadukan konsultan strategi senior dan engineer sistem produksi. Setiap inisiatif dimulai dari masalah bisnis yang jelas, metrik baseline yang disepakati, serta batasan keamanan sejak hari pertama.",
          pillars: [
            {
              num: "01",
              tag: "VISI",
              title: "Standar Transformasi AI Enterprise",
              desc: "Menjadi mitra rujukan transformasi kecerdasan buatan yang beretika, aman, dan berdampak nyata bagi organisasi di Asia Tenggara.",
            },
            {
              num: "02",
              tag: "MISI",
              title: "Presisi Data & Tata Kelola",
              desc: "Menghadirkan sistem AI berbasis pengetahuan terverifikasi dengan sitasi sumber, kontrol akses ketat, dan jejak audit transparan.",
            },
            {
              num: "03",
              tag: "KEUNGGULAN",
              title: "Independen & Berorientasi ROI",
              desc: "Arsitektur agnostik terhadap vendor model maupun cloud, memastikan keputusan teknologi didorong oleh kebutuhan bisnis dan efisiensi biaya.",
            },
          ],
          principlesKicker: "PRINSIP KERJA KAMI",
          principlesTitle: "Empat pegangan di setiap proyek",
          principles: [
            {
              code: "PRINCIPLE 01",
              title: "Outcome Before Technology",
              desc: "Kami tidak memaksakan LLM untuk masalah yang lebih cepat dan murah diselesaikan oleh analitik atau aturan deterministik.",
            },
            {
              code: "PRINCIPLE 02",
              title: "Security by Design",
              desc: "Privasi data, redaksi PII, dan pembatasan hak akses (RBAC) dirancang sejak arsitektur awal—bukan ditempel di akhir.",
            },
            {
              code: "PRINCIPLE 03",
              title: "Verifiable & Grounded",
              desc: "Setiap jawaban berbasis dokumen internal wajib menyertakan rujukan sumber yang jelas agar tim dapat memvalidasi fakta.",
            },
            {
              code: "PRINCIPLE 04",
              title: "Capability Transfer",
              desc: "Kami melatih dan mendampingi tim internal klien agar mampu mengoperasikan, mengevaluasi, dan mengembangkan sistem secara mandiri.",
            },
          ],
          leadersKicker: "KEPEMIMPINAN & TIM INTI",
          leadersTitle: "Dipimpin praktisi strategi & rekayasa sistem",
          leaders: [
            {
              name: "Dr. Aditya Pratama",
              role: "Managing Partner · AI Strategy",
              bio: "14+ tahun mendampingi transformasi digital dan strategi data di sektor perbankan, keuangan, dan konglomerasi regional.",
              image:
                "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=900&q=80",
            },
            {
              name: "Nadia Kartika",
              role: "Principal Data & RAG Architect",
              bio: "Spesialis arsitektur pencarian hybrid, tata kelola pengetahuan enterprise, dan pipeline evaluasi kualitas model di lingkungan produksi.",
              image:
                "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=900&q=80",
            },
            {
              name: "Reza Mahendra",
              role: "Director of Intelligent Automation",
              bio: "Berpengalaman mengintegrasikan otomasi dokumen multi-modal, AI agent terkelola, dan alur kerja ERP/CRM berskala besar.",
              image:
                "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=900&q=80",
            },
          ],
          ctaTitle: "Ingin mengenal lebih dekat bagaimana kami bekerja?",
          ctaDesc:
            "Diskusikan konteks organisasi, kesiapan data, atau target efisiensi tim Anda dalam sesi singkat bersama mitra kami.",
          ctaBtn: "Hubungi Tim Kami →",
        }
      : {
          kicker: "05 / ABOUT MERIDIAN AI",
          line1: "AI advisory focused",
          line2Italic: "on real execution.",
          lead: "Meridian AI partners with organizations to navigate artificial intelligence adoption with discipline—connecting business strategy, data architecture, and auditable governance.",
          storyTitle: "Why We Exist",
          storyP1:
            "Too many enterprise AI initiatives stall after flashy demos without delivering measurable financial or operational impact. Conversely, unguarded adoption introduces data exposure and model hallucination risks.",
          storyP2:
            "We built Meridian AI by pairing senior strategy advisors with production systems engineers. Every engagement starts with a clear business problem, agreed baseline metrics, and security boundaries from day one.",
          pillars: [
            {
              num: "01",
              tag: "VISION",
              title: "Benchmark for Enterprise AI",
              desc: "To be a trusted reference partner for ethical, secure, and high-impact artificial intelligence transformation across Southeast Asia.",
            },
            {
              num: "02",
              tag: "MISSION",
              title: "Grounded Data & Governance",
              desc: "Deliver AI systems backed by verified knowledge, source citations, strict access control, and transparent audit trails.",
            },
            {
              num: "03",
              tag: "ADVANTAGE",
              title: "Independent & ROI-Driven",
              desc: "Model- and cloud-agnostic architecture so technology choices stay anchored to business outcomes and cost efficiency.",
            },
          ],
          principlesKicker: "HOW WE OPERATE",
          principlesTitle: "Four principles in every engagement",
          principles: [
            {
              code: "PRINCIPLE 01",
              title: "Outcome Before Technology",
              desc: "We never force an LLM onto problems that are faster, cheaper, and more reliable with deterministic rules or classical analytics.",
            },
            {
              code: "PRINCIPLE 02",
              title: "Security by Design",
              desc: "Data privacy, PII redaction, and role-based access control (RBAC) are engineered into the core architecture—not bolted on later.",
            },
            {
              code: "PRINCIPLE 03",
              title: "Verifiable & Grounded",
              desc: "Responses grounded in internal repositories carry clear source citations so teams can verify facts with confidence.",
            },
            {
              code: "PRINCIPLE 04",
              title: "Capability Transfer",
              desc: "We enable internal teams to operate, evaluate, and evolve AI workflows independently over time.",
            },
          ],
          leadersKicker: "LEADERSHIP & PRACTICE LEADS",
          leadersTitle: "Led by strategy and systems practitioners",
          leaders: [
            {
              name: "Dr. Aditya Pratama",
              role: "Managing Partner · AI Strategy",
              bio: "14+ years advising on digital transformation and data strategy across banking, financial services, and regional enterprises.",
              image:
                "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=900&q=80",
            },
            {
              name: "Nadia Kartika",
              role: "Principal Data & RAG Architect",
              bio: "Specializes in hybrid retrieval architectures, enterprise knowledge governance, and automated evaluation pipelines in production.",
              image:
                "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=900&q=80",
            },
            {
              name: "Reza Mahendra",
              role: "Director of Intelligent Automation",
              bio: "Experienced in integrating multi-modal document automation, controlled AI agents, and large-scale ERP/CRM workflows.",
              image:
                "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=900&q=80",
            },
          ],
          ctaTitle: "Want to see how we can support your organization?",
          ctaDesc:
            "Share your organizational context, data readiness, or efficiency goals in a focused conversation with our partners.",
          ctaBtn: "Get in Touch →",
        };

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
        {/* Hero */}
        <section className="max-w-[1320px] mx-auto px-6 md:px-12 pb-20">
          <MaskedText delay={60}>
            <p
              className={`text-xs font-mono uppercase tracking-[0.2em] mb-4 ${
                isDark ? "text-[#C4B5FD]" : "text-[#1871e5]"
              }`}
            >
              {copy.kicker}
            </p>
          </MaskedText>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-semibold tracking-tight leading-[1.08] max-w-4xl">
            <MaskedText delay={160}>
              {copy.line1}{" "}
              <span className="font-serif italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-[#7C9CFF] via-[#C4B5FD] to-[#1871e5]">
                {copy.line2Italic}
              </span>
            </MaskedText>
          </h1>

          <Reveal delay={260}>
            <p
              className={`mt-6 text-base md:text-xl max-w-3xl leading-relaxed ${
                isDark ? "text-zinc-300" : "text-slate-700"
              }`}
            >
              {copy.lead}
            </p>
          </Reveal>

          {/* Editorial Photo + Story */}
          <Reveal delay={340}>
            <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div
                className={`lg:col-span-6 relative rounded-3xl overflow-hidden border aspect-[16/11] ${
                  isDark ? "border-zinc-800" : "border-slate-200"
                }`}
              >
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1400&q=80"
                  alt="Meridian AI Advisory & Engineering Team"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#09090b]/75 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-6 right-6 flex items-center justify-between text-xs font-mono text-white">
                  <span>MERIDIAN AI · JAKARTA · SINGAPORE</span>
                  <span className="px-3 py-1 rounded-full bg-zinc-950/80 border border-zinc-700">
                    120+ Partners
                  </span>
                </div>
              </div>

              <div className="lg:col-span-6 space-y-5">
                <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#1871e5]">
                  {copy.storyTitle}
                </p>
                <p
                  className={`text-sm md:text-base leading-relaxed ${
                    isDark ? "text-zinc-300" : "text-slate-700"
                  }`}
                >
                  {copy.storyP1}
                </p>
                <p
                  className={`text-sm md:text-base leading-relaxed ${
                    isDark ? "text-zinc-400" : "text-slate-600"
                  }`}
                >
                  {copy.storyP2}
                </p>
              </div>
            </div>
          </Reveal>
        </section>

        {/* Vision, Mission, Advantage */}
        <section
          className={`py-20 border-y ${
            isDark
              ? "border-zinc-900 bg-zinc-950/50"
              : "border-slate-200 bg-slate-100/70"
          }`}
        >
          <div className="max-w-[1320px] mx-auto px-6 md:px-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {copy.pillars.map((pillar, idx) => (
                <Reveal key={pillar.tag} delay={idx * 90}>
                  <div
                    className={`group p-8 rounded-3xl border h-full flex flex-col justify-between transition-all duration-300 hover:border-[#1871e5]/60 ${
                      isDark
                        ? "border-zinc-800/90 bg-[#09090b]"
                        : "border-slate-200 bg-white shadow-xs"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between text-xs font-mono mb-5">
                        <span
                          className={isDark ? "text-[#C4B5FD]" : "text-[#1871e5]"}
                        >
                          {pillar.tag}
                        </span>
                        <span className="text-zinc-500">{pillar.num}</span>
                      </div>
                      <h2 className="text-xl md:text-2xl font-semibold mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-[#7C9CFF] group-hover:via-[#C4B5FD] group-hover:to-[#1871e5] transition-all duration-300">
                        {pillar.title}
                      </h2>
                      <p
                        className={`text-sm leading-relaxed ${
                          isDark ? "text-zinc-400" : "text-slate-600"
                        }`}
                      >
                        {pillar.desc}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Operating Principles */}
        <section className="max-w-[1320px] mx-auto px-6 md:px-12 py-20">
          <div className="mb-12">
            <MaskedText>
              <p
                className={`text-xs font-mono uppercase tracking-[0.2em] mb-3 ${
                  isDark ? "text-[#C4B5FD]" : "text-[#1871e5]"
                }`}
              >
                {copy.principlesKicker}
              </p>
            </MaskedText>
            <h2 className="text-3xl md:text-5xl font-semibold tracking-tight">
              <MaskedText delay={120}>{copy.principlesTitle}</MaskedText>
            </h2>
          </div>

          <div
            className={`grid grid-cols-1 md:grid-cols-2 border-t border-l ${
              isDark ? "border-zinc-800/80" : "border-slate-200"
            }`}
          >
            {copy.principles.map((item, idx) => (
              <Reveal key={item.code} delay={idx * 80}>
                <div
                  className={`p-8 border-r border-b h-full transition-colors ${
                    isDark
                      ? "border-zinc-800/80 bg-zinc-950/40 hover:bg-zinc-900/40"
                      : "border-slate-200 bg-white/80 hover:bg-blue-50/40"
                  }`}
                >
                  <span
                    className={`text-xs font-mono ${
                      isDark ? "text-[#C4B5FD]" : "text-[#1871e5]"
                    }`}
                  >
                    {item.code}
                  </span>
                  <h3 className="text-xl font-semibold mt-2 mb-2.5">
                    {item.title}
                  </h3>
                  <p
                    className={`text-sm leading-relaxed ${
                      isDark ? "text-zinc-400" : "text-slate-600"
                    }`}
                  >
                    {item.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Leadership Team */}
        <section
          className={`py-20 border-t ${
            isDark
              ? "border-zinc-900 bg-zinc-950/40"
              : "border-slate-200 bg-slate-100/60"
          }`}
        >
          <div className="max-w-[1320px] mx-auto px-6 md:px-12">
            <div className="mb-12">
              <MaskedText>
                <p
                  className={`text-xs font-mono uppercase tracking-[0.2em] mb-3 ${
                    isDark ? "text-[#C4B5FD]" : "text-[#1871e5]"
                  }`}
                >
                  {copy.leadersKicker}
                </p>
              </MaskedText>
              <h2 className="text-3xl md:text-5xl font-semibold tracking-tight">
                <MaskedText delay={120}>{copy.leadersTitle}</MaskedText>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
              {copy.leaders.map((person, idx) => (
                <Reveal key={person.name} delay={idx * 90}>
                  <article
                    className={`group rounded-3xl border overflow-hidden h-full flex flex-col transition-all duration-300 hover:border-[#1871e5]/60 ${
                      isDark
                        ? "border-zinc-800/90 bg-[#09090b]"
                        : "border-slate-200 bg-white shadow-xs"
                    }`}
                  >
                    <div className="aspect-[4/3] overflow-hidden">
                      <img
                        src={person.image}
                        alt={person.name}
                        className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-7 flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="text-xl font-semibold">{person.name}</h3>
                        <p
                          className={`text-xs font-mono mt-1 mb-4 ${
                            isDark ? "text-[#C4B5FD]" : "text-[#1871e5]"
                          }`}
                        >
                          {person.role}
                        </p>
                        <p
                          className={`text-sm leading-relaxed ${
                            isDark ? "text-zinc-400" : "text-slate-600"
                          }`}
                        >
                          {person.bio}
                        </p>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>

            <Reveal>
              <div
                className={`p-8 md:p-10 rounded-3xl border flex flex-col md:flex-row items-start md:items-center justify-between gap-6 ${
                  isDark
                    ? "border-zinc-800 bg-[#09090b]"
                    : "border-slate-200 bg-white"
                }`}
              >
                <div>
                  <h3 className="text-xl md:text-2xl font-semibold">
                    {copy.ctaTitle}
                  </h3>
                  <p
                    className={`text-sm mt-1 ${
                      isDark ? "text-zinc-400" : "text-slate-600"
                    }`}
                  >
                    {copy.ctaDesc}
                  </p>
                </div>
                <Link
                  href="/#kontak"
                  className="px-6 py-3.5 rounded-full bg-gradient-to-r from-[#182B64] via-[#543772] to-[#1871e5] text-white text-xs uppercase tracking-[0.14em] font-semibold shrink-0"
                >
                  {copy.ctaBtn}
                </Link>
              </div>
            </Reveal>
          </div>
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