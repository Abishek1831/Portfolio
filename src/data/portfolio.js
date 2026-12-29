export const PORTFOLIO = {
  profile: {
    name: "Abishek D",
    monogram: "AD",
    role: "Software Developer & CSE Undergrad",
    college: "Rajalakshmi Engineering College",
    gradYear: "2028",
    location: "Greater Chennai Area, India",
    status: "Open to SWE & Full-Stack Internships · Chennai / Remote",
    emailPersonal: "abishekd3118@gmail.com",
    github: "https://github.com/Abishek1831",
    linkedin: "https://www.linkedin.com/in/abishek-d-18a9b4331/",
    fraudlensLive: "https://fraudlens-psi.vercel.app/",
    connections: "500+ connections"
  },

  accents: [
    { id: "mint", label: "Aurora", color: "#5ef2c3" },
    { id: "cobalt", label: "Pulsar", color: "#6ea8ff" },
    { id: "amber", label: "Supernova", color: "#f6be5c" },
    { id: "rose", label: "Nebula", color: "#ff7a94" }
  ],

  resumeSummary: `ABISHEK D — Software Developer | B.E. CSE (Class of 2028), Rajalakshmi Engineering College, Chennai
Email: abishekd3118@gmail.com | GitHub: https://github.com/Abishek1831 | LinkedIn: https://www.linkedin.com/in/abishek-d-18a9b4331/

HIGHLIGHTS
• Finalist — Acentra Health Build to Care Hackathon 2026 (Led Team GoodFellas; built FraudLens Decision Engine)
• Freelance Full-Stack Web Developer (Apr 2026–Present): Pitched 200+ businesses; delivered 5+ live client sites (srilabel.com, friendstrendygifts.com, giftyzen.netlify.app, ajsmilesformiles.in, srikumarandigitalprinting.co.in)
• Full Stack Web Development Intern — Logirtha Technologies Pvt. Ltd. (Jun 2026)
• Java Application Development Intern — Uniq Technologies (Dec 2025 – Jan 2026)
• HSC Bio-Maths: 543/600 (90.5%) · 100/100 in Mathematics

FLAGSHIP PROJECTS
• FraudLens (Live: https://fraudlens-psi.vercel.app/) — Explainable fraud decision engine (TypeScript, React, FastAPI)
• CareBridge (Live: https://care-bridge-tawny.vercel.app/) — Evidence-gated multilingual hospital discharge coordinator (Python, LLMs, Rules)
• Civic Balance · WARDWISE (Live: https://civic-balance-two.vercel.app/) — Urban planning optimizer (Next.js, FastAPI, PostgreSQL/PostGIS, OR-Tools)
• Offline Document Analyser (Live: https://offline-analyzer.vercel.app/) — Private local-LLM document Q&A (Python, Ollama)
• SlickTrace — Sentinel-1 SAR & AIS oil-spill attribution pipeline (Python, ML, GIS)

CORE STACK: Java · Python · TypeScript · JavaScript · React · Next.js · FastAPI · AWS Chalice · SQL · PL/SQL · PostgreSQL · PostGIS · MySQL · MongoDB · Firebase · PHP · Git`,

  metrics: [
    { value: 200, suffix: "+", label: "Clients Pitched", sub: "Freelance Outreach" },
    { value: 5, suffix: "+", label: "Live Websites", sub: "Production Storefronts" },
    { value: 13, suffix: "+", label: "Shipped Builds", sub: "AI, APIs & Web Apps" },
    { value: 33, suffix: "+", label: "GitHub Repos", sub: "github.com/Abishek1831" }
  ],

  marquee: [
    "Full-Stack Engineering",
    "Java · Python · TypeScript",
    "React · Next.js · FastAPI",
    "PostgreSQL · PostGIS · Firebase",
    "Acentra Build to Care 2026 Finalist",
    "5+ Live Client Storefronts",
    "AWS Chalice · Git & GitHub · Ollama",
    "SQLite WAL · OR-Tools · Sentinel-1 SAR"
  ],

  flagships: [
    {
      id: "fraudlens",
      kicker: "FLAGSHIP 01 · EXPLAINABLE AI",
      tagline: "Explainable fraud scoring where every alert cites the exact rule that fired.",
      statA: { label: "Status", value: "Live Demo" },
      statB: { label: "Role", value: "Team Lead" },
      statC: { label: "Stack", value: "React · FastAPI" },
      flow: [
        { title: "Transaction", sub: "Velocity · Geo · Amount" },
        { title: "Rule Pipeline", sub: "Modular Evaluation" },
        { title: "Risk Engine", sub: "Weighted Aggregation" },
        { title: "Evidence UI", sub: "Audit + Reviewer" }
      ]
    },
    {
      id: "carebridge",
      kicker: "FLAGSHIP 02 · EVIDENCE-GATED AI",
      tagline: "AI recommends. Rules protect. Humans decide. The system remembers.",
      statA: { label: "Languages", value: "EN · TA · HI" },
      statB: { label: "Safety", value: "Source-Verified" },
      statC: { label: "Focus", value: "HealthTech" },
      flow: [
        { title: "Discharge PDF", sub: "Clinical Text" },
        { title: "LLM Extract", sub: "Structured Tasks" },
        { title: "Rule Gate", sub: "Deterministic Check" },
        { title: "Patient Portal", sub: "Clinician Approved" }
      ]
    },
    {
      id: "civic-balance",
      kicker: "FLAGSHIP 03 · CIVIC OPTIMIZATION",
      tagline: "Game-style ward design backed by PostGIS, OR-Tools fairness math, and audit logs.",
      statA: { label: "Optimizer", value: "OR-Tools" },
      statB: { label: "Governance", value: "Quadratic Vote" },
      statC: { label: "Data", value: "PostGIS" },
      flow: [
        { title: "Ward Builder", sub: "Next.js Studio" },
        { title: "Simulation", sub: "0–100 Score" },
        { title: "OR-Tools", sub: "Fairness Solver" },
        { title: "Decision Log", sub: "Append-Only" }
      ]
    },
    {
      id: "offline-doc",
      kicker: "FLAGSHIP 04 · PRIVACY-FIRST AI",
      tagline: "Zero-cloud document Q&A running locally via Ollama — confidential files never leave your machine.",
      statA: { label: "Network", value: "0 Cloud Calls" },
      statB: { label: "Runtime", value: "Local Ollama" },
      statC: { label: "Privacy", value: "100% Offline" },
      flow: [
        { title: "Upload Document", sub: "Local Browser UI" },
        { title: "Python Backend", sub: "Text Extraction" },
        { title: "Ollama LLM", sub: "On-Device Inference" },
        { title: "Private Answer", sub: "Zero Data Egress" }
      ]
    }
  ],

  principles: [
    {
      num: "PRINCIPLE 01",
      title: "Rules Protect. AI Assists.",
      body: "From FraudLens to CareBridge, I design explainable pipelines where humans stay in command and every output traces back to evidence."
    },
    {
      num: "PRINCIPLE 02",
      title: "Real Users Beat Mock Demos.",
      body: "Live payments, order tracking, admin consoles, and concurrency race tests — I build for edge cases, not happy-path screenshots."
    },
    {
      num: "PRINCIPLE 03",
      title: "Bias Toward Execution.",
      body: "200+ client pitches, 2 internships, and 13+ shipped repositories built end-to-end while still in college."
    }
  ],

  skills: [
    {
      group: "Languages",
      icon: "code",
      items: ["Java", "Python", "TypeScript", "JavaScript", "C", "SQL", "PL/SQL", "PHP", "HTML", "CSS"]
    },
    {
      group: "Frontend & Geospatial",
      icon: "layers",
      items: ["React", "Next.js", "Tailwind CSS", "Leaflet", "MapLibre", "Responsive UI", "REST APIs"]
    },
    {
      group: "Backend & Cloud",
      icon: "cpu",
      items: ["FastAPI", "AWS Chalice", "Netlify Functions", "Firebase", "Razorpay API", "Cloudinary", "EmailJS"]
    },
    {
      group: "Data & Infrastructure",
      icon: "database",
      items: ["PostgreSQL", "PostGIS", "MySQL", "SQLite WAL", "MongoDB", "Oracle SQL", "Git & GitHub"]
    },
    {
      group: "CS Core & Security",
      icon: "shield",
      items: ["Data Structures & Algorithms", "OOP", "Endpoint Security", "Cyber Threat Mgmt", "Ollama"]
    }
  ],

  projects: [
    {
      id: "fraudlens",
      index: "01",
      title: "FraudLens",
      subtitle: "Explainable Fraud Decision & Review Platform",
      category: "hackathons",
      badge: "Explainable AI",
      year: "2026",
      role: "Team Leader · Decision Engine Architect",
      summary:
        "Deterministic, rule-based fraud platform that flags suspicious transactions and shows investigators the exact rule fired, supporting evidence, and recommended action.",
      highlights: [
        "Led the team end-to-end on architecture, integration, and delivery.",
        "Engineered the core modular Fraud Decision Engine: rule evaluation pipeline, risk aggregation, and explainable evidence traces.",
        "Designed for extensibility — new velocity, unusual-amount, and impossible-travel rules plug in without mutating core logic.",
        "Includes a configurable Rule Studio, analyst reviewer queue, fraud simulator, and immutable audit trails."
      ],
      stack: ["TypeScript", "React", "FastAPI", "Python", "PostgreSQL", "SQL"],
      github: "https://github.com/Abishek1831/FraudLens",
      live: "https://fraudlens-psi.vercel.app/",
      visual: "fraudlens",
      rows: [
        ["TXN-9842 · Risk Score", "88 / 100", "warn"],
        ["Rule: IMPOSSIBLE_TRAVEL", "FIRED", "ok"],
        ["Evidence Trace", "VERIFIED", "info"]
      ]
    },
    {
      id: "carebridge",
      index: "02",
      title: "CareBridge",
      subtitle: "Agentic Hospital Discharge & Follow-up Coordinator",
      category: "hackathons",
      badge: "AI × HealthTech",
      year: "2026",
      role: "Full-Stack & AI Systems",
      summary:
        "Evidence-gated clinical bridge converting jargon-heavy discharge summaries into verified, schedule-driven patient care tasks in English, Tamil, and Hindi.",
      highlights: [
        "Built on a strict trust principle: AI recommends, rules protect, humans decide, and the system remembers.",
        "Deterministically verifies extracted dosages and follow-up instructions against source discharge text to prevent LLM hallucinations.",
        "Routes clinically ambiguous or sensitive items straight to hospital clinicians for approval before publishing to patients.",
        "Supports multilingual patient portals (English, Tamil, and Hindi) for accessible post-discharge recovery."
      ],
      stack: ["Python", "LLMs", "Deterministic Rules", "Multilingual UX", "REST APIs"],
      github: "https://github.com/Abishek1831/CareBridge",
      live: "https://care-bridge-tawny.vercel.app/",
      visual: "carebridge",
      rows: [
        ["Discharge Extract", "GROUNDED", "ok"],
        ["Portals: EN · தமிழ் · हिंदी", "READY", "info"],
        ["Ambiguous Dosage", "→ CLINICIAN", "warn"]
      ]
    },
    {
      id: "civic-balance",
      index: "03",
      title: "Civic Balance · WARDWISE",
      subtitle: "Participatory Urban Planning & Optimizer",
      category: "hackathons",
      badge: "CivicTech · Optimization",
      year: "2026",
      role: "Full-Stack Developer · Team GoodFellas",
      summary:
        "Game-style ward design studio paired with a deterministic community simulator, transparent 0–100 scoring, OR-Tools fairness optimizer, and quadratic voting ledger.",
      highlights: [
        "Residents interactively design ward plans tested instantly by a deterministic simulation and 0–100 scoring engine.",
        "Integrates Google OR-Tools to select optimal multi-ward portfolios under strict fairness constraints.",
        "Implements a quadratic voting ledger and municipal approval workflow with mandatory written reasons in an append-only log.",
        "Full-stack architecture using Next.js, FastAPI, PostgreSQL, and PostGIS."
      ],
      stack: ["Next.js", "TypeScript", "FastAPI", "PostgreSQL", "PostGIS", "OR-Tools"],
      github: "https://github.com/Abishek1831/Civic_Balance",
      live: "https://civic-balance-two.vercel.app/",
      visual: "civic",
      rows: [
        ["WARDWISE OR-Tools", "OPTIMAL", "ok"],
        ["Fairness Score", "92 / 100", "info"],
        ["Quadratic Ledger", "APPEND-ONLY", "ok"]
      ]
    },
    {
      id: "blanket-run",
      index: "04",
      title: "Blanket Run",
      subtitle: "Concurrency-Safe Winter Drive Coordinator",
      category: "hackathons",
      badge: "Concurrency-Safe API",
      year: "2026",
      role: "Backend & Reliability",
      summary:
        "Donation-drive coordinator where the database — never the browser — decides who claims the last bundle under simultaneous volunteer traffic.",
      highlights: [
        "Designed for strict single-winner fairness under simultaneous volunteer requests.",
        "Enforces single-winner atomic reservations using SQLite WAL transactions: concurrent races resolve cleanly to 201 Won vs 409 Already Claimed.",
        "Live inventory rollup derived directly from the claims table so counts never drift from reality.",
        "Verified with 14 passing pytest checks and 5/5 concurrent HTTP race tests against local AWS Chalice."
      ],
      stack: ["Python", "AWS Chalice", "SQLite WAL", "pytest", "REST APIs"],
      github: "https://github.com/Abishek1831/GoodFellas-BlanketRun",
      live: "",
      visual: "blanket",
      rows: [
        ["POST /claims · Ravi", "201 WON", "ok"],
        ["POST /claims · Asha", "409 CONFLICT", "warn"],
        ["SQLite WAL · pytest", "14 / 14 PASS", "info"]
      ]
    },
    {
      id: "slicktrace",
      index: "05",
      title: "SlickTrace",
      subtitle: "Marine Oil-Spill Attribution Platform",
      category: "hackathons",
      badge: "Geospatial & ML",
      year: "2026",
      role: "Geospatial & ML Pipeline",
      summary:
        "Satellite-to-vessel investigation platform fusing Sentinel-1 SAR radar imagery, ML segmentation, wind/ocean hindcasting, and AIS vessel movements.",
      highlights: [
        "Processes C-band Synthetic Aperture Radar (SAR) imagery to distinguish probable oil slicks from calm-water and biogenic look-alikes.",
        "Combines reverse Lagrangian drift hindcasting with historical AIS vessel tracking data.",
        "Produces evidence-based investigation briefs and interactive GIS visualizations."
      ],
      stack: ["Python", "Machine Learning", "Sentinel-1 SAR", "GIS", "AIS Data"],
      github: "https://github.com/Abishek1831/SlickTrace",
      live: "",
      visual: "slicktrace",
      rows: [
        ["Sentinel-1 SAR C-Band", "5.4 GHz", "info"],
        ["Hindcast + AIS Track", "MATCHED", "ok"],
        ["Look-alike Filter", "ACTIVE", "ok"]
      ]
    },
    {
      id: "offline-doc",
      index: "06",
      title: "Offline Document Analyser",
      subtitle: "100% Private Local-LLM Q&A",
      category: "systems",
      badge: "Privacy-First AI",
      year: "2026",
      role: "Solo Developer",
      summary:
        "Zero-cloud document intelligence app running local language models via Ollama so confidential files never touch an external network.",
      highlights: [
        "Runs inference entirely on-device through Ollama — zero API keys, zero cloud telemetry, zero internet required.",
        "Reads and answers natural-language questions over uploaded private or sensitive documents.",
        "Combines a lightweight Python web backend with a clean browser interface."
      ],
      stack: ["Python", "Ollama", "HTML", "CSS", "JavaScript"],
      github: "https://github.com/Abishek1831/Offline_Document_Analyzer",
      live: "https://offline-analyzer.vercel.app/",
      visual: "ollama",
      rows: [
        ["Mode: 100% Offline", "AIR-GAPPED", "ok"],
        ["Runtime: Ollama LLM", "LOCALHOST", "info"],
        ["Cloud API Calls", "0 BYTES", "ok"]
      ]
    },
    {
      id: "bus-tracking",
      index: "07",
      title: "REC Live Bus Tracking",
      subtitle: "Real-Time Campus GPS Dashboard",
      category: "systems",
      badge: "Live Campus Tool",
      year: "2026",
      role: "Solo Developer",
      summary:
        "Interactive live map dashboard giving Rajalakshmi Engineering College students instant visibility into bus coordinates, speed, stops, and ETA.",
      highlights: [
        "Streams live vehicle coordinates through Firebase Realtime Database with zero dedicated backend server.",
        "Plots routes, active/offline bus status, nearby stops, and ETA estimates on Leaflet Maps.",
        "Features responsive search, route filtering, and a companion driver sender web module."
      ],
      stack: ["JavaScript", "Firebase", "Leaflet", "HTML", "CSS"],
      github: "https://github.com/Abishek1831/CollegeBusTrackingSystem",
      live: "https://abishek1831.github.io/CollegeBusTrackingSystem/",
      visual: "bus",
      rows: [
        ["REC Route #14", "● LIVE GPS", "ok"],
        ["Next Stop ETA", "06 MIN", "info"],
        ["Firebase + Leaflet", "SYNCED", "ok"]
      ]
    },
    {
      id: "giftyzen",
      index: "08",
      title: "Giftyzen – The Handicrafts",
      subtitle: "E-Commerce & Verified Razorpay Checkout",
      category: "freelance",
      badge: "Live Client Store",
      year: "2026",
      role: "Freelance Full-Stack Developer",
      summary:
        "Custom handcrafted gifting storefront backed by serverless Netlify Functions that independently verify Razorpay payments before confirming orders.",
      highlights: [
        "Replaced COD with server-verified Razorpay online payments via Netlify Functions.",
        "Delivered a dedicated Firebase-powered admin panel for products, categories, orders, and customers.",
        "Built and deployed end-to-end for a real retail client."
      ],
      stack: ["JavaScript", "Netlify Functions", "Razorpay API", "Firebase", "Responsive UI"],
      github: "https://github.com/Abishek1831/GitfyZen-FreelanceProject",
      live: "https://giftyzen.netlify.app",
      visual: "store",
      rows: [
        ["Storefront Status", "● LIVE", "ok"],
        ["Razorpay Verification", "SERVER-SIDE", "info"],
        ["Admin Panel", "FIREBASE", "ok"]
      ]
    },
    {
      id: "srilabel",
      index: "09",
      title: "SriLabel",
      subtitle: "Tamil Nadu Handloom E-Commerce",
      category: "freelance",
      badge: "Live Client Store",
      year: "2026",
      role: "Freelance Full-Stack Developer",
      summary:
        "Online store and admin suite for a Tamil Nadu handloom brand, powered by Cloud Firestore, Firebase Auth, push notifications, and EmailJS.",
      highlights: [
        "Full customer flow: catalog, product detail, cart, checkout, order confirmation, and order tracking.",
        "Dual-target Firebase Hosting architecture separating public storefront from authenticated admin console.",
        "Integrated FCM service worker push notifications and automated EmailJS order confirmations."
      ],
      stack: ["HTML", "CSS", "JavaScript", "Firebase", "EmailJS", "Responsive UI"],
      github: "https://github.com/Abishek1831/Srilabel-Freelance",
      live: "https://srilabel.com",
      visual: "store",
      rows: [
        ["srilabel.com", "● PRODUCTION", "ok"],
        ["Dual Firebase Hosting", "STORE + ADMIN", "info"],
        ["FCM + EmailJS Alerts", "ACTIVE", "ok"]
      ]
    },
    {
      id: "ftg",
      index: "10",
      title: "Friends Trendy Gifts",
      subtitle: "Personalized Gifting Storefront",
      category: "freelance",
      badge: "Live Client Store",
      year: "2026",
      role: "Freelance Full-Stack Developer",
      summary:
        "Production e-commerce platform for photo frames, showpieces, and decorative lamps with live order tracking and Firebase admin tooling.",
      highlights: [
        "Built responsive catalog, cart, checkout, and customer delivery-tracking pages.",
        "Integrated Firestore, Firebase Hosting, Messaging, and EmailJS/WhatsApp order notification hooks.",
        "Live in production at friendstrendygifts.com."
      ],
      stack: ["HTML", "CSS", "JavaScript", "Firebase", "EmailJS"],
      github: "https://github.com/Abishek1831/FTG-FreelanceProject",
      live: "https://friendstrendygifts.com",
      visual: "store",
      rows: [
        ["friendstrendygifts.com", "● PRODUCTION", "ok"],
        ["Order Tracking", "ENABLED", "info"],
        ["Firebase Backend", "CONNECTED", "ok"]
      ]
    },
    {
      id: "ajsmiles",
      index: "11",
      title: "AJ Smiles For Miles",
      subtitle: "Storefront & Cloudinary Admin Suite",
      category: "freelance",
      badge: "Live Client Store",
      year: "2026",
      role: "Freelance Full-Stack Developer",
      summary:
        "Dynamic retail storefront and admin dashboard combining Firestore, Firebase Auth, direct Cloudinary media uploads, and automated shipping emails.",
      highlights: [
        "Enabled the client to upload and manage product catalogs directly from the dashboard via Cloudinary.",
        "Automated shipped-order customer notifications using EmailJS.",
        "Secured admin operations with Firebase Authentication and Firestore."
      ],
      stack: ["JavaScript", "Firebase", "Cloudinary", "EmailJS", "Responsive UI"],
      github: "https://github.com/Abishek1831/Ajsmilestomiles-Freelance",
      live: "https://ajsmilesformiles.in",
      visual: "store",
      rows: [
        ["ajsmilesformiles.in", "● PRODUCTION", "ok"],
        ["Media Uploads", "CLOUDINARY", "info"],
        ["Shipped Order Emails", "EMAILJS", "ok"]
      ]
    },
    {
      id: "srikumaran",
      index: "12",
      title: "Sri Kumaran Xerox & Printers",
      subtitle: "Multi-Page Digital Printing Website",
      category: "freelance",
      badge: "Live Client Site",
      year: "2026",
      role: "Freelance Web Developer",
      summary:
        "Zero-dependency multi-page e-commerce site for a printing studio in Palani offering custom tees, mugs, frames, lamination, and print orders.",
      highlights: [
        "Crafted 8 custom pages: home, catalog, product detail, cart, checkout, payment, confirmation, and contact.",
        "Followed the client’s custom brand book for typography, color, and asset consistency.",
        "Deployed live at srikumarandigitalprinting.co.in."
      ],
      stack: ["HTML", "CSS", "JavaScript", "Responsive UI"],
      github: "https://github.com/Abishek1831/Srikumaranprinters-Freelance-Project-",
      live: "https://srikumarandigitalprinting.co.in/",
      visual: "store",
      rows: [
        ["8 Custom Pages", "ZERO-DEPS", "ok"],
        ["Brand Book System", "APPLIED", "info"],
        ["Live Deployment", "ONLINE", "ok"]
      ]
    },
    {
      id: "attendance",
      index: "13",
      title: "Employee Attendance System",
      subtitle: "PHP & MySQL DBMS Web Application",
      category: "systems",
      badge: "DBMS Engineering",
      year: "2025",
      role: "Solo Developer",
      summary:
        "Self-contained attendance, leave, shift, and department platform built with pure PHP, MySQL, and lightweight AJAX JSON endpoints.",
      highlights: [
        "Dual role-based portals for Admin and Employee from a single unified authentication flow.",
        "Real-time attendance dashboard with present/absent/leave rollups and one-click check-in/out.",
        "Clean relational schema built with MySQL & mysqli."
      ],
      stack: ["PHP", "MySQL", "SQL", "JavaScript", "HTML", "CSS"],
      github: "https://github.com/Abishek1831/EmployeeAttendanceSystem",
      live: "",
      visual: "attendance",
      rows: [
        ["Present · Leave · Shift", "LIVE ROLLUP", "ok"],
        ["Admin & Employee Auth", "RBAC", "info"],
        ["PHP · MySQL · AJAX", "ONLINE", "ok"]
      ]
    }
  ],

  experience: [
    {
      period: "Apr 2026 — Present",
      role: "Freelance Full-Stack Web Developer",
      org: "Self-Employed · Remote",
      type: "Freelance",
      description:
        "Prospected and pitched 200+ local and online businesses, converting leads into end-to-end web development engagements and shipping 5+ live production storefronts and business websites.",
      tags: ["Firebase", "Razorpay", "Netlify Functions", "Cloudinary", "Client Delivery"]
    },
    {
      period: "1 Jun — 30 Jun 2026",
      role: "Full Stack Web Development Intern",
      org: "Logirtha Technologies Private Limited · Chennai",
      type: "Internship",
      description:
        "Engineered and contributed to end-to-end web application features spanning responsive frontend interfaces, API integration, and backend logic.",
      tags: ["Full-Stack", "Web Development", "Frontend", "Backend"]
    },
    {
      period: "18 Dec 2025 — 3 Jan 2026",
      role: "Java Application Development Intern",
      org: "Uniq Technologies",
      type: "Internship",
      description:
        "Deepened core Java engineering, object-oriented architecture, and backend application development fundamentals through hands-on project work.",
      tags: ["Java", "OOP", "Backend", "Problem Solving"]
    }
  ],

  education: [
    {
      period: "Sep 2024 — May 2028",
      degree: "B.E. Computer Science & Engineering",
      school: "Rajalakshmi Engineering College, Chennai",
      note: "Currently in 3rd year · Coursework & focus: Java, Python, C, PL/SQL, Oracle SQL Developer, Data Structures, Algorithms & Object-Oriented Programming."
    },
    {
      period: "2025 — 2026",
      degree: "Applied Engineering & Systems",
      school: "Independent & Team Builds",
      note: "Architected FraudLens, CareBridge, Civic Balance, SlickTrace, and Offline Document Analyser alongside 5+ live client websites."
    }
  ],

  liveClients: [
    { name: "SriLabel", url: "https://srilabel.com", stack: "Handloom Store · Firebase + FCM" },
    { name: "Friends Trendy Gifts", url: "https://friendstrendygifts.com", stack: "Gifting Store · Order Tracking" },
    { name: "Giftyzen", url: "https://giftyzen.netlify.app", stack: "Handicrafts · Razorpay + Netlify Fn" },
    { name: "AJ Smiles For Miles", url: "https://ajsmilesformiles.in", stack: "Retail · Cloudinary + EmailJS" },
    { name: "Sri Kumaran Printers", url: "https://srikumarandigitalprinting.co.in/", stack: "8-Page Print Studio Site" }
  ],

  achievements: [
    {
      tag: "Finalist · 2026",
      title: "Acentra Health Build to Care",
      issuer: "Acentra Health",
      detail: "Reached the final round leading a team building an explainable fraud decision platform."
    },
    {
      tag: "National Event · 2026",
      title: "VeloHack '26",
      issuer: "Vel Tech Technical University",
      detail: "Recognized participation in a national engineering event building geospatial ML pipelines."
    },
    {
      tag: "Cybersecurity · Dec 2026",
      title: "Endpoint Security",
      issuer: "Cisco Networking Academy · Credly",
      detail: "Device defense, endpoint hardening, and threat mitigation concepts."
    },
    {
      tag: "Cybersecurity · Dec 2026",
      title: "Cyber Threat Management",
      issuer: "Cisco Networking Academy · Credly",
      detail: "Vulnerability management, incident response & security governance fundamentals."
    },
    {
      tag: "Cybersecurity · Dec 2026",
      title: "Introduction to Cybersecurity",
      issuer: "Cisco Networking Academy · Credly",
      detail: "Foundational threat landscape, network defense & cyber ethics."
    },
    {
      tag: "Cloud Workshop",
      title: "AWS Cloud Workshop",
      issuer: "Rajalakshmi Engineering College",
      detail: "Hands-on cloud fundamentals applied directly in serverless Python API builds."
    },
    {
      tag: "Database · Aug 2025",
      title: "MongoDB Basics for Students",
      issuer: "MongoDB · Credly",
      detail: "Document modeling, CRUD operations, indexing & Atlas basics."
    },
    {
      tag: "Data Science · Aug 2025",
      title: "Introduction to Data Science",
      issuer: "LinkedIn Learning",
      detail: "Data exploration, analytical workflows & statistical intuition."
    },
    {
      tag: "Programming · Jul 2025",
      title: "C Programming Foundations",
      issuer: "LinkedIn Learning",
      detail: "Pointers, memory layout, control flow & systems programming basics."
    },
    {
      tag: "Academic Distinction",
      title: "100 / 100 in HSC Mathematics",
      issuer: "Tamil Nadu HSC Board",
      detail: "543 / 600 overall (90.5%) in Bio-Mathematics stream."
    }
  ]
};
