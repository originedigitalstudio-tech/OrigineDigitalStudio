"use client";

import { useEffect, useState } from "react";
import Lenis from "lenis";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Brain,
  Coffee,
  Compass,
  Heart,
  Menu,
  PenLine,
  Rocket,
  Sparkles,
  SquareMousePointer,
  X,
} from "lucide-react";

const navItems = [
  ["Servizi", "#servizi"],
  ["Progetti", "#progetti"],
  ["Chi sono", "#chi-sono"],
  ["Blog", "#blog"],
  ["Contatti", "#contatti"],
];

const footerServices = [
  ["Strategia", "#servizi"],
  ["Siti web", "#servizi"],
  ["Contenuti", "#servizi"],
  ["Landing page", "#progetti"],
];

const footerSocials = [
  ["TikTok", "https://www.tiktok.com/@dario.falbo", "TK"],
  ["Instagram", "https://www.instagram.com/_dario.falbo_/", "IG"],
  ["LinkedIn", "https://www.linkedin.com/in/dario-falbo-082351321/", "IN"],
];

const services = [
  ["Strategia", "Definiamo una direzione chiara per comunicare il tuo valore.", Sparkles],
  ["Siti web", "Progettiamo esperienze digitali eleganti, veloci e su misura.", SquareMousePointer],
  ["Contenuti", "Creiamo contenuti che raccontano chi sei e cio che fai nel migliore dei modi.", PenLine],
];

const conversationCards = [
  [
    "Ascolto",
    "Ascoltiamo la tua storia, i tuoi obiettivi e il tuo pubblico. Con empatia e attenzione.",
    Heart,
  ],
  [
    "Strategia",
    "Definiamo una direzione chiara e autentica per comunicare il tuo valore in modo efficace.",
    Compass,
  ],
  [
    "Realizzazione",
    "Diamo forma alla tua identita digitale con creativita, cura e precisione.",
    PenLine,
  ],
];

const pathSteps = [
  [
    "Step 01",
    "Ci conosciamo",
    "Partiamo da te, dal tuo lavoro e da cio che vuoi costruire.",
    Coffee,
  ],
  [
    "Step 02",
    "Definiamo il messaggio",
    "Troviamo insieme le parole giuste per raccontare il tuo valore e la tua unicita.",
    Brain,
  ],
  [
    "Step 03",
    "Costruiamo l'identita",
    "Progettiamo la tua identita visiva e il tuo ecosistema digitale.",
    PenLine,
  ],
  [
    "Step 04",
    "Lanciamo il progetto",
    "Mettiamo online la tua presenza digitale con cura e attenzione ai dettagli.",
    Rocket,
  ],
  [
    "Step 05",
    "Cresciamo insieme",
    "Analizziamo, ottimizziamo e facciamo evolvere il tuo progetto nel tempo.",
    BarChart3,
  ],
];

const contactEmail = "originedigitalstudio@gmail.com";

export default function OrigineLanding() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });

    let frameId;
    const raf = (time) => {
      lenis.raf(time);
      frameId = requestAnimationFrame(raf);
    };

    frameId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(frameId);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle("overflow-hidden", menuOpen);
    return () => document.body.classList.remove("overflow-hidden");
  }, [menuOpen]);

  useEffect(() => {
    const revealItems = Array.from(document.querySelectorAll("[data-reveal]"));
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = document.documentElement;

    if (reducedMotion) {
      revealItems.forEach((item) => item.classList.add("is-visible"));
      root.classList.add("page-loaded");
      return undefined;
    }

    root.classList.add("motion-ready");
    const loadFrame = requestAnimationFrame(() => root.classList.add("page-loaded"));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return;
          }

          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      {
        rootMargin: "0px 0px -12% 0px",
        threshold: 0.16,
      }
    );

    revealItems.forEach((item) => observer.observe(item));

    const handlePointerMove = (event) => {
      const x = event.clientX / window.innerWidth - 0.5;
      const y = event.clientY / window.innerHeight - 0.5;
      root.style.setProperty("--mx", x.toFixed(3));
      root.style.setProperty("--my", y.toFixed(3));
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("pointermove", handlePointerMove);
      cancelAnimationFrame(loadFrame);
      root.classList.remove("motion-ready");
      root.classList.remove("page-loaded");
      root.style.removeProperty("--mx");
      root.style.removeProperty("--my");
    };
  }, []);

  return (
    <main className="min-h-screen overflow-hidden bg-[var(--page)] text-[var(--ink)]">
      <Hero menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <Approach />
      <Projects />
      <About />
      <Blog />
      <Contact />
    </main>
  );
}

