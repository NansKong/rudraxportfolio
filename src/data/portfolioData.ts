export interface Project {
  id: string;
  title: string;
  slug: string;
  category: "research" | "production" | "agentic" | "creative";
  categoryLabel: string;
  badge: string;
  tagline: string;
  description: string;
  architectureHighlights: string[];
  tech: string[];
  github: string;
  demo?: string;
  livePreview?: string;
  featured: boolean;
  metrics?: { label: string; value: string }[];
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  organization: string;
  orgUrl?: string;
  projectIds?: string[];
  track: string;
  description: string;
  deliverables: string[];
  tech: string[];
}

export interface EducationItem {
  period: string;
  degree: string;
  institution: string;
  location: string;
  details?: string;
}

export interface CertificateItem {
  title: string;
  issuer: string;
  year: string;
  verifyUrl: string;
  skills: string[];
}

export const portfolioData = {
  profile: {
    name: "Rudrax Kongbrailatpam",
    handle: "NansKong",
    title: "AI/ML Engineer · Full-Stack Web Developer · UI/UX Designer",
    statusBadge: "Open to AI research, full-stack web development, and UI/UX design roles",
    location: "Punjab / Manipur, India",
    email: "krudrax16@gmail.com",
    resumeUrl: "https://drive.google.com/file/d/1ec5AAaENdN1BaUuiScZk7T6HSJEO4rMf/view?usp=sharing",
    socials: {
      github: "https://github.com/NansKong",
      linkedin: "https://www.linkedin.com/in/rudrax-kongbrailatpam/",
      huggingface: "https://huggingface.co/nanskong",
      medium: "https://medium.com/@krudrax16",
    },
    tagline: "I design interfaces and build the software behind them, from a shared photo booth to an interactive news map. I also train language models for Manipuri.",
    heroStatement: "I design interfaces and build the software behind them, from a shared photo booth to an interactive news map. I also train language models for Manipuri.",
    bioShort: "I’m Rudrax, an AI/ML engineer, full-stack web developer, and UI/UX designer based in Punjab and Manipur, India. I work on both sides of a web app, from the first screen someone sees to the APIs and databases behind it.",
    bioLong: "I’m Rudrax, an AI/ML engineer, full-stack web developer, and UI/UX designer based in Punjab and Manipur, India. I work on both sides of a web app, from the first screen someone sees to the APIs and databases behind it.\n\nMy research focuses on languages with limited training data. For ManipuriGPT, I adapted a 135-million-parameter model for Manipuri. With SPECTRA-EO, I explored how radar and optical satellite images can help map floods.",
  },

  stats: [
    { label: "Active Repositories", value: "36+" },
    { label: "ACL Rolling Review", value: "October 2026" },
    { label: "Foundation Model", value: "135M Params" },
    { label: "Benchmark Pixels", value: "23.38M EO" },
    { label: "Pipeline Records", value: "1,024 Cases" },
  ],

  achievements: [
    {
      "title": "UnvibeCode Engineering Challenge",
      "subtitle": "Second place · Track 1 · Cohort 3, 2026",
      "description": "Alphashots.ai challenged developers to improve UnvibeCode, a tool that maps dependencies in code. One track focused on reproducing bugs in the tool using real open-source projects. The other explored how to get more developers to use it. Alphashots.ai recognized the top 100 participants and shortlisted six of us for interviews.",
      "groups": [
        {
          "label": "",
          "links": [
            {
              "label": "Merit certificate",
              "url": "https://drive.google.com/file/d/1aLLWQna7AvDY4EjC4j35jhzB0gK3yyp0/view"
            }
          ]
        }
      ]
    },
    {
      "title": "Open source",
      "subtitle": "3 merged contributions · 2 proposed fixes",
      "description": "",
      "groups": [
        {
          "label": "Merged",
          "links": [
            {
              "label": "XNNPACK #11992",
              "url": "https://github.com/google/XNNPACK/pull/11992"
            },
            {
              "label": "Styleguide #1081",
              "url": "https://github.com/google/styleguide/pull/1081"
            },
            {
              "label": "ColdGuard #149",
              "url": "https://github.com/Santhosh-zeta/ColdGuard/pull/149"
            }
          ]
        },
        {
          "label": "Proposed",
          "links": [
            {
              "label": "React Native #59885",
              "url": "https://github.com/react/react-native/pull/59885"
            },
            {
              "label": "Material Design Icons #2057",
              "url": "https://github.com/google/material-design-icons/pull/2057"
            }
          ]
        }
      ]
    },
    {
      "title": "ManipuriGPT",
      "subtitle": "Model and tokenizer release · Hugging Face",
      "description": "I published a 135-million-parameter base model adapted from SmolLM, along with the tokenizer and corpus for other researchers to use.",
      "groups": [
        {
          "label": "",
          "links": [
            {
              "label": "Base model",
              "url": "https://huggingface.co/nanskong/ManipuriGPT-135M-Base-v1.0"
            },
            {
              "label": "Tokenizer",
              "url": "https://huggingface.co/nanskong/ManipuriGPT-Tokenizer-v1"
            }
          ]
        }
      ]
    },
    {
      "title": "HAFT",
      "subtitle": "Co-author · ACL Rolling Review submission, 2026",
      "description": "I co-authored HAFT and submitted it to ACL Rolling Review in October 2026. We tested 22 attacks on 1,120 Hindi claims, covering 24,640 claim and attack pairs.",
      "groups": [
        {
          "label": "",
          "links": [
            {
              "label": "HAFT repository",
              "url": "https://github.com/NansKong/HAFT-Adversarial-Robustness-Benchmarking-for-Hindi-Fact-Checking-with-Adaptive-Attack-Selection-"
            }
          ]
        }
      ]
    }
  ],

  projects: [
    {
      id: "thcine",
      title: "TH.CINE — Color Grading, Video Editing & Studio Retouching",
      slug: "thcine.studio()",
      category: "creative",
      categoryLabel: "Client Work · Visual Portfolio",
      badge: "CLIENT WORK · LIVE",
      tagline: "Client work — minimalist visual portfolio showcasing color grading, video editing, and studio-grade photo retouching.",
      description: "Client project for TH.CINE (@th.cine): a minimalist visual portfolio crafted to showcase color grading, video editing, and studio-grade photo retouching with restrained editorial typography and a deep #0F1716 cinematic palette.",
      architectureHighlights: [
        "Designed around Instrument Sans, IBM Plex Mono, and Noto Sans JP typography.",
        "Tuned to a restrained #0F1716 dark cinematic theme so visual work leads."
      ],
      tech: ["UI/UX Design", "React", "Instrument Sans", "IBM Plex Mono", "Vercel"],
      github: "https://github.com/NansKong",
      demo: "https://thcine.vercel.app/",
      livePreview: "https://thcine.vercel.app/",
      featured: true,
      metrics: [
        { label: "Handle", value: "@th.cine" },
        { label: "Palette", value: "#0F1716" },
        { label: "Status", value: "Live" },
      ]
    },
    {
      "id": "nextalloc",
      "title": "NextAlloc",
      "tagline": "Internship matching for three user roles",
      "description": "I designed separate views for candidates, employers, and administrators. Candidates complete a profile and review offers. Employers manage openings, while administrators set eligibility rules and run allocations.",
      "architectureHighlights": [
        "Built a mobile navigation menu and role-specific dashboards in React.",
        "Connected Spring Boot and FastAPI services to a constraint solver for matching candidates to slots."
      ],
      "tech": [
        "React",
        "Vite",
        "Spring Boot",
        "FastAPI",
        "OR-Tools"
      ],
      "github": "https://github.com/NansKong/Internship-Allocator-AI",
      "slug": "nextalloc",
      "category": "production",
      "categoryLabel": "Internship matching for three user roles",
      "badge": "OPEN SOURCE",
      "featured": false
    },
    {
      "id": "corpus",
      "title": "Manipuri Corpus",
      "tagline": "Digitizing Manipuri texts in two scripts",
      "description": "I extracted 1,508,719 words from digitized documents to build a corpus for Manipuri language research.",
      "architectureHighlights": [
        "Selected OCR language packs by script for Meitei Mayek and Bengali text.",
        "Scored pages by OCR confidence and filtered scanning noise before training."
      ],
      "tech": [
        "Python",
        "Tesseract",
        "OCR"
      ],
      "github": "https://github.com/NansKong/Manipuri_Corpus",
      "slug": "corpus",
      "category": "research",
      "categoryLabel": "Digitizing Manipuri texts in two scripts",
      "badge": "OPEN SOURCE",
      "featured": false
    },
    {
      "id": "travel",
      "title": "Travel Automation",
      "tagline": "From a travel request to a priced itinerary",
      "description": "I built an n8n workflow that checks a travel request, retrieves vendor rates, and prepares a proposal for the customer.",
      "architectureHighlights": [
        "Applied seasonal rates, tax, and margins to calculate a quote.",
        "Tracked vendor responses and generated a branded PDF for email delivery."
      ],
      "tech": [
        "n8n",
        "PostgreSQL",
        "Replicate",
        "HTML"
      ],
      "github": "https://github.com/NansKong/Production-Travel-Automation-",
      "slug": "travel",
      "category": "production",
      "categoryLabel": "From a travel request to a priced itinerary",
      "badge": "OPEN SOURCE",
      "featured": false
    },
    {
      "id": "nepali",
      "title": "Nepali Corpus",
      "tagline": "Processing a 23 GB text collection",
      "description": "I built a streaming pipeline to clean and deduplicate a Nepal Pustakalaya export without loading the entire dataset into memory.",
      "architectureHighlights": [
        "Separated extraction, cleaning, and deduplication so each stage can run independently.",
        "Used incremental JSON parsing and parallel cleaning workers."
      ],
      "tech": [
        "Python",
        "ijson",
        "JSONL"
      ],
      "github": "https://github.com/NansKong/Nepali-data-pipeline",
      "slug": "nepali",
      "category": "research",
      "categoryLabel": "Processing a 23 GB text collection",
      "badge": "OPEN SOURCE",
      "featured": false
    },
    {
      "id": "coach",
      "title": "LeetCode Coach",
      "tagline": "Coding hints inside the browser",
      "description": "I built a Chrome extension that offers hints, explains time and space complexity, and tracks submissions while someone works through a problem.",
      "architectureHighlights": [
        "Connected the extension to a FastAPI service for coaching.",
        "Added a validation step to catch syntax errors before returning generated solutions."
      ],
      "tech": [
        "Chrome Extensions",
        "FastAPI",
        "LangGraph"
      ],
      "github": "https://github.com/NansKong/LeetCode---Solver-Coach",
      "slug": "coach",
      "category": "production",
      "categoryLabel": "Coding hints inside the browser",
      "badge": "OPEN SOURCE",
      "featured": false
    },
    {
      "id": "cli",
      "title": "React Native CLI",
      "tagline": "Reproducing two iOS bundling failures",
      "description": "I isolated two command-line bugs in a small React Native app so maintainers could reproduce them independently.",
      "architectureHighlights": [
        "Documented how the CLI ignored bundle output options.",
        "Reproduced the failure to report a missing iOS asset catalog and submitted a fix for both issues."
      ],
      "tech": [
        "React Native",
        "iOS",
        "CLI"
      ],
      "github": "https://github.com/NansKong/react-native-cli-bundle-reproducer",
      "slug": "cli",
      "category": "production",
      "categoryLabel": "Reproducing two iOS bundling failures",
      "badge": "OPEN SOURCE",
      "featured": false
    },
    {
      id: "bharatai", title: "BharatAI — Academic Opportunity Platform", slug: "bharat.opportunities()",
      category: "production", categoryLabel: "AI & Education", badge: "OPEN SOURCE",
      tagline: "An AI-powered platform connecting students with academic opportunities.",
      description: "BharatAI aggregates academic opportunities and helps students discover relevant internships, scholarships, hackathons and research programs.",
      architectureHighlights: ["Opportunity ingestion and deduplication", "AI classification and semantic search for personalized discovery", "Application tracking and InCoScore merit scoring"],
      tech: ["FastAPI", "Next.js", "PostgreSQL", "Redis", "Celery", "FAISS"],
      github: "https://github.com/NansKong/BharatAI", featured: true
    },
    {
      id: "geoatlas",
      title: "GeoAtlas — Geopolitical Intelligence Engine",
      slug: "geoatlas.engine()",
      category: "production",
      categoryLabel: "Production Cloud System",
      badge: "LIVE ON VERCEL & ORACLE CLOUD",
      tagline: "Real-time geopolitical intelligence, news ingestion, and market impact prediction platform.",
      description: "A production geospatial intelligence platform continuously ingesting global news, extracting macroeconomic and geopolitical signals with calibrated NLP pipelines, and mapping them to financial assets via an interactive Knowledge Graph.",
      architectureHighlights: [
        "Celery worker & beat news ingestion pipeline with Upstash/Redis AOF persistence",
        "FastAPI backend with automated Caddy SSL reverse proxy on Oracle Cloud ARM VM",
        "MapLibre GL dynamic map projection with live macroeconomic asset correlation",
        "On-VM PostgreSQL 17 container with automated 30-day telemetry retention cleanup",
        "Market snapshot circuit breakers preventing financial API exhaustion"
      ],
      tech: ["Next.js 14", "FastAPI", "Celery", "Redis", "PostgreSQL 17", "Oracle Cloud", "MapLibre GL", "Docker"],
      github: "https://github.com/NansKong/GeoAtlas",
      demo: "https://geoatlas-live.vercel.app/",
      livePreview: "https://geoatlas-live.vercel.app/",
      featured: true,
      metrics: [
        { label: "Deployment", value: "Oracle ARM VM" },
        { label: "Ingestion", value: "Celery Beat" },
        { label: "Frontend", value: "Next.js 14" },
      ]
    },
    {
      id: "spectra-eo",
      title: "SPECTRA-EO — Foundation Vision Model for Earth Observation",
      slug: "spectra.multimodal()",
      category: "research",
      categoryLabel: "Foundation AI & CV",
      badge: "RESEARCH BENCHMARK",
      tagline: "Multimodal SAR + Optical fusion foundation model for rapid environmental disaster intelligence.",
      description: "Multimodal Earth Observation foundation vision model combining Sentinel-1 SAR C-band with Sentinel-2 MSI optical 6-band imagery using bidirectional cross-attention, cloud-adaptive gating, and progressive transpose-conv decoders.",
      architectureHighlights: [
        "Bidirectional cross-attention fusing SAR penetrating signals with optical multispectral data",
        "Cloud-adaptive gating mechanism to dynamically handle cloud occlusion",
        "Soft Jaccard / Dice loss with class imbalance weighting ([0.5566, 4.9183])",
        "Rigorous 23.38M pixel benchmark evaluation across diverse flood and terrain topologies",
        "Zero-shot out-of-distribution transfer validated on Bolivia disaster scenarios"
      ],
      tech: ["PyTorch", "Sentinel-1 SAR", "Sentinel-2 MSI", "Cross-Attention", "Computer Vision", "Streamlit", "GDAL"],
      github: "https://github.com/NansKong/SPECTRA-EO-SAR-Penetrating-Earth-Cross-Transformer-for-Rapid-Assessment-in-Earth-Observation",
      featured: true,
      metrics: [
        { label: "Benchmark Pixels", value: "23.38M" },
        { label: "Modality", value: "SAR + Optical" },
        { label: "Transfer", value: "Bolivia OOD" },
      ]
    },
    {
      id: "saarthi",
      title: "Saarthi — Grounded Adaptive Multimodal Tutor",
      slug: "saarthi.adaptive_tutor()",
      category: "production",
      categoryLabel: "Verified AI & EdTech",
      badge: "VERIFIED ZERO-HALLUCINATION",
      tagline: "Pedagogically structured multimodal AI tutor with prerequisite DAGs and Bayesian Knowledge Tracing.",
      description: "An AI study companion that ingests multimodal course materials (slides, textbooks, lecture audio), generates independently-verified assessment items, and personalizes the student's learning journey using Bayesian Knowledge Tracing with automated diagnostic backward-walks.",
      architectureHighlights: [
        "Multimodal ingestion pipeline processing PDF textbooks, PPTX slides, and Whisper audio transcripts",
        "NetworkX Directed Acyclic Graph (DAG) mining concept dependencies to enforce prerequisites",
        "Dual-LLM + SymPy mathematical verification pipeline providing a second check on generated answers",
        "Bayesian Knowledge Tracing (BKT) maintaining dynamic mastery probability P(Lt)",
        "Pedagogical backward-walk engine identifying and remediating root misconceptions"
      ],
      tech: ["FastAPI", "Next.js", "Python", "Qdrant", "BM25", "BKT", "SymPy", "Whisper", "NetworkX"],
      github: "https://github.com/NansKong/Saarthi-A-Verified-Grounded-Adaptive-Tutor",
      featured: true,
      metrics: [
        { label: "Architecture", value: "4-Pod Verified" },
        { label: "Retrieval", value: "Hybrid Dense + BM25" },
        { label: "Learner Model", value: "Bayesian KT" },
      ]
    },
    {
      id: "haft",
      title: "HAFT — Adversarial Robustness for Hindi Fact-Checking",
      slug: "haft.adversarial_eval()",
      category: "research",
      categoryLabel: "Empirical NLP Research",
      badge: "ACL ROLLING REVIEW SUBMISSION",
      tagline: "Empirical benchmark and calibrated feasibility predictor for Devanagari Hindi automated fact-checking.",
      description: "We tested how Hindi fact-checking systems respond when someone changes a claim or the evidence behind it. I co-authored the study and submitted it to ACL Rolling Review in October 2026.",
      architectureHighlights: [
        "Evaluated 1,120 claims under 22 attack strategies for 24,640 claim and attack pairs.",
        "Compared adaptive, random, and bandit attack selection across five seeds."
      ],
      tech: ["Python", "PyTorch", "Transformers", "IndicBERTv2", "mDeBERTa-v3", "Llama 3 70B", "Adversarial ML"],
      github: "https://github.com/NansKong/HAFT-Adversarial-Robustness-Benchmarking-for-Hindi-Fact-Checking-with-Adaptive-Attack-Selection-",
      featured: true,
      metrics: [
        { label: "Claims Audited", value: "1,120" },
        { label: "Evaluations", value: "24,640" },
        { label: "Predictor Acc", value: "90.91%" },
      ]
    },
    {
      id: "manipurigpt",
      title: "ManipuriGPT — Low-Resource Foundation Language Model",
      slug: "manipurigpt.pretrain()",
      category: "research",
      categoryLabel: "Foundation Language Model",
      badge: "HUGGINGFACE MODEL HUB",
      tagline: "A 135M-parameter language model for Manipuri.",
      description: "I continued pretraining SmolLM-135M on Manipuri text and published the base model, tokenizer, and corpus. The project covers Meitei Mayek, Bengali script, and Latin transliteration.",
      architectureHighlights: [
        "Cleaned OCR errors and removed duplicate passages before training.",
        "Trained a SentencePiece tokenizer and evaluated how well the model predicted text in each script."
      ],
      tech: ["PyTorch", "Transformers", "HuggingFace", "Python", "BPE Tokenization", "SFT", "CUDA"],
      github: "https://github.com/NansKong/ManipuriGPT-Foundational-Language-",
      demo: "https://huggingface.co/nanskong/ManipuriGPT-135M-Base-v1.0",
      featured: true,
      metrics: [
        { label: "Parameters", value: "135 Million" },

        { label: "Platform", value: "HuggingFace" },
      ]
    },
    {
      id: "khromaderm",
      title: "KhromaDerm Clinic — Aesthetic Medical Operations System",
      slug: "khromaderm.enterprise()",
      category: "production",
      categoryLabel: "Client Work · Production App",
      badge: "CLIENT WORK · LIVE",
      tagline: "Client work — high-performance Next.js 16 clinical booking engine with Upstash Redis and Resend email pipelines.",
      description: "Client project for KhromaDerm Clinic: full-stack medical clinic platform featuring Upstash Redis dual-storage architecture with fallback JSON persistence, transactional Resend email engine with automated booking confirmations, 1-click Google Calendar & .ics sync, EHR patient tracking, and MedicalClinic Schema.org JSON-LD.",
      architectureHighlights: [
        "Next.js 16 App Router on Vercel with zero client-side waterfall delays",
        "Upstash Redis dual-storage architecture with JSON file fallback resilience",
        "Transactional Resend email engine with 1-click Google Calendar & Apple/Outlook .ics sync",
        "Visually lossless asset optimization (2400px Retina MozJPEG 97% bandwidth drop)",
        "EHR patient records and comprehensive admin operations suite"
      ],
      tech: ["Next.js 16", "React 19", "TypeScript", "Upstash Redis", "Resend API", "Schema.org", "Vercel"],
      github: "https://github.com/NansKong",
      demo: "https://www.khromadermclinic.com",
      livePreview: "https://www.khromadermclinic.com",
      featured: false,
      metrics: [
        { label: "Bandwidth Drop", value: "-97%" },
        { label: "Stack", value: "Next.js 16 App Router" },
        { label: "Storage", value: "Upstash Redis" },
      ]
    },
    {
      id: "research-desk",
      title: "Research Desk — Autonomous Financial Agent",
      slug: "agent.market_research()",
      category: "agentic",
      categoryLabel: "Agentic AI & LLMs",
      badge: "AGENTIC WORKFLOW",
      tagline: "Autonomous equity analyst utilizing LangChain and LangGraph for real-time institutional memos.",
      description: "An autonomous financial research agent utilizing LangChain, LangGraph, and financial market tools to evaluate equities, synthesize earnings transcripts, and generate institutional investment memos in real time.",
      architectureHighlights: [
        "Cyclic graph workflow with LangGraph executing parallel analyst subagents",
        "Replicate API & financial tools ingesting balance sheets and SEC filings",
        "Deterministic valuation checking and automated summary narrative drafting"
      ],
      tech: ["TypeScript", "LangChain", "LangGraph", "Replicate API", "React", "Next.js"],
      github: "https://github.com/NansKong/investment-research-agent",
      demo: "https://researchdesk-pi.vercel.app/",
      livePreview: "https://researchdesk-pi.vercel.app/",
      featured: false,
      metrics: [
        { label: "Framework", value: "LangGraph" },
        { label: "Output", value: "Analyst Memos" },
      ]
    },
    {
      id: "photobooth",
      title: "Virtual Photobooth Retro",
      slug: "webrtc.photobooth()",
      category: "creative",
      categoryLabel: "WebRTC & Creative Canvas",
      badge: "LIVE APP",
      tagline: "Interactive WebRTC camera application with live canvas shaders, sticker WYSIWYG, and photo strips.",
      description: "Friends join a shared room, frame their cameras, and pose for a synchronized countdown. They can chat while reviewing the shot, then add stickers and export a photo strip.",
      architectureHighlights: [
        "Side-by-side chat on desktop and a compact chat button on phones",
        "WebRTC video with a Node.js and Socket.IO signaling server",
        "Canvas API retro filters, grain overlay, and drag-and-drop sticker compositor",
        "Automated photo strip assembler with printable export format"
      ],
      tech: ["Next.js 14", "WebRTC", "Canvas API", "Node.js", "Tailwind CSS"],
      github: "https://github.com/NansKong/photobooth",
      demo: "https://photoboothretro.vercel.app/",
      livePreview: "https://photoboothretro.vercel.app/",
      featured: false,
    },
    {
      id: "phera",
      title: "Phera — Automated Pharmacovigilance Pipeline",
      slug: "phera.pipeline()",
      category: "production",
      categoryLabel: "Healthcare AI Pipeline",
      badge: "DATA PIPELINE",
      tagline: "Production-grade automated PADER reporting system for 1,024 adverse drug reaction cases.",
      description: "An automated 8-step pharmacovigilance pipeline for regulatory compliance (PADER). Ingests adverse drug reaction reports, performs deterministic analysis, generates clinical narratives via LLMs with 6-layer automated validation, and renders compliant PDFs via Jinja2.",
      architectureHighlights: [
        "8-step deterministic + LLM pipeline with 6-layer validation gating",
        "Processes 1,024 adverse drug reaction cases with strict MedDRA terminology",
        "Automated Jinja2 PDF report generator with audit trail logs"
      ],
      tech: ["Python", "LLMs", "Jinja2", "Replicate API", "YAML", "Data Pipelines"],
      github: "https://github.com/NansKong/Phera",
      featured: false,
      metrics: [
        { label: "Cases Processed", value: "1,024 ADRs" },
        { label: "Validation", value: "6 Layers" },
      ]
    }
  ] as Project[],

  experience: [
    {
      id: "web-design",
      period: "2026 — Present",
      role: "UI/UX Designer",
      organization: "Independent projects",
      track: "Web development and interface design",
      description: "I designed the camera and editing flow for Virtual Photobooth Retro. On desktop, friends can chat beside the camera and editor. On phones, a chat button keeps the viewfinder clear.",
      deliverables: [
        "I connected the Next.js interface to a Node.js signaling server with Socket.IO and used WebRTC for live video.",
        "For GeoAtlas, I built an interactive map in Next.js and connected it to a FastAPI service that reads from PostgreSQL. Readers can explore where news events happened and which markets they affect."
      ],
      tech: ["Next.js", "TypeScript", "Node.js", "WebRTC", "Socket.IO", "FastAPI", "PostgreSQL"],
      projectIds: ["photobooth", "geoatlas"]
    },
    {
      id: "exp-1",
      period: "2025 — Present",
      role: "AI/ML Engineer & Full-Stack Developer",
      organization: "Freelance",
      track: "_track 01 / Production Systems",
      description: "I built and deployed a booking website for a dermatology clinic, automated travel quotes and startup outreach, and developed Python APIs and data pipelines with PostgreSQL.",
      deliverables: [
        "Engineered real-time geopolitical intelligence platform (GeoAtlas) handling concurrent news and market feeds",
        "Developed automated pharmacovigilance reporting pipeline with 6-layer validation gates",
        "Built agentic financial research workflows with LangGraph and cyclic tool-calling agents"
      ],
      tech: ["Python", "FastAPI", "LangChain", "Docker", "PostgreSQL", "Redis", "Celery", "Oracle Cloud"]
    },
    {
      id: "exp-2",
      period: "2023 — Present",
      role: "AI Systems Researcher & Developer",
      organization: "Independent Research",
      track: "_track 02 / Foundation AI & NLP",
      description: "I study low-resource languages and computer vision. I adapted SmolLM-135M for Manipuri and co-authored a study on Hindi fact-checking for ACL Rolling Review.",
      deliverables: [
        "Co-authored ACL Rolling Review submission on adversarial attack feasibility for Hindi fact-checking (HAFT)",
        "Pretrained 135M parameter transformer foundation model for Manipuri on HuggingFace",
        "Built SPECTRA-EO: multimodal SAR + optical vision foundation model evaluated on 23.38M benchmark pixels"
      ],
      tech: ["PyTorch", "Transformers", "HuggingFace", "Computer Vision", "Adversarial ML", "CUDA"]
    },
    {
      id: "exp-3",
      period: "Jun – Jul 2025",
      role: "Real World ML & AI Fellow",
      organization: "Fifth Force",
      orgUrl: "https://drive.google.com/file/d/1LK8fJ4YjczLGj0oC_SXENW2nuCXobZzO/view?usp=sharing",
      track: "_track 03 / Applied AI",
      description: "Participated in an intensive 6-week program focused on designing, training, and deploying real-world machine learning and deep learning applications from scratch.",
      deliverables: [
        "Hands-on architectural modeling and model optimization for real-world deployments",
        "Completed industry-standard evaluation benchmarks and model diagnostics"
      ],
      tech: ["Python", "Machine Learning", "Deep Learning", "Scikit-Learn", "PyTorch"]
    }
  ],

  education: [
    {
      period: "Aug' 23 — Present",
      degree: "Bachelor of Technology — Computer Science and Engineering (Artificial Intelligence and Machine Learning)",
      institution: "Lovely Professional University",
      location: "Punjab, India",
      details: "Focusing on Deep Learning, Foundation Models, Natural Language Processing, and Distributed Systems."
    },
    {
      period: "Mar' 22 — Mar' 23",
      degree: "Higher Secondary (Intermediate) — Science",
      institution: "Herbert School",
      location: "Manipur, India",
    },
    {
      period: "Mar' 19 — Mar' 20",
      degree: "Matriculation (Secondary Education)",
      institution: "St. Joseph's Higher Secondary School",
      location: "Manipur, India",
    }
  ],

  skillsMatrix: [
    {
      category: "UI/UX Design",
      slug: "design",
      skills: ["Responsive layouts", "Interaction design", "User flows", "Visual hierarchy", "Motion design", "Interactive maps"]
    },
    {
      category: "Foundation AI & Deep Learning",
      slug: "ai.core()",
      skills: ["PyTorch", "Transformers", "HuggingFace", "TensorFlow", "Generative AI", "LangChain", "LangGraph", "Fine-Tuning", "RLHF", "RAG Pipelines", "Computer Vision", "Multimodal Fusion"]
    },
    {
      category: "Full-Stack & Web Systems",
      slug: "web.systems()",
      skills: ["Next.js (App Router)", "React 19", "TypeScript", "JavaScript (ES6+)", "FastAPI", "Node.js", "Express.js", "Django", "Tailwind CSS", "CSS", "WebRTC", "Socket.IO"]
    },
    {
      category: "Cloud, Infrastructure & DevOps",
      slug: "cloud.infra()",
      skills: ["Docker", "Oracle Cloud (ARM A1)", "Vercel", "Caddy Reverse Proxy", "Celery Task Queues", "Redis (AOF)", "Git / GitHub Actions", "Linux / Bash"]
    },
    {
      category: "Databases & Vector Search",
      slug: "db.storage()",
      skills: ["PostgreSQL 17", "Supabase", "Qdrant", "FAISS", "MongoDB", "MySQL", "Upstash Redis"]
    },
    {
      category: "Data Science & NLP Tooling",
      slug: "nlp.tooling()",
      skills: ["Pandas", "NumPy", "Scikit-Learn", "Weights & Biases", "Replicate API", "SymPy", "Whisper", "NetworkX (DAGs)", "Jinja2"]
    }
  ],

  certificates: [
    { title: "Agentic AI Certified Foundations Associate", issuer: "Oracle", year: "2026", verifyUrl: "https://catalog-education.oracle.com/pls/certview/sharebadge?id=31EC0D2DC7A1EE0D584656F09E85862CB2F5BDE5CE5A0161DF8F0816D0E374F4", skills: ["Agentic AI"] },
    { title: "Build Generative AI", issuer: "Infosys Springboard", year: "2025", verifyUrl: "https://drive.google.com/file/d/1NwP_8cHZoLATQnAMc6RuA15eTbQpchQG/view?usp=sharing", skills: ["Generative AI"] },
    { title: "ChatGPT Made Easy", issuer: "Udemy", year: "2025", verifyUrl: "https://drive.google.com/file/d/1w8-UzLPnvHSLpGykAztcIP9PjiTkcbZt/view?usp=sharing", skills: ["Generative AI"] },
    { title: "ChatGPT4 Prompt Engineering", issuer: "Infosys Springboard", year: "2025", verifyUrl: "https://drive.google.com/file/d/1_nFJuC8NilBwrkrtuorRpNdarb-P3rKF/view?usp=sharing", skills: ["Prompt Engineering"] },
    { title: "Computational Theory Language Principle & Finite Automata Theory", issuer: "Infosys Springboard", year: "2025", verifyUrl: "https://drive.google.com/file/d/1mCnxo2fqElJKRJq_PAPU_MDcTn6655Os/view?usp=sharing", skills: ["Computer Science"] },
    { title: "Master Generative AI & Generative AI tools", issuer: "Infosys Springboard", year: "2025", verifyUrl: "https://drive.google.com/file/d/19ODvBvhaukFD2YCnCM00dxJpZn_T8kFm/view?usp=sharing", skills: ["Generative AI"] },
    { title: "TCP/IP and Advanced Topics", issuer: "University of Colorado", year: "2024", verifyUrl: "https://drive.google.com/file/d/1SNHzKXLgEZtLw7oFX1o9RF1Yvlq5VrX-/view?usp=sharing", skills: ["Networking"] },
    { title: "Peer-to-Peer Protocols and Local Area Networks", issuer: "University of Colorado", year: "2024", verifyUrl: "https://drive.google.com/file/d/1oD3YPTqZ0GeV6jae5do_KUYig7yPVEY5/view?usp=sharing", skills: ["Networking"] },
    { title: "The Bits and Bytes of Computer Networking", issuer: "Google / Coursera", year: "2024", verifyUrl: "https://drive.google.com/file/d/1Y34WrxStHHGjD1IZRYkzTFHdbxg0nmVG/view?usp=sharing", skills: ["Networking"] },
    { title: "Fundamentals of Network Communication", issuer: "University of Colorado", year: "2024", verifyUrl: "https://drive.google.com/file/d/1iGb6g8tf7_P3wgtaJc8FK1Ftl83AcPjX/view?usp=sharing", skills: ["Networking"] },
    { title: "Project Management Course", issuer: "Udemy", year: "2024", verifyUrl: "https://drive.google.com/file/d/1s39tzkWP5W2Hn4fubu4_7YJtKCtwASmx/view?usp=sharing", skills: ["Project Management"] },
    {
      title: "Real World Machine Learning & AI: Scratch to Impact",
      issuer: "Fifth Force",
      year: "2025",
      verifyUrl: "https://drive.google.com/file/d/1LK8fJ4YjczLGj0oC_SXENW2nuCXobZzO/view?usp=sharing",
      skills: ["Machine Learning", "AI", "Deep Learning", "Pipelines"]
    },
    {
      title: "Introduction to Artificial Intelligence",
      issuer: "Infosys Springboard / Coursera",
      year: "2024",
      verifyUrl: "https://drive.google.com/file/d/1wc_H8SzhZm6GLcUiV3m4IZUo2GdhxD_F/view?usp=sharing",
      skills: ["AI Foundations", "Machine Learning Algorithms"]
    },
    {
      title: "Introduction to Data Science",
      issuer: "Infosys Springboard / Coursera",
      year: "2024",
      verifyUrl: "https://drive.google.com/file/d/1PsKkbPR5p5XeeaDoMxThoDkjk9wS0yM4/view?usp=sharing",
      skills: ["Data Science", "Python Analytics", "Statistics"]
    },
    {
      title: "Introduction to Natural Language Processing",
      issuer: "Infosys Springboard / Coursera",
      year: "2024",
      verifyUrl: "https://drive.google.com/file/d/1zZvx3TRIGQ_88zEn24gOuSFiyrH5kq8U/view?usp=sharing",
      skills: ["NLP", "Tokenization", "Text Classification"]
    }
  ]
};
