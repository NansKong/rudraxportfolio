"use client";

import Image from "next/image";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  X,
} from "lucide-react";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import type {
  CertificateItem,
  EducationItem,
  ExperienceItem,
  Project,
} from "@/data/portfolioData";
import CopyEmail from "./CopyEmail";

interface PosterPortfolioProps {
  profile: {
    name: string;
    title: string;
    statusBadge: string;
    location: string;
    email: string;
    resumeUrl: string;
    socials: {
      github: string;
      linkedin: string;
      huggingface: string;
      medium: string;
    };
  };
  stats: Array<{ label: string; value: string }>;
  achievements: Array<{
    title: string;
    subtitle: string;
    description: string;
    groups: Array<{
      label: string;
      links: Array<{ label: string; url: string }>;
    }>;
  }>;
  projects: Project[];
  experience: ExperienceItem[];
  education: EducationItem[];
  certificates: CertificateItem[];
}

type ScriptKey = "mni" | "bn" | "latn";
type FilterKey = "all" | "research" | "production" | "creative-agentic";
type CredTab = "edu" | "certs";

const URL_EVENT = "rex-poster-url";

const SHORT_LABELS: Record<string, string> = {
  thcine: "Client work · Color grading, video editing & retouching",
  "spectra-eo": "Flood mapping with radar and optical imagery",
  manipurigpt: "A 135M-parameter language model for Manipuri",
  geoatlas: "Mapping news events to financial markets",
  haft: "Testing Hindi fact-checking models under attack",
  bharatai: "Academic opportunities for students",
  saarthi: "Adaptive tutoring from lecture notes and audio",
  phera: "Automated drug safety reporting",
  "research-desk": "An AI agent for financial research",
  khromaderm: "Client work · Clinic operations and patient management",
  photobooth: "A shared camera and photo editor for friends",
};

const SCREENSHOTS: Record<string, { src: string; alt: string }> = {
  geoatlas: {
    src: "/geoatlas-live.jpg",
    alt: "GeoAtlas web interface displaying the Global Signal Desk dashboard",
  },
  photobooth: {
    src: "/retrobooth-v2.jpg",
    alt: "Retrobooth 35mm online virtual photobooth landing page with 3D camera",
  },
  "research-desk": {
    src: "/researchdesk-pi.jpg",
    alt: "Research Desk minimalist AI financial analyst interface",
  },
};

const PROJECT_ORDER = [
  "manipurigpt",
  "thcine",
  "geoatlas",
  "photobooth",
  "research-desk",
  "spectra-eo",
  "haft",
  "saarthi",
  "bharatai",
  "khromaderm",
  "nextalloc",
  "phera",
  "corpus",
  "nepali",
  "travel",
  "coach",
  "cli",
];

const TOOLS = [
  { name: "Python", src: "/tools/python.svg" },
  { name: "PyTorch", src: "/tools/pytorch.svg" },
  { name: "React", src: "/tools/react.svg" },
  { name: "Next.js", src: "/tools/nextjs.svg" },
  { name: "TypeScript", src: "/tools/typescript.svg" },
  { name: "PostgreSQL", src: "/tools/postgresql.svg" },
  { name: "Docker", src: "/tools/docker.svg" },
  { name: "GitHub", src: "/tools/github.svg" },
  { name: "Codex", src: "/tools/codex.svg" },
];

const SCRIPTS: Record<
  ScriptKey,
  { label: string; sample: string; translit: string; gloss: string }
> = {
  mni: {
    label: "Meitei",
    sample: "ꯈꯨꯔꯨꯝꯖꯔꯤ",
    translit: "Khurumjari",
    gloss: "Meitei Mayek script (illustrative)",
  },
  bn: {
    label: "Bengali",
    sample: "খুরুমজরি",
    translit: "Khurumjari",
    gloss: "Bengali script (illustrative)",
  },
  latn: {
    label: "Latin",
    sample: "Khurumjari",
    translit: "Hello / Greetings",
    gloss: "Romanized transliteration (illustrative)",
  },
};

const COLLECTOR_PRINTS = [
  {
    src: "/art/mustang-1969.jpg",
    title: "1969 MUSTANG PRINT",
    no: "PLATE 06",
    alt: "1969 Mustang monochrome editorial magazine poster",
  },
  {
    src: "/art/cowboy-chevron.jpg",
    title: "RED CHEVRON WOODCUT",
    no: "PLATE 07",
    alt: "Vintage red chevron woodcut western poster print",
  },
  {
    src: "/art/porsche-livery.jpg",
    title: "911 TURBO LIVERY",
    no: "PLATE 08",
    alt: "Vintage Porsche 911 Turbo red-over-cream racing poster",
  },
];

function subscribeUrl(cb: () => void) {
  window.addEventListener("popstate", cb);
  window.addEventListener(URL_EVENT, cb);
  return () => {
    window.removeEventListener("popstate", cb);
    window.removeEventListener(URL_EVENT, cb);
  };
}

function getSearchSnapshot() {
  return window.location.search;
}

function getServerSearchSnapshot() {
  return "";
}