function Header({ menuOpen, setMenuOpen }) {
  return (
    <header className="absolute left-0 right-0 top-0 z-40 px-4 pt-3 sm:px-6 lg:px-10">
      <nav
        aria-label="Navigazione principale"
        className="site-nav relative mx-auto flex items-center justify-between px-4 py-3 text-[var(--indigo)] sm:px-6 lg:max-w-[1440px]"
      >
        <a
          href="#top"
          className="brand-logo-link"
          aria-label="Origine home"
        >
          <img
            className="brand-logo-img"
            src="/assets/origine-digital-studio-logo-wide.png"
            alt="Origine"
          />
        </a>

        <div className="hidden items-center gap-14 text-sm font-semibold uppercase tracking-[0.05em] lg:flex">
          {navItems.map(([label, href]) => (
            <a className="nav-link" href={href} key={label}>
              {label}
            </a>
          ))}
        </div>

        <a
          href="#contatti"
          className="header-cta-clean hidden items-center gap-4 py-1.5 pl-7 pr-1.5 text-sm font-semibold uppercase tracking-[0.11em] text-white lg:flex"
        >
          <span>// Lavoriamo insieme</span>
          <span className="grid h-10 w-10 place-items-center rounded-full bg-white/20">
            <ArrowUpRight size={21} strokeWidth={1.8} />
          </span>
        </a>

        <button
          className="mobile-menu-button z-50 grid place-items-center rounded-full bg-[var(--violet)] text-white lg:hidden"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((value) => !value)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
          <span className="sr-only">Apri menu</span>
        </button>
      </nav>

      <div
        id="mobile-menu"
        aria-hidden={!menuOpen}
        data-open={menuOpen}
        inert={menuOpen ? undefined : true}
        className="mobile-menu-panel mx-auto mt-3 grid w-[calc(100vw-2rem)] max-w-[calc(100vw-2rem)] gap-2 rounded-[1.2rem] border border-white/70 bg-white/90 p-3 text-[var(--indigo)] shadow-xl backdrop-blur-2xl lg:hidden"
      >
        {navItems.map(([label, href]) => (
          <a
            className="rounded-full px-4 py-3 text-sm font-semibold uppercase tracking-[0.08em]"
            href={href}
            key={label}
            onClick={() => setMenuOpen(false)}
          >
            {label}
          </a>
        ))}
        <a
          className="mt-2 inline-flex items-center justify-center gap-3 rounded-full bg-[var(--violet)] px-5 py-3 text-sm font-semibold uppercase tracking-[0.1em] text-white"
          href="#contatti"
          onClick={() => setMenuOpen(false)}
        >
          Lavoriamo insieme
          <ArrowUpRight size={18} />
        </a>
      </div>
    </header>
  );
}

function Hero({ menuOpen, setMenuOpen }) {
  return (
    <section
      id="top"
      className="hero-shell hero-video-mode relative min-h-[720px] overflow-hidden px-4 pb-8 pt-32 sm:px-6 lg:min-h-[790px] lg:px-10 lg:pt-32"
    >
      <video
        className="hero-video-bg pointer-events-none absolute inset-0 z-0 hidden h-full w-full object-cover lg:block"
        aria-hidden="true"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        poster="/assets/origine-hero-loop-poster.jpg"
      >
        <source src="/assets/origine-hero-loop.mp4" type="video/mp4" />
      </video>
      <video
        className="hero-mobile-video-bg pointer-events-none absolute inset-0 z-0 h-full w-full object-cover lg:hidden"
        aria-hidden="true"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        poster="/assets/origine-hero-loop-mobile-poster.jpg?v=mobile-safe-8"
      >
        <source src="/assets/origine-hero-loop-mobile.mp4?v=mobile-safe-8" type="video/mp4" />
      </video>
      <div className="hero-wow-field" aria-hidden="true" />
      <Header menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <div className="hero-orbit hero-orbit-one" aria-hidden="true" />
      <div className="hero-orbit hero-orbit-two" aria-hidden="true" />
      <div className="hero-orbit hero-orbit-three" aria-hidden="true" />
      <span className="hero-spark hero-spark-a" aria-hidden="true" />
      <span className="hero-spark hero-spark-b" aria-hidden="true" />
      <span className="hero-spark hero-spark-c" aria-hidden="true" />

      <div className="hero-content-grid relative z-10 mx-auto grid w-full max-w-[1440px] min-w-0 gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(400px,0.78fr)] lg:items-center">
        <div className="hero-copy-panel w-full min-w-0 pb-6 lg:pb-14" data-reveal>
          <h1 className="hero-title" aria-label="Dare forma al valore">
            <span data-text="DARE FORMA">DARE FORMA</span>
            <span data-text="AL VALORE">AL VALORE</span>
          </h1>
          <p className="hero-lede mt-5 max-w-full text-lg leading-[1.25] text-[var(--ink)] sm:max-w-[410px] sm:text-xl">
            Aiutiamo professionisti, creator e aziende a comunicare il proprio valore online.
            Con empatia, creativita e chiarezza.
          </p>

          <div
            className="hero-actions mt-8 flex flex-col items-start gap-4 sm:flex-row sm:flex-wrap sm:items-center lg:!hidden"
            style={{ width: "min(22rem, calc(100vw - 2rem))" }}
          >
            <a
              className="hero-primary-action inline-flex min-h-12 w-full max-w-full items-center justify-center gap-5 rounded-full bg-[linear-gradient(135deg,var(--violet),#4f27c7)] px-7 py-3 text-sm font-bold uppercase tracking-[0.03em] text-white shadow-[0_18px_34px_rgba(96,56,220,.24)] sm:w-auto"
              href="#contatti"
            >
              Parliamone
              <ArrowUpRight size={21} />
            </a>
            <span className="hidden h-10 w-px bg-[var(--line)] sm:block" />
            <a
              className="hero-secondary-action inline-flex w-full max-w-full items-center justify-center gap-4 text-xs font-bold uppercase tracking-[0.14em] text-[var(--indigo)] sm:w-auto sm:justify-start"
              href="#progetti"
            >
              <span className="grid h-10 w-10 place-items-center rounded-full border border-[var(--violet)]/40 bg-white/45 text-[var(--violet)]">
                <ArrowRight size={15} />
              </span>
              Scopri i progetti
            </a>
          </div>
        </div>

        <div
          className="founder-stage relative min-h-[520px] lg:min-h-[610px]"
          data-reveal
          style={{ "--reveal-delay": 2 }}
        >
          <div className="founder-backdrop" aria-hidden="true" />
          <img
            className="founder-hero-img absolute bottom-0 left-1/2 z-10 w-[min(92vw,620px)] -translate-x-1/2 object-contain lg:left-[30%] lg:w-[560px]"
            src="/assets/founder-hero-cutout.png"
            alt="Dario Falbo sorride e guarda verso la camera"
          />
          <div className="hero-hand-note absolute right-[-0.35rem] top-[32%] z-20 hidden max-w-[210px] text-[var(--indigo)] lg:block">
            <p>
              Non creiamo
              <br />
              solo contenuti,
              <br />
              Creiamo connessioni
            </p>
            <span aria-hidden="true" />
          </div>
          <div className="founder-credit absolute bottom-10 left-2 z-20 hidden pl-6 text-[var(--indigo)] lg:block">
            <p className="text-xs font-bold uppercase tracking-[0.18em]">Dario Falbo</p>
            <p className="text-sm font-semibold">Founder di Origine</p>
          </div>
        </div>
      </div>

      <div
        className="hero-video-actions pointer-events-auto absolute z-30 hidden flex-col items-start gap-4 sm:flex-row sm:items-center lg:flex"
        data-reveal
        style={{
          left: "clamp(20rem, 31vw, 36rem)",
          bottom: "clamp(4.2rem, 5vw, 5.2rem)",
          "--reveal-delay": 3,
        }}
      >
        <a
          className="inline-flex min-h-12 items-center justify-center gap-5 rounded-full border border-white/20 bg-[linear-gradient(135deg,var(--violet),#4f27c7)] px-7 py-3 text-sm font-bold uppercase tracking-[0.03em] text-white shadow-[0_18px_38px_rgba(12,6,52,.34)]"
          href="#contatti"
          style={{ color: "#fff" }}
        >
          Parliamone
          <ArrowUpRight size={21} />
        </a>
        <span className="hidden h-10 w-px bg-white/40 sm:block" />
        <a
          className="inline-flex items-center justify-center gap-4 text-xs font-bold uppercase tracking-[0.14em] text-white [text-shadow:0_2px_12px_rgba(7,4,36,.45)]"
          href="#progetti"
          style={{ color: "#fff" }}
        >
          <span className="grid h-10 w-10 place-items-center rounded-full border border-white/45 bg-white/10 text-white backdrop-blur-md" style={{ color: "#fff" }}>
            <ArrowRight size={15} />
          </span>
          Scopri i progetti
        </a>
      </div>
    </section>
  );
}