function updateQueryParam(key: string, value: string | null) {
  const url = new URL(window.location.href);
  if (!value) url.searchParams.delete(key);
  else url.searchParams.set(key, value);
  window.history.replaceState(null, "", url.pathname + url.search + url.hash);
  window.dispatchEvent(new Event(URL_EVENT));
}

function categoryBucket(category: Project["category"]): Exclude<FilterKey, "all"> {
  if (category === "research") return "research";
  if (category === "creative" || category === "agentic") return "creative-agentic";
  return "production";
}

export default function PosterPortfolio({
  profile,
  stats,
  achievements,
  projects,
  experience,
  education,
  certificates,
}: PosterPortfolioProps) {
  const search = useSyncExternalStore(
    subscribeUrl,
    getSearchSnapshot,
    getServerSearchSnapshot
  );

  const orderedProjects = useMemo(() => {
    const map = new Map(projects.map((p) => [p.id, p]));
    return PROJECT_ORDER.map((id) => map.get(id)).filter((p): p is Project =>
      Boolean(p)
    );
  }, [projects]);

  const byId = useCallback(
    (id: string) => orderedProjects.find((p) => p.id === id)!,
    [orderedProjects]
  );

  const params = useMemo(() => new URLSearchParams(search), [search]);
  const rawFilter = params.get("filter");
  const filter: FilterKey =
    rawFilter === "research" ||
    rawFilter === "production" ||
    rawFilter === "creative-agentic"
      ? rawFilter
      : "all";

  const activeProjectId = params.get("project");
  const activeProjectIndex = useMemo(
    () =>
      activeProjectId
        ? orderedProjects.findIndex((p) => p.id === activeProjectId)
        : -1,
    [activeProjectId, orderedProjects]
  );

  const [cachedProject, setCachedProject] = useState<Project | null>(null);
  const [script, setScript] = useState<ScriptKey>("mni");
  const [credTab, setCredTab] = useState<CredTab>("edu");
  const [showMeiteiName, setShowMeiteiName] = useState(false);
  const [catalogExpanded, setCatalogExpanded] = useState(false);
  const [lightbox, setLightbox] = useState<(typeof COLLECTOR_PRINTS)[number] | null>(
    null
  );
  const [deckIndex, setDeckIndex] = useState(0);
  const [deckDragX, setDeckDragX] = useState(0);
  const [isDraggingDeck, setIsDraggingDeck] = useState(false);
  const deckStartX = useRef(0);
  const deckMoved = useRef(false);

  const stepDeck = useCallback((delta: 1 | -1) => {
    setDeckIndex(
      (prev) => (prev + delta + COLLECTOR_PRINTS.length) % COLLECTOR_PRINTS.length
    );
  }, []);

  function onDeckPointerDown(e: React.PointerEvent<HTMLDivElement>) {
    deckStartX.current = e.clientX;
    deckMoved.current = false;
    setIsDraggingDeck(true);
    setDeckDragX(0);
  }

  function onDeckPointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (!isDraggingDeck) return;
    const dx = e.clientX - deckStartX.current;
    if (Math.abs(dx) > 6) deckMoved.current = true;
    setDeckDragX(dx);
  }

  function onDeckPointerUp() {
    if (!isDraggingDeck) return;
    const threshold = 48;
    if (deckDragX <= -threshold) stepDeck(1);
    else if (deckDragX >= threshold) stepDeck(-1);
    setIsDraggingDeck(false);
    setDeckDragX(0);
  }

  const modalOpen = activeProjectIndex !== -1;
  const activeProject = modalOpen ? orderedProjects[activeProjectIndex] : null;
  const displayProject = activeProject ?? cachedProject;
  const displayIndex = displayProject
    ? orderedProjects.findIndex((p) => p.id === displayProject.id)
    : -1;

  const modalScrollRef = useRef<HTMLDivElement>(null);
  const modalCloseRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  const openProject = useCallback((project: Project) => {
    triggerRef.current = document.activeElement as HTMLElement | null;
    setCachedProject(project);
    if (modalScrollRef.current) modalScrollRef.current.scrollTop = 0;
    updateQueryParam("project", project.id);
  }, []);

  const closeModal = useCallback(() => {
    updateQueryParam("project", null);
    window.setTimeout(() => triggerRef.current?.focus({ preventScroll: true }), 0);
  }, []);

  const stepProject = useCallback(
    (delta: 1 | -1) => {
      if (activeProjectIndex === -1) return;
      const nextIdx =
        (activeProjectIndex + delta + orderedProjects.length) %
        orderedProjects.length;
      setCachedProject(orderedProjects[nextIdx]);
      if (modalScrollRef.current) modalScrollRef.current.scrollTop = 0;
      updateQueryParam("project", orderedProjects[nextIdx].id);
    },
    [activeProjectIndex, orderedProjects]
  );

  useEffect(() => {
    const locked = modalOpen || Boolean(lightbox);
    document.documentElement.classList.toggle("scroll-locked", locked);
    return () => document.documentElement.classList.remove("scroll-locked");
  }, [modalOpen, lightbox]);

  useEffect(() => {
    if (!modalOpen && !lightbox) return;
    if (modalOpen) modalCloseRef.current?.focus({ preventScroll: true });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        if (lightbox) setLightbox(null);
        else closeModal();
      } else if (modalOpen && event.key === "ArrowLeft") {
        event.preventDefault();
        stepProject(-1);
      } else if (modalOpen && event.key === "ArrowRight") {
        event.preventDefault();
        stepProject(1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [modalOpen, lightbox, closeModal, stepProject]);

  const filteredProjects = useMemo(() => {
    if (filter === "all") return orderedProjects;
    return orderedProjects.filter((p) => categoryBucket(p.category) === filter);
  }, [filter, orderedProjects]);

  const counts = useMemo(
    () => ({
      all: orderedProjects.length,
      research: orderedProjects.filter((p) => categoryBucket(p.category) === "research").length,
      production: orderedProjects.filter((p) => categoryBucket(p.category) === "production").length,
      "creative-agentic": orderedProjects.filter(
        (p) => categoryBucket(p.category) === "creative-agentic"
      ).length,
    }),
    [orderedProjects]
  );

  const geoatlas = byId("geoatlas");
  const photobooth = byId("photobooth");
  const researchDesk = byId("research-desk");
  const manipurigpt = byId("manipurigpt");
  const thcine = byId("thcine");
  const activeScript = SCRIPTS[script];

  return (
    <div id="top">
      <a className="skip-link" href="#work">
        Skip to work
      </a>

      {/* TOP PRINT STRIP NAV */}
      <header className="poster-nav">
        <div className="wrap poster-nav-inner">
          <a href="#top" className="nav-brand" translate="no">
            <span className="nav-stamp-dot" aria-hidden="true" />
            RUDRAX
          </a>

          <nav className="nav-links" aria-label="Main">
            <a href="#work" className="nav-link">
              <span className="nav-link-num">01</span> Work
            </a>
            <a href="#catalog" className="nav-link">
              <span className="nav-link-num">02</span> Catalog
            </a>
            <a href="#gallery" className="nav-link">
              <span className="nav-link-num">03</span> Prints
            </a>
            <a href="#profile" className="nav-link">
              <span className="nav-link-num">04</span> Profile
            </a>
            <a href="#contact" className="nav-cta">
              Contact <ArrowUpRight aria-hidden="true" />
            </a>
          </nav>
        </div>
      </header>

      <main>
        {/* =====================================================
            COVER POSTER HERO (SLANTED CRIMSON + SUSPENDED 911)
            ===================================================== */}
        <section className="cover-hero">
          <Image
            src="/art/sangai-hero.jpg"
            alt=""
            aria-hidden="true"
            width={1254}
            height={1254}
            priority
            className="cover-sangai"
          />
          <div className="cover-slant" aria-hidden="true" />
          <div className="wrap cover-grid">
            <div className="cover-copy">
              <div className="cover-eyebrow-row">
                <span className="cover-eyebrow">
                  Edition 2026 · Punjab &amp; Manipur, India
                </span>
                <button
                  type="button"
                  className="script-flip-btn"
                  aria-label={
                    showMeiteiName
                      ? "Switch name display to English"
                      : "Switch name display to Meitei Mayek"
                  }
                  onClick={() => setShowMeiteiName((v) => !v)}
                >
                  <span lang="mni">ꯃꯩꯇꯩ</span>
                  <span>/</span>
                  <span>EN</span>
                </button>
              </div>
              <h1 className="cover-wordmark" translate="no">
                <span
                  className="wordmark-swap"
                  role="button"
                  tabIndex={0}
                  aria-label="Rudrax — toggle Meitei Mayek and English script"
                  onClick={() => setShowMeiteiName((v) => !v)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setShowMeiteiName((v) => !v);
                    }
                  }}
                >
                  <span
                    className="wordmark-face"
                    data-active={!showMeiteiName}
                  >
                    RUDRAX
                  </span>
                  <span
                    className="wordmark-face wordmark-face-mni"
                    lang="mni"
                    data-active={showMeiteiName}
                  >
                    ꯔꯨꯗ꯭ꯔꯥꯛꯁ
                  </span>
                </span>
                <span
                  className="wordmark-swap cover-wordmark-accent"
                  role="button"
                  tabIndex={0}
                  aria-label="Kongbrailatpam — toggle Meitei Mayek and English script"
                  onClick={() => setShowMeiteiName((v) => !v)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setShowMeiteiName((v) => !v);
                    }
                  }}
                >
                  <span
                    className="wordmark-face"
                    data-active={!showMeiteiName}
                  >
                    KONGBRAILATPAM
                  </span>
                  <span
                    className="wordmark-face wordmark-face-accent-mni"
                    lang="mni"
                    data-active={showMeiteiName}
                  >
                    ꯀꯣꯡꯕ꯭ꯔꯥꯏꯂꯥꯠꯄꯝ
                  </span>
                </span>
              </h1>
              <p className="cover-lead">
                AI/ML engineer, full-stack builder, and UI/UX designer. Building
                language models for Manipuri, live geospatial systems, and expressive
                interfaces.
              </p>

              <div className="cover-actions">
                <a className="stamp-btn" href="#work">
                  <span>View Work</span>
                  <ArrowDown aria-hidden="true" />
                </a>
                <a
                  className="stamp-btn-alt"
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>Résumé</span>
                  <ArrowUpRight aria-hidden="true" />
                </a>
              </div>

              <dl className="cover-specs">
                {stats.slice(0, 4).map((stat) => (
                  <div key={stat.label} className="cover-spec">
                    <dt>{stat.label}</dt>
                    <dd>{stat.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="cover-art-stage">
              <figure className="marionette-frame">
                <Image
                  src="/art/porsche-red.jpg"
                  alt="White Porsche 911 Turbo suspended on vertical strings over crimson ground"
                  width={736}
                  height={1308}
                  priority
                  className="marionette-img"
                />
                <span className="cover-vertical-seal" lang="mni" aria-hidden="true">
                  ꯃꯅꯤꯄꯨꯔ
                </span>
                <figcaption className="art-plate-tag">No. 01 · Suspended Form</figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* MARQUEE TICKER */}
        <div className="poster-ribbon" aria-hidden="true">
          <div className="ribbon-track">
            {Array.from({ length: 2 }).map((_, loopIdx) => (
              <div key={loopIdx} style={{ display: "flex", gap: 32 }}>
                <span lang="mni">ꯈꯨꯔꯨꯝꯖꯔꯤ · MANIPUR</span>
                <span className="ribbon-star">✦</span>
                <span>MANIPURIGPT 135M</span>
                <span className="ribbon-star">✦</span>
                <span>TH.CINE LIVE</span>
                <span className="ribbon-star">✦</span>
                <span>GEOATLAS LIVE</span>
                <span className="ribbon-star">✦</span>
                <span>SPECTRA-EO 23.38M PX</span>
                <span className="ribbon-star">✦</span>
                <span>HAFT · ACL ROLLING REVIEW</span>
                <span className="ribbon-star">✦</span>
                <span>PHOTOBOOTH RETRO</span>
                <span className="ribbon-star">✦</span>
                <span>RESEARCH DESK</span>
                <span className="ribbon-star">✦</span>
              </div>
            ))}
          </div>
        </div>

        {/* =====================================================
            PRINT 01: MANIPURIGPT × SAKURA POSTER SPREAD
            ===================================================== */}
        <section id="work" className="poster-section">
          <div className="wrap">
            <div className="print-header">
              <div>
                <div className="print-no">Print 01 / Foundation Model</div>
                <h2 className="print-title">Featured Work</h2>
              </div>
              <p className="print-sub">
                Selected engineering releases framed as collector prints. Click any
                plate to inspect the full architecture.
              </p>
            </div>

            <article className="sakura-spread">
              <figure className="sakura-art">
                <Image
                  src="/art/porsche-sakura.jpg"
                  alt="Japanese woodblock sakura cherry blossom Porsche poster"
                  width={736}
                  height={1008}
                />
                <figcaption className="art-plate-tag">No. 02 · Sakura Print</figcaption>
              </figure>

              <div className="sakura-body">
                <div>
                  <span className="print-no">135M Parameters · Hugging Face Release</span>
                  <h3 className="sakura-title" translate="no">
                    ManipuriGPT
                  </h3>
                  <p style={{ marginTop: 10, color: "var(--ink-muted)", maxWidth: "52ch" }}>
                    {manipurigpt.description}
                  </p>
                </div>

                <div className="script-poster-box">
                  <span
                    className="script-poster-glyph"
                    data-script={script}
                    lang={script === "latn" ? "en" : script}
                    translate="no"
                  >
                    {activeScript.sample}
                  </span>
                  <span className="mono" style={{ fontSize: "0.85rem", fontWeight: 500 }}>
                    {activeScript.translit}
                  </span>
                  <span className="mono" style={{ fontSize: "0.72rem", color: "var(--ink-subtle)" }}>
                    {activeScript.gloss}
                  </span>
                </div>

                <div role="tablist" aria-label="ManipuriGPT scripts" className="script-tabs">
                  {(["mni", "bn", "latn"] as ScriptKey[]).map((key) => (
                    <button
                      key={key}
                      type="button"
                      role="tab"
                      aria-selected={script === key}
                      className="stamp-tab"
                      onClick={() => setScript(key)}
                    >
                      {SCRIPTS[key].label}
                    </button>
                  ))}
                </div>

                <div className="cover-actions" style={{ marginTop: 0 }}>
                  <button
                    type="button"
                    className="stamp-btn"
                    onClick={() => openProject(manipurigpt)}
                  >
                    <span>Case Study</span>
                    <ArrowUpRight aria-hidden="true" />
                  </button>
                  {manipurigpt.demo && (
                    <a
                      className="stamp-btn-alt"
                      href={manipurigpt.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span>Hugging Face</span>
                      <ArrowUpRight aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          </div>
        </section>

        {/* =====================================================
            PRINT 02: TH.CINE × NISSAN DRAGON INK POSTER
            ===================================================== */}
        <section id="latest" className="poster-section section-white">
          <div className="wrap">
            <div className="print-header">
              <div>
                <div className="print-no">Print 02 / Client Work</div>
                <h2 className="print-title">TH.CINE</h2>
              </div>
              <p className="print-sub">
                Color grading, video editing, and studio-grade photo retouching —
                presented in a restrained dark cinematic visual portfolio.
              </p>
            </div>

            <article className="thcine-spread">
              <figure className="thcine-dragon-frame">
                <Image
                  src="/art/nissan-dragon.jpg"
                  alt="Black Nissan Silvia and dragon woodblock ink poster on cream paper"
                  width={1125}
                  height={2000}
                />
                <figcaption className="art-plate-tag">No. 03 · Ink Study</figcaption>
              </figure>

              <div className="thcine-body">
                <div className="thcine-preview-plaque">
                  <div className="thcine-plaque-top">
                    <span>@TH.CINE</span>
                    <span className="thcine-live-pill">LIVE</span>
                  </div>
                  <div className="thcine-plaque-title" translate="no">
                    TH.CINE
                  </div>
                  <div className="thcine-plaque-sub">
                    Color Grading · Video Editing · Studio Retouching
                  </div>
                  <div className="thcine-plaque-meta">
                    <span>THEME #0F1716</span>
                    <span>INSTRUMENT SANS · IBM PLEX MONO</span>
                  </div>
                </div>

                <p style={{ color: "var(--ink-muted)", maxWidth: "56ch" }}>
                  {thcine.description}
                </p>

                <ul className="tag-row">
                  {thcine.tech.map((t) => (
                    <li key={t} className="tag-chip" translate="no">
                      {t}
                    </li>
                  ))}
                </ul>

                <div className="cover-actions" style={{ marginTop: 0 }}>
                  <a
                    className="stamp-btn"
                    href={thcine.livePreview}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>Visit TH.CINE</span>
                    <ArrowUpRight aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    className="stamp-btn-alt"
                    onClick={() => openProject(thcine)}
                  >
                    <span>Case Study</span>
                    <ArrowUpRight aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          </div>
        </section>

        {/* =====================================================
            PRINT 02: GEOATLAS × AUDI STUDIO-GREY SPREAD
            ===================================================== */}
        <section className="poster-section section-grey">
          <div className="wrap">
            <div className="print-header">
              <div>
                <div className="print-no">Print 03 / Live Systems</div>
                <h2 className="print-title">GeoAtlas Engine</h2>
              </div>
              <p className="print-sub">
                Real-time geopolitical intelligence mapping global news to financial
                markets on Oracle Cloud &amp; Next.js.
              </p>
            </div>

            <div className="audi-spread">
              <button
                type="button"
                className="project-poster-card"
                onClick={() => openProject(geoatlas)}
              >
                <div className="shot-frame">
                  <Image
                    src={SCREENSHOTS.geoatlas.src}
                    alt={SCREENSHOTS.geoatlas.alt}
                    width={1280}
                    height={826}
                    className="shot-img"
                  />
                </div>
                <div className="poster-card-body">
                  <div>
                    <span className="print-no">Production · Live on Vercel</span>
                    <h3 className="poster-card-title" translate="no">
                      GeoAtlas
                    </h3>
                    <p style={{ marginTop: 6, color: "var(--ink-muted)" }}>
                      {geoatlas.description}
                    </p>
                  </div>
                  <div className="inline-links">
                    <span className="inline-print-link">
                      INSPECT CASE STUDY <ArrowUpRight aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </button>

              <figure className="audi-hanging-frame">
                <Image
                  src="/art/audi-grey.jpg"
                  alt="White Audi Sport Quattro with graffiti suspended on vertical strings over grey ground"
                  width={736}
                  height={1308}
                />
                <figcaption className="art-plate-tag">No. 04 · Quattro Study</figcaption>
                <div className="audi-mobile-meta" aria-hidden="true">
                  <span className="print-no">No. 04 · Quattro Study</span>
                  <strong>Studio Grey Edition</strong>
                  <p>Suspended silhouette balancing the live GeoAtlas market engine above.</p>
                </div>
              </figure>
            </div>
          </div>
        </section>

        {/* =====================================================
            PRINT 03: WHITE STUDIO VOID (R34 GT-R + PHOTOBOOTH + DESK)
            ===================================================== */}
        <section className="poster-section section-white">
          <div className="wrap">
            <div className="print-header">
              <div>
                <div className="print-no">Print 04 / Creative &amp; Agentic</div>
                <h2 className="print-title">Interactive Builds</h2>
              </div>
              <p className="print-sub">
                From WebRTC camera rooms to autonomous LangGraph equity research
                agents.
              </p>
            </div>

            <div className="gtr-layout">
              <figure className="gtr-frame">
                <Image
                  src="/art/gtr-sun.jpg"
                  alt="Matte black Nissan R34 GT-R side profile beneath a rising red sun on warm cream paper"
                  width={736}
                  height={1308}
                />
                <figcaption className="art-plate-tag">No. 05 · Rising Sun Study</figcaption>
              </figure>

              <div className="duo-stack">
                {[photobooth, researchDesk].map((proj) => (
                  <button
                    key={proj.id}
                    type="button"
                    className="project-poster-card"
                    onClick={() => openProject(proj)}
                  >
                    <div className="shot-frame">
                      <Image
                        src={SCREENSHOTS[proj.id].src}
                        alt={SCREENSHOTS[proj.id].alt}
                        width={1280}
                        height={826}
                        className="shot-img"
                      />
                    </div>
                    <div className="poster-card-body">
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 12 }}>
                        <h3 className="poster-card-title" translate="no">
                          {proj.title.split(" — ")[0]}
                        </h3>
                        <span className="print-no">{proj.badge}</span>
                      </div>
                      <p style={{ color: "var(--ink-muted)" }}>
                        {SHORT_LABELS[proj.id] ?? proj.tagline}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
              <div className="filmstrip-hint mono" aria-hidden="true">
                01–02 · Swipe sideways for next build →
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================
            PRINT 04: COMPLETE 16-PROJECT CATALOG
            ===================================================== */}
        <section id="catalog" className="poster-section">
          <div className="wrap">
            <div className="print-header">
              <div>
                <div className="print-no">Print 05 / Complete Index</div>
                <h2 className="print-title">Project Catalog</h2>
              </div>

              <div className="script-tabs" role="group" aria-label="Filter catalog">
                {(
                  [
                    { key: "all", label: `All (${counts.all})` },
                    { key: "research", label: `Research (${counts.research})` },
                    { key: "production", label: `Production (${counts.production})` },
                    {
                      key: "creative-agentic",
                      label: `Creative (${counts["creative-agentic"]})`,
                    },
                  ] as Array<{ key: FilterKey; label: string }>
                ).map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    className="stamp-tab"
                    aria-pressed={filter === item.key}
                    onClick={() =>
                      updateQueryParam("filter", item.key === "all" ? null : item.key)
                    }
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div
              className="catalog-list"
              data-expanded={catalogExpanded ? "true" : "false"}
            >
              {filteredProjects.map((project, idx) => {
                const name = project.title.split(" — ")[0];
                return (
                  <button
                    key={project.id}
                    type="button"
                    className="catalog-row"
                    data-overflow={idx >= 5 ? "true" : "false"}
                    onClick={() => openProject(project)}
                  >
                    <span className="catalog-num mono">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="catalog-name" translate="no">
                      {name}
                    </span>
                    <span className="catalog-desc">
                      {SHORT_LABELS[project.id] ?? project.tagline}
                    </span>
                    <div className="catalog-badges">
                      {(project.id === "thcine" || project.id === "khromaderm") && (
                        <span className="client-stamp">Client</span>
                      )}
                      {project.livePreview && (
                        <span className="live-stamp">Live</span>
                      )}
                    </div>
                    <ArrowUpRight aria-hidden="true" />
                  </button>
                );
              })}
            </div>

            {filteredProjects.length > 5 && (
              <button
                type="button"
                className="catalog-toggle"
                aria-expanded={catalogExpanded}
                onClick={() => setCatalogExpanded((prev) => !prev)}
              >
                <span>
                  {catalogExpanded
                    ? "Collapse catalog"
                    : `Show all ${filteredProjects.length} projects`}
                </span>
                {catalogExpanded ? (
                  <ArrowUp aria-hidden="true" />
                ) : (
                  <ArrowDown aria-hidden="true" />
                )}
              </button>
            )}
          </div>
        </section>

        {/* =====================================================
            VISUAL REFERENCE GALLERY (MUSTANG, CHEVRON, 911 LIVERY)
            ===================================================== */}
        <section id="gallery" className="poster-section section-alt">
          <div className="wrap">
            <div className="print-header">
              <div>
                <div className="print-no">Collector Wall / Visual Direction</div>
                <h2 className="print-title">Art Edition Prints</h2>
              </div>
              <p className="print-sub">
                The graphic prints, silhouettes, and color blocks inspiring this
                portfolio. Click any print to inspect full size.
              </p>
            </div>

            <div
              className="gallery-triptych"
              onPointerDown={onDeckPointerDown}
              onPointerMove={onDeckPointerMove}
              onPointerUp={onDeckPointerUp}
              onPointerCancel={onDeckPointerUp}
              onPointerLeave={onDeckPointerUp}
            >
              {COLLECTOR_PRINTS.map((print, idx) => {
                const pos =
                  (idx - deckIndex + COLLECTOR_PRINTS.length) %
                  COLLECTOR_PRINTS.length;
                const isFront = pos === 0;
                return (
                  <button
                    key={print.src}
                    type="button"
                    className="art-print-card"
                    data-pos={pos}
                    data-dragging={isFront && isDraggingDeck}
                    style={
                      isFront && isDraggingDeck
                        ? ({
                            "--drag-x": `${deckDragX}px`,
                            "--drag-rot": `${deckDragX * 0.04}deg`,
                          } as React.CSSProperties)
                        : undefined
                    }
                    onClick={() => {
                      if (deckMoved.current) {
                        deckMoved.current = false;
                        return;
                      }
                      setLightbox(print);
                    }}
                  >
                    <div className="art-print-media">
                      <Image
                        src={print.src}
                        alt={print.alt}
                        width={736}
                        height={1104}
                        draggable={false}
                      />
                    </div>
                    <div className="art-print-caption">
                      <span>{print.no}</span>
                      <strong>{print.title}</strong>
                      <ArrowUpRight aria-hidden="true" />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* =====================================================
            PRINT 05: PROFILE, EXPERIENCE, RECOGNITION & TOOLKIT
            ===================================================== */}
        <section id="profile" className="poster-section">
          <div className="wrap">
            <div className="print-header">
              <div>
                <div className="print-no">Print 06 / Background</div>
                <h2 className="print-title">2023 — 2026</h2>
              </div>
              <p className="print-sub">
                Experience, open-source merges, research submissions, and technical
                stack.
              </p>
            </div>

            <div className="profile-spread">
              <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
                <div>
                  {experience.map((job) => (
                    <article key={job.id} className="exp-card">
                      <div className="exp-head">
                        <h3 className="exp-title">{job.role}</h3>
                        <span className="mono" style={{ fontSize: "0.78rem", color: "var(--crimson)", fontWeight: 500 }}>
                          {job.period}
                        </span>
                      </div>
                      <strong style={{ fontSize: "0.9rem" }}>{job.organization}</strong>
                      <p style={{ color: "var(--ink-muted)", fontSize: "0.92rem" }}>
                        {job.description}
                      </p>
                      <ul className="tag-row">
                        {job.tech.slice(0, 5).map((t) => (
                          <li key={t} className="tag-chip" translate="no">
                            {t}
                          </li>
                        ))}
                      </ul>
                    </article>
                  ))}
                </div>

                <div className="badge-box">
                  <div className="print-no">Core Toolkit</div>
                  <div className="tools-bar">
                    {TOOLS.map((tool) => (
                      <div key={tool.name} className="tool-stamp">
                        <Image src={tool.src} alt="" width={26} height={26} aria-hidden="true" />
                        <span translate="no">{tool.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
                <div className="badge-box">
                  <div className="print-no">Recognition &amp; Open Source</div>
                  {achievements.map((entry) => (
                    <div key={entry.title} className="rec-item">
                      <strong>{entry.title}</strong>
                      <span className="mono" style={{ fontSize: "0.72rem", color: "var(--ink-subtle)" }}>
                        {entry.subtitle}
                      </span>
                      <div className="inline-links">
                        {entry.groups.flatMap((g) =>
                          g.links.map((link) => (
                            <a
                              key={link.url}
                              href={link.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-print-link"
                            >
                              {link.label} <ArrowUpRight aria-hidden="true" />
                            </a>
                          ))
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="badge-box">
                  <div className="script-tabs" role="tablist" aria-label="Credentials">
                    <button
                      type="button"
                      role="tab"
                      aria-selected={credTab === "edu"}
                      className="stamp-tab"
                      onClick={() => setCredTab("edu")}
                    >
                      Education ({education.length})
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={credTab === "certs"}
                      className="stamp-tab"
                      onClick={() => setCredTab("certs")}
                    >
                      Certs ({certificates.length})
                    </button>
                  </div>

                  {credTab === "edu" ? (
                    education.map((edu) => (
                      <div key={edu.period} className="rec-item">
                        <span className="mono" style={{ fontSize: "0.72rem", color: "var(--crimson)" }}>
                          {edu.period}
                        </span>
                        <strong>{edu.degree}</strong>
                        <span style={{ fontSize: "0.85rem", color: "var(--ink-muted)" }}>
                          {edu.institution}, {edu.location}
                        </span>
                      </div>
                    ))
                  ) : (
                    <div style={{ maxHeight: 280, overflowY: "auto", display: "flex", flexDirection: "column", gap: 8 }}>
                      {certificates.map((cert) => (
                        <a
                          key={cert.verifyUrl}
                          href={cert.verifyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="rec-item"
                        >
                          <strong style={{ fontSize: "0.95rem" }}>{cert.title}</strong>
                          <span className="mono" style={{ fontSize: "0.72rem", color: "var(--crimson)" }}>
                            {cert.issuer} · {cert.year} ↗
                          </span>
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* =====================================================
          BACK COVER POSTER FOOTER (MARLBORO / PORSCHE CHEVRON)
          ===================================================== */}
      <footer id="contact" className="back-cover">
        <div className="back-chevron" aria-hidden="true" />
        <div className="wrap back-inner">
          <span className="cover-eyebrow">
            <span lang="mni" style={{ fontFamily: "var(--font-mni)" }}>
              ꯈꯨꯔꯨꯝꯖꯔꯤ
            </span>
            <span>· Available for AI, Web &amp; UI/UX Roles</span>
          </span>
          <h2 className="back-title">LET’S BUILD</h2>
          <CopyEmail email={profile.email} />

          <div className="back-rail">
            <div className="back-socials">
              <a className="back-link" href={profile.socials.github} target="_blank" rel="noopener noreferrer">
                GitHub <ArrowUpRight aria-hidden="true" />
              </a>
              <a className="back-link" href={profile.socials.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn <ArrowUpRight aria-hidden="true" />
              </a>
              <a className="back-link" href={profile.socials.huggingface} target="_blank" rel="noopener noreferrer">
                Hugging Face <ArrowUpRight aria-hidden="true" />
              </a>
              <a className="back-link" href={profile.socials.medium} target="_blank" rel="noopener noreferrer">
                Medium <ArrowUpRight aria-hidden="true" />
              </a>
            </div>
            <a className="back-link" href="#top">
              Back to top <ArrowUp aria-hidden="true" />
            </a>
          </div>
        </div>
      </footer>

      {/* SHARED BACKDROP */}
      <div
        className="modal-backdrop"
        data-state={modalOpen || lightbox ? "open" : "closed"}
        aria-hidden="true"
        onClick={() => {
          if (lightbox) setLightbox(null);
          else closeModal();
        }}
      />

      {/* POSTER CASE-STUDY MODAL */}
      <aside
        className="print-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="poster-modal-title"
        data-state={modalOpen ? "open" : "closed"}
        aria-hidden={!modalOpen}
        inert={!modalOpen || undefined}
      >
        <div className="modal-head">
          <div style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
            <span className="mono" style={{ fontSize: "0.78rem", marginRight: 8 }}>
              {displayIndex >= 0
                ? `${String(displayIndex + 1).padStart(2, "0")} / ${String(
                    orderedProjects.length
                  ).padStart(2, "0")}`
                : ""}
            </span>
            <button
              type="button"
              className="modal-icon-btn"
              aria-label="Previous project"
              onClick={() => stepProject(-1)}
            >
              <ArrowLeft aria-hidden="true" />
            </button>
            <button
              type="button"
              className="modal-icon-btn"
              aria-label="Next project"
              onClick={() => stepProject(1)}
            >
              <ArrowRight aria-hidden="true" />
            </button>
          </div>
          <button
            ref={modalCloseRef}
            type="button"
            className="modal-icon-btn"
            aria-label="Close case study"
            onClick={closeModal}
          >
            <X aria-hidden="true" />
          </button>
        </div>

        <div ref={modalScrollRef} className="modal-scroll">
          {displayProject && (
            <>
              <div>
                <span className="print-no">{displayProject.badge}</span>
                <h2
                  id="poster-modal-title"
                  className="print-title"
                  style={{ fontSize: "clamp(2rem, 5vw, 3.2rem)" }}
                  translate="no"
                >
                  {displayProject.title.split(" — ")[0]}
                </h2>
                <p style={{ marginTop: 6, color: "var(--ink-muted)" }}>
                  {SHORT_LABELS[displayProject.id] ?? displayProject.tagline}
                </p>
              </div>

              {SCREENSHOTS[displayProject.id] ? (
                <div className="modal-visual">
                  <Image
                    src={SCREENSHOTS[displayProject.id].src}
                    alt={SCREENSHOTS[displayProject.id].alt}
                    width={1280}
                    height={826}
                  />
                </div>
              ) : (
                <div className="modal-visual modal-poster-fallback">
                  <span className="mono" style={{ fontSize: "0.75rem" }} translate="no">
                    {displayProject.slug}
                  </span>
                  <div className="display" style={{ fontSize: "clamp(2.4rem, 6vw, 4rem)" }} translate="no">
                    {displayProject.metrics?.[0]?.value ?? displayProject.tech[0]}
                  </div>
                  <span className="mono" style={{ fontSize: "0.78rem" }} translate="no">
                    {displayProject.tech.slice(0, 4).join(" · ")}
                  </span>
                </div>
              )}

              <p style={{ color: "var(--ink-muted)" }}>{displayProject.description}</p>

              <ul style={{ paddingLeft: 18, display: "flex", flexDirection: "column", gap: 6, fontSize: "0.92rem" }}>
                {displayProject.architectureHighlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>

              <ul className="tag-row">
                {displayProject.tech.map((t) => (
                  <li key={t} className="tag-chip" translate="no">
                    {t}
                  </li>
                ))}
              </ul>

              <div className="cover-actions" style={{ marginTop: 4 }}>
                {(displayProject.livePreview || displayProject.demo) && (
                  <a
                    className="stamp-btn"
                    href={displayProject.livePreview ?? displayProject.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>
                      {displayProject.id === "manipurigpt" ? "Hugging Face" : "Live Site"}
                    </span>
                    <ArrowUpRight aria-hidden="true" />
                  </a>
                )}
                {displayProject.github !== profile.socials.github && (
                  <a
                    className="stamp-btn-alt"
                    href={displayProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>Source Code</span>
                    <ArrowUpRight aria-hidden="true" />
                  </a>
                )}
              </div>
            </>
          )}
        </div>
      </aside>

      {/* ART PRINT LIGHTBOX */}
      {lightbox && (
        <div
          className="lightbox-frame"
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.title}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span className="mono" style={{ fontSize: "0.78rem", fontWeight: 500 }}>
              {lightbox.no} · {lightbox.title}
            </span>
            <button
              type="button"
              className="modal-icon-btn"
              aria-label="Close art print"
              onClick={() => setLightbox(null)}
            >
              <X aria-hidden="true" />
            </button>
          </div>
          <Image src={lightbox.src} alt={lightbox.alt} width={736} height={1104} />
        </div>
      )}
    </div>
  );
}