function Approach() {
  return (
    <section
      id="servizi"
      className="approach-section section-surface px-4 py-12 sm:px-6 lg:px-10 lg:py-14"
    >
      <div className="approach-grid mx-auto grid max-w-[1440px] gap-10 lg:items-center">
        <div className="approach-copy" data-reveal>
          <p className="approach-label mb-4 text-xs font-bold uppercase tracking-[0.42em] text-[var(--violet)]">
            Il nostro approccio
          </p>
          <h2 className="approach-title font-serif text-[clamp(3rem,6vw,5.9rem)] leading-[.92] text-[var(--indigo)]">
            Ascoltiamo
            <br />
            prima di creare.
            <br />
            Perche ogni storia
            <br />
            merita <span className="text-[var(--violet)]">la sua forma.</span>
          </h2>
          <div className="approach-intro mt-6 flex max-w-[500px] gap-4 text-[var(--indigo)]">
            <span className="mini-star mt-1 shrink-0" aria-hidden="true" />
            <p className="text-base leading-[1.35]">
              Partiamo da te, dal tuo valore e dai tuoi obiettivi. Costruiamo strategie e
              progetti digitali che parlano davvero alle persone e generano{" "}
              <strong className="text-[var(--violet)]">crescita sostenibile.</strong>
            </p>
          </div>
          <p className="signature mt-5 text-[3.2rem] leading-none text-[var(--indigo)]">Dario</p>
        </div>

        <div
          className="approach-portrait relative mx-auto hidden w-full justify-self-center lg:block"
          data-reveal
          style={{ "--reveal-delay": 1 }}
        >
          <img
            className="approach-seated-img relative z-10 mx-auto w-full object-contain"
            src="/assets/dario-generated-full-cutout-cropped.png"
            alt="Dario Falbo seduto in una sessione creativa"
          />
        </div>

        <div className="approach-services" data-reveal style={{ "--reveal-delay": 2 }}>
          <p className="mb-7 text-xs font-bold uppercase tracking-[0.42em] text-[var(--violet)]">
            Cosa facciamo
          </p>
          <div className="grid gap-0">
            {services.map(([title, text, Icon], index) => (
              <article
                className="approach-service-row grid grid-cols-[64px_1fr] gap-4 border-b border-[var(--line)] py-5 first:pt-0"
                key={title}
                data-reveal
                style={{ "--reveal-delay": index + 1, "--i": index }}
              >
                <div className="approach-service-icon grid h-14 w-14 place-items-center bg-[var(--violet-soft)] text-[var(--violet)]">
                  <Icon size={28} strokeWidth={1.65} />
                </div>
                <div>
                  <h3 className="font-body text-xl font-bold text-[var(--indigo)]">{title}</h3>
                  <p className="mt-1 text-sm leading-[1.25] text-[var(--muted)]">{text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <>
      <section
        id="progetti"
        className="journey-section journey-conversation-section px-4 py-16 sm:px-6 lg:px-10 lg:py-24"
      >
        <div className="journey-orbit journey-orbit-one" aria-hidden="true" />
        <div className="journey-orbit journey-orbit-two" aria-hidden="true" />
        <span className="journey-spark journey-spark-a" aria-hidden="true" />
        <span className="journey-spark journey-spark-b" aria-hidden="true" />

        <div className="journey-conversation-grid relative z-10 mx-auto grid max-w-[1440px] gap-12 lg:grid-cols-[0.72fr_1fr] lg:items-center">
          <div className="journey-copy max-w-[520px]" data-reveal>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.42em] text-[var(--violet)]">
              Il nostro approccio
            </p>
            <h2 className="font-serif text-[clamp(3rem,6vw,5.25rem)] leading-[.92] text-[var(--indigo)]">
              Ogni progetto
              <br />
              inizia con una
              <br />
              <span className="text-[var(--violet)]">conversazione.</span>
            </h2>
            <div className="mt-7 max-w-[330px] text-lg font-semibold leading-[1.22] text-[var(--indigo)]">
              <p>Non partiamo dai colori.</p>
              <p>Non partiamo dal sito.</p>
              <p>Non partiamo dagli algoritmi.</p>
            </div>
            <p className="mt-6 max-w-[360px] text-lg font-bold leading-[1.32] text-[var(--indigo)]">
              Partiamo dalle persone.
            </p>
            <p className="mt-6 max-w-[360px] text-base leading-[1.35] text-[var(--muted)]">
              Per capire chi sei, cosa fai e perche qualcuno dovrebbe fidarsi di te.
            </p>
            <div className="journey-hand-note mt-10 flex max-w-[360px] gap-4 text-[var(--indigo)]">
              <span className="mini-star mt-1 shrink-0" aria-hidden="true" />
              <p>
                Ascoltiamo davvero,
                <br />
                per creare connessioni vere.
              </p>
            </div>
          </div>

          <div className="journey-card-stack">
            {conversationCards.map(([title, text, Icon], index) => (
              <article
                className="journey-card"
                key={title}
                data-reveal
                style={{ "--reveal-delay": index + 1, "--i": index }}
              >
                <span className="journey-card-icon" aria-hidden="true">
                  <Icon size={34} strokeWidth={1.65} />
                </span>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="journey-section journey-path-section px-4 pb-20 pt-14 sm:px-6 lg:px-10 lg:pb-28 lg:pt-16">
        <div className="path-orbit" aria-hidden="true" />
        <span className="path-spark path-spark-a" aria-hidden="true" />
        <span className="path-spark path-spark-b" aria-hidden="true" />

        <div className="relative z-10 mx-auto max-w-[1440px]">
          <div className="mx-auto max-w-[680px] text-center" data-reveal>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.42em] text-[var(--violet)]">
              Il nostro percorso
            </p>
            <h2 className="font-serif text-[clamp(2.8rem,5vw,4.7rem)] leading-[.95] text-[var(--indigo)]">
              Come nasce una presenza
              <br />
              digitale <span className="text-[var(--violet)]">autentica</span>
            </h2>
          </div>

          <div className="path-steps mt-14 grid gap-7 lg:mt-20 lg:grid-cols-5">
            {pathSteps.map(([step, title, text, Icon], index) => (
              <article
                className="path-step"
                key={step}
                data-reveal
                style={{ "--reveal-delay": index + 1, "--i": index }}
              >
                <span className="path-step-icon" aria-hidden="true">
                  <Icon size={32} strokeWidth={1.65} />
                </span>
                <p className="path-step-kicker">{step}</p>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function About() {
  return (
    <section id="chi-sono" className="about-recognition relative overflow-hidden px-4 text-white sm:px-6 lg:px-10">
      <img
        className="about-symbol-watermark"
        src="/assets/origine-symbol-only.png"
        alt=""
        aria-hidden="true"
      />
      <span className="about-glow about-glow-one" aria-hidden="true" />
      <span className="about-glow about-glow-two" aria-hidden="true" />

      <div className="about-recognition-grid relative z-10 mx-auto max-w-[1440px]">
        <div className="about-recognition-copy" data-reveal>
          <h2 className="font-serif text-[clamp(3.5rem,6vw,6rem)] leading-[.9]">
            <span className="about-title-line">Non serve urlare.</span>
            <span className="about-title-line">Serve essere</span>
            <span className="about-title-line about-title-accent">riconoscibili.</span>
          </h2>
          <span className="about-scribble" aria-hidden="true" />

          <div className="about-recognition-text">
            <p>Internet è pieno di contenuti.</p>
            <p>Noi non aiutiamo le persone a fare più rumore.</p>
            <p>
              Le aiutiamo a <strong>lasciare un segno.</strong>
            </p>
          </div>

          <ul className="about-values" aria-label="Valori Origine">
            <li>Con chiarezza.</li>
            <li>Con autenticità.</li>
            <li>Con empatia.</li>
          </ul>
        </div>

        <div className="about-recognition-visual" data-reveal style={{ "--reveal-delay": 2 }}>
          <img
            src="/assets/dario-section-five-seated.png"
            alt="Dario Falbo seduto, sorridente, in una posa di ascolto"
          />
        </div>
      </div>
    </section>
  );
}

function Metric({ value, label }) {
  return (
    <div className="rounded-[1rem] border border-white/14 bg-white/8 p-5">
      <strong className="block font-display text-5xl leading-none">{value}</strong>
      <span className="mt-2 block text-sm font-semibold uppercase tracking-[0.12em] text-white/68">
        {label}
      </span>
    </div>
  );
}

function Blog() {
  return (
    <section id="blog" className="founder-note-section px-4 sm:px-6 lg:px-10">
      <div className="founder-note-inner mx-auto max-w-[1440px]">
        <div className="founder-note-copy" data-reveal>
          <p className="closing-kicker">Chi sono</p>
          <h2 className="founder-note-title">Ciao, sono Dario.</h2>

          <div className="founder-note-text">
            <p>Per anni ho visto professionisti straordinari passare inosservati online.</p>
            <p>
              Non perche mancasse talento. <br />
              Perche mancava una direzione.
            </p>
            <p>
              <strong>Origine</strong> nasce per questo.
            </p>
            <p>
              Per aiutare le persone a raccontare il <strong>proprio valore senza snaturarsi.</strong>
            </p>
          </div>

          <span className="founder-note-signature">Dario Falbo</span>
        </div>

        <div
          className="founder-note-portrait"
          aria-hidden="true"
          data-reveal
          style={{ "--reveal-delay": 2 }}
        >
          <img
            src="/assets/dario-section-six-pointing.png"
            alt=""
          />
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const handleContactSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const projectType = String(formData.get("projectType") || "").trim();
    const message = String(formData.get("message") || "").trim();

    const subject = encodeURIComponent(`Nuova richiesta Origine${name ? ` - ${name}` : ""}`);
    const body = encodeURIComponent(
      [
        "Ciao Origine,",
        "",
        "vorrei lavorare insieme.",
        "",
        `Nome: ${name || "-"}`,
        `Email: ${email || "-"}`,
        `Tipo di progetto: ${projectType || "-"}`,
        "",
        "Messaggio:",
        message || "-",
      ].join("\n")
    );

    window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
  };

  return (
    <>
      <section id="contatti" className="closing-contact-section px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
        <div className="closing-contact-panel mx-auto max-w-[1440px]">
          <div className="closing-contact-copy" data-reveal>
            <p className="closing-kicker">Contatti</p>
            <h2>Raccontami cosa vuoi costruire.</h2>
            <p>
              Compila il form o scrivi direttamente via email. Ti rispondo con una prima lettura
              chiara: messaggio, sito, contenuti e priorita digitali da mettere in ordine.
            </p>
          </div>

          <form className="contact-form" onSubmit={handleContactSubmit} data-reveal style={{ "--reveal-delay": 2 }}>
            <div className="contact-form-grid">
              <label>
                <span>Nome</span>
                <input name="name" type="text" autoComplete="name" placeholder="Il tuo nome" required />
              </label>
              <label>
                <span>Email</span>
                <input name="email" type="email" autoComplete="email" placeholder="nome@email.it" required />
              </label>
            </div>

            <label>
              <span>Di cosa hai bisogno?</span>
              <select name="projectType" defaultValue="Strategia e direzione">
                <option>Strategia e direzione</option>
                <option>Sito web o landing page</option>
                <option>Contenuti e social</option>
                <option>Identita digitale completa</option>
              </select>
            </label>

            <label>
              <span>Raccontami il progetto</span>
              <textarea
                name="message"
                placeholder="Che cosa vuoi comunicare meglio? Da dove partiamo?"
                rows={5}
                required
              />
            </label>

            <button type="submit">
              Invia richiesta
              <ArrowUpRight size={18} />
            </button>
            <p>Il form apre una email gia pronta, cosi puoi rileggerla prima di inviarla.</p>
          </form>
        </div>
      </section>

      <footer className="site-footer px-4 py-12 sm:px-6 lg:px-10">
        <div className="site-footer-inner mx-auto max-w-[1440px]" data-reveal>
          <div className="site-footer-brand">
            <a className="footer-logo-lockup" href="#top" aria-label="Torna all'inizio">
              <img
                src="/assets/origine-symbol-only.png"
                alt=""
                aria-hidden="true"
              />
              <span>
                <strong>Origine</strong>
                <small>Digital Studio</small>
              </span>
            </a>
            <p>
              Comunicazione, siti e contenuti per dare una forma chiara al valore che hai gia.
            </p>
          </div>

          <nav className="site-footer-column" aria-label="Servizi">
            <h3>Servizi</h3>
            {footerServices.map(([label, href]) => (
              <a href={href} key={label}>
                {label}
              </a>
            ))}
          </nav>

          <div className="site-footer-column">
            <h3>Dario Falbo</h3>
            <div className="site-footer-socials">
              {footerSocials.map(([label, href, shortLabel]) => (
                <a
                  aria-label={`${label} di Dario Falbo`}
                  href={href}
                  key={label}
                  rel="noreferrer"
                  target="_blank"
                >
                  <em aria-hidden="true">{shortLabel}</em>
                  <span>{label}</span>
                </a>
              ))}
            </div>
          </div>

          <div className="site-footer-column">
            <h3>Contatti</h3>
            <a href={`mailto:${contactEmail}`}>
              {contactEmail}
            </a>
          </div>
        </div>

        <div className="site-footer-legal mx-auto max-w-[1440px]">
          <span>(c) 2026 Origine Digital Studio</span>
          <div>
            <a
              className="iubenda-black iubenda-noiframe iubenda-embed"
              href="https://www.iubenda.com/privacy-policy/94501495"
              title="Privacy Policy "
            >
              Privacy Policy
            </a>
            <a
              className="iubenda-black iubenda-noiframe iubenda-embed"
              href="https://www.iubenda.com/privacy-policy/94501495/cookie-policy"
              title="Cookie Policy "
            >
              Cookie Policy
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
