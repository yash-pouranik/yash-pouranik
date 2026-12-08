import 'dotenv/config';
import express from 'express';
const app = express();
import path from 'path';
import { fileURLToPath } from 'url';
import urBackend from '@urbackend/sdk';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// --- urBackend Visit Counter ---
const URBACKEND_BASE = process.env.URBACKEND_BASE_URL;
const URBACKEND_API_KEY = process.env.URBACKEND_API_KEY;
const COLLECTION = 'visits';

const client = urBackend({ apiKey: URBACKEND_API_KEY, baseUrl: URBACKEND_BASE });

async function trackVisit() {
    try {
        const data = await client.db.getAll(COLLECTION, { sort: 'createdAt:desc', limit: 10 });

        //console.log(data)
        const doc = data[0];
        if (!doc) return 1;

        const newCount = (doc.count || 0) + 1;

        await client.db.update(COLLECTION, doc._id, { count: newCount });

        return newCount;
    } catch (e) {
        console.error('Visit counter error:', e);
        return 1;
    }
}

function ordinalSuffix(n) {
    const s = ['th', 'st', 'nd', 'rd'];
    const v = n % 100;
    return n + (s[(v - 20) % 10] || s[v] || s[0]);
}

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));

import devlogData from "./data/devlogData.js";

const projects = [
    {
        slug: "vynn-mcp-gateway",
        title: "Vynn Team MCP Gateway",
        year: "2026",
        category: "Infrastructure & AI",
        tagline: "Kubernetes-native AI Tool Platform & Agent Studio",
        stats: "Kubernetes (K3s) · Helm · OAuth 2.1 · MCP · React · Prometheus",
        badge: "Live on AWS EC2 (K3s)",
        stack: ["Kubernetes (K3s)", "Helm", "Node.js", "React", "OAuth 2.1", "MCP"],
        bullets: [
            "Aggregates upstream MCP servers behind one authenticated REST / Streamable HTTP endpoint",
            "Agent studio with multi-turn tool-calling loop and multi-provider routing",
            "OAuth 2.1 (PKCE), RBAC tool permissions, AES-256-GCM & default-deny NetworkPolicies"
        ],
        desc: "Vynn (Urumi) Team MCP Gateway is a Kubernetes-native AI tool platform that aggregates multiple upstream Model Context Protocol (MCP) servers behind a single authenticated REST / Streamable HTTP endpoint, paired with a multi-provider React agent studio.",
        highlights: [
            "Built an MCP gateway aggregating multiple upstream MCP servers behind one authenticated endpoint; deployed live on AWS EC2 (K3s) with Helm, Nginx ingress, and TLS using identical charts locally and in production.",
            "Built an agent studio with a multi-turn tool-calling loop and multi-provider routing (OpenAI, Gemini, Groq, Ollama) in a React dashboard.",
            "Secured with role-based tool permissions (mutating tools hidden from members and blocked with 403), an OAuth 2.1 server with PKCE, SSRF defense, AES-256-GCM encrypted credentials, and default-deny Kubernetes NetworkPolicies.",
            "Added observability (Prometheus metrics for tool calls, errors, and latency per server, audit logs, health checks) and a circuit breaker so one upstream outage leaves the others serving."
        ],
        repo: "https://github.com/yash-pouranik/mcp-gateway-k8s",
        live: "https://vynn.urbackend.in"
    },
    {
        slug: "urbackend",
        title: "urBackend",
        year: "2025 — 2026",
        category: "Infrastructure & Open Source",
        tagline: "Multi-tenant Backend-as-a-Service (BaaS) Platform",
        stats: "Node.js · Redis · BullMQ · MongoDB · AES-256-GCM · GSSoC'26 Maintainer",
        badge: "GSSoC'26 Official Project",
        stack: ["Node.js", "Redis", "BullMQ", "MongoDB", "AES-256-GCM"],
        bullets: [
            "Supports 80+ developers; cut auth latency ~68% (800ms to 250ms) with Redis caching",
            "3-service monorepo with per-tenant DB provisioning, RLS & atomic Redis quotas",
            "GSSoC'26 official — 50+ contributors, 180+ PRs, 1300+ commits, 40+ stars"
        ],
        desc: "urBackend is a self-hostable, multi-tenant Backend-as-a-Service (BaaS) platform on Google Cloud engineered to give developers and businesses secure REST APIs, authentication, file storage, and transactional emails with zero backend boilerplate.",
        highlights: [
            "Designed a 3-service monorepo with per-tenant database provisioning, runtime schema validation, and row-level security (RLS); enforced per-tenant API, storage, and email quotas with atomic Redis counters.",
            "Cut authentication latency by ~68% (800ms down to 250ms) using Redis caching, and offloaded data exports to BullMQ background jobs.",
            "Encrypted stored MongoDB, AWS S3, Cloudflare R2, and Resend credentials with AES-256-GCM and dynamic connection pooling.",
            "Selected as an official GSSoC'2026 project — 1300+ commits, 60+ forks, 40+ stars, 70+ PRs reviewed from 40+ external contributors (grew to 50 contributors & 180+ PRs; Maintainer ranked #227 of 40,000+)."
        ],
        repo: "https://github.com/geturbackend/urBackend",
        live: "https://urbackend.in/",
        docs: "https://docs.urbackend.in/"
    },
    {
        slug: "campusnotes",
        title: "CampusNotes",
        year: "2025 — 2026",
        category: "Production Web System",
        tagline: "AI-Powered Academic Notes Platform — Google Indexed",
        stats: "120+ Verified Students · 15,000+ Downloads · 180+ Notes · Groq/Gemini · BullMQ",
        badge: "120+ Users · 15k+ Downloads",
        stack: ["Node.js", "MongoDB", "Redis", "BullMQ", "Groq / Gemini", "Cloudinary"],
        bullets: [
            "120+ verified students, 15,000+ downloads across 180+ notes — Google indexed",
            "Groq/Gemini note summaries & RAG PDF chat assistant via BullMQ jobs",
            "RBAC with admin moderation & round-robin Cloudinary direct uploads"
        ],
        desc: "CampusNotes is a production AI-powered academic distribution platform serving 120+ verified university students with 15,000+ downloads across 180+ peer-verified study materials. The platform is Google-indexed and ranks organically for targeted academic keywords like 'svvv notes' and 'campusnotes'.",
        highlights: [
            "Built and operate a full-stack platform used by 120+ verified students with 15,000+ downloads across 180+ notes, featuring RBAC with an admin moderation workflow and upvote ranking.",
            "Shipped Groq/Gemini automatic note summaries and a RAG-based PDF chat assistant, running PDF extraction, LLM calls, and email delivery as BullMQ background jobs on Redis.",
            "Architected a custom round-robin storage distribution across Cloudinary accounts with signed direct client-side uploads, keeping backend workers stateless."
        ],
        repo: "https://github.com/yash-pouranik/campusnotes",
        live: "https://campusnotes.bitbros.in/"
    },
    {
        slug: "cpgrams-privacy-layer",
        title: "CPGRAMS Privacy Layer",
        year: "2026",
        category: "Infrastructure & AI",
        tagline: "Privacy-Preserving Grievance Platform with Zero-Knowledge Identity",
        stats: "Next.js · Express · OIDC (PKCE) · BullMQ · Redis · Pinecone · Prisma",
        badge: "OIDC + 5-Stage LLM Pipeline",
        stack: ["Next.js", "Express", "BullMQ", "Redis", "Pinecone", "Prisma", "MySQL", "MongoDB"],
        bullets: [
            "Separate OIDC provider (PKCE) with HMAC-SHA256 pairwise IDs for officers",
            "PII in MySQL (Prisma) isolated from case data in MongoDB; 16 SSO CI tests",
            "Async 5-stage BullMQ/Redis LLM pipeline with strict JSON-schema outputs"
        ],
        desc: "CPGRAMS Privacy Layer is a 3-service privacy-preserving grievance redressal platform built with Next.js and Express, decoupling citizen PII from officer case workflows while automating triage and duplicate detection via an async LLM pipeline.",
        highlights: [
            "Built a 3-service platform where citizens log in via a separate OIDC provider (PKCE) and officers see only HMAC-SHA256 pairwise IDs, isolating PII in MySQL (Prisma) from case data in MongoDB.",
            "Implemented an async BullMQ/Redis pipeline of 5 LLM stages (triage, document check, Pinecone duplicate search, evidence ranking, officer assignment), each returning strict JSON-schema output.",
            "Verified authentication boundaries with 16 automated SSO tests running in GitHub Actions CI."
        ],
        repo: "https://github.com/yash-pouranik/cpgrams-privacy-layer-zk-identity"
    },
    {
        slug: "errlocal",
        title: "Errlocal",
        year: "2026",
        category: "Developer Tooling & AI",
        tagline: "AI-powered Stack Trace Parser & CLI Debugger",
        stats: "Node.js · Groq LLM · Lingo.dev SDK · CLI · npm",
        badge: "Published on npm",
        stack: ["Node.js", "Groq LLM", "CLI", "npm"],
        bullets: [
            "Intercepts stack traces, streams AI fix suggestions instantly",
            "Error session tracking across development cycles",
            "Zero-config global CLI — published on npm"
        ],
        desc: "Errlocal is an automated CLI debugging utility for Node.js workflows. It intercepts raw terminal stack traces, parses error context, and streams code-aware resolution steps directly to the developer's terminal.",
        highlights: [
            "Parses Node.js stack traces into structured JSON and dispatches context to Groq LLM APIs for instantaneous, code-aware fix suggestions.",
            "Architected a persistent session log & error state tracking system to monitor error resolution rates across development cycles.",
            "Integrated Lingo.dev SDK to deliver localized error hints and progressive debugging guides in 4+ languages.",
            "Published on npm as a zero-config global CLI tool for instant developer adoption."
        ],
        repo: "https://github.com/yash-pouranik/errlocal",
        live: "https://www.npmjs.com/package/errlocal",
        npm: "https://www.npmjs.com/package/errlocal"
    },
    {
        slug: "kiroo",
        title: "Kiroo",
        year: "2025 — 2026",
        category: "Developer Tooling & SDK",
        tagline: "API Interaction Replay & Debugging Suite",
        stats: "Node.js · CLI + SDK · npm · 2nd Place National Tech Writing",
        badge: "2nd Place National Winner",
        stack: ["Node.js", "CLI", "SDK", "npm"],
        bullets: [
            "Replay HTTP API calls without touching source code",
            "Dual npm packages — @kiroo/sdk + @kiroo/cli",
            "2nd place nationally in technical writing contest"
        ],
        desc: "Kiroo is a developer tooling ecosystem built around the concept of 'Git for API Interactions' — capturing, replaying, and inspecting API payloads and headers directly from terminal sessions or via SDK integration.",
        highlights: [
            "Built @kiroo/sdk — reusable middleware for intercepting and logging API calls, integrated as core monitoring infrastructure in urBackend.",
            "Engineered @kiroo/cli — terminal tooling allowing backend engineers to replay recorded HTTP interactions without modifying source code.",
            "Awarded 2nd Place nationally in a technical writing contest for authoring an in-depth architecture breakdown of API replay systems.",
            "Published dual modular packages (@kiroo/sdk & @kiroo/cli) independently on npm."
        ],
        repo: "https://github.com/yash-pouranik/kiroo",
        live: "https://kiroo.bitbros.in/",
        docs: "https://kiroo.bitbros.in/docs.html",
        npm_cli: "https://www.npmjs.com/package/@kiroo/cli",
        npm_sdk: "https://www.npmjs.com/package/@kiroo/sdk",
        article: "https://medium.com/@yashpouranik124/stop-guessing-api-bugs-how-i-built-git-for-api-interactions-14a29d3bb428"
    },
    {
        slug: "nirvirodh",
        title: "Nirvirodh",
        year: "2025",
        category: "Distributed Systems & Real-time",
        tagline: "Socket-level Lock Management & Conflict Resolution",
        stats: "Socket.IO · Node.js · MongoDB persistent locks",
        badge: "Real-time Concurrency",
        stack: ["Socket.IO", "Node.js", "MongoDB"],
        bullets: [
            "Single-writer socket locks prevent concurrent write conflicts",
            "Lock state synced in real-time across all connected clients",
            "Lock metadata persists across socket reconnections"
        ],
        desc: "Nirvirodh is a real-time collaborative editing platform engineered to prevent write-conflicts and file overwrites in multi-user concurrent editing environments.",
        highlights: [
            "Implemented a Socket.IO locking daemon enforcing granular, single-writer resource locks.",
            "Emits real-time synchronization states across connected clients to reflect live edit locks instantly.",
            "Enforced conflict detection at the socket protocol level, eliminating race conditions regardless of network jitter.",
            "Persisted locking metadata in MongoDB to survive server socket reconnections seamlessly."
        ],
        repo: "https://github.com/yash-pouranik/nirvirodh",
        live: "https://nirvirodh.onrender.com"
    },
    {
        slug: "gullybazar",
        title: "GullyBazar",
        year: "2024",
        category: "Hackathon Platform",
        tagline: "Hyperlocal B2B Marketplace (Top 25 / ~800 Teams)",
        stats: "Top 25 / ~800 Teams · Tutedude Solve for India · MERN",
        badge: "Top 25 / ~800 Teams",
        stack: ["MongoDB", "Express", "React", "Node.js"],
        bullets: [
            "Top 25 of ~800 teams at national hackathon",
            "Vendor + supplier dashboards with order flows",
            "Built end-to-end in 48 hours"
        ],
        desc: "GullyBazar is a hyperlocal supply chain marketplace built in 48 hours to connect informal street food vendors directly with wholesale raw material suppliers.",
        highlights: [
            "Ranked Top 25 out of ~800 competing teams nationally at the Tutedude — Solve for India Hackathon.",
            "Designed vendor and supplier dashboards with independent inventory and order settlement flows.",
            "Implemented trust & reputation rating systems tailored for informal market participants."
        ],
        repo: "https://github.com/yash-pouranik/gullybaza-bitbros",
        live: "https://gullybazar.bitbros.in/"
    },
    {
        slug: "trekstay",
        title: "TrekStay",
        year: "2025",
        category: "Full Stack Application",
        tagline: "Full Stack Accommodations & Booking System",
        stats: "Node.js · EJS · Express · MongoDB · Mapbox GL",
        stack: ["Node.js", "Express", "MongoDB", "Mapbox GL"],
        bullets: [
            "Role-based auth for guest and host dashboards",
            "Mapbox GL for geolocation-based listing search",
            "Server-side validation + multi-image upload handling"
        ],
        desc: "TrekStay is an end-to-end booking platform with role-based permissions, geolocation search, listing reviews, and clean MVC structure.",
        highlights: [
            "Role-based authentication & authorization protecting guest and host dashboards.",
            "Integrated Mapbox GL API for dynamic spatial listing visualization.",
            "Session authentication, strict server-side validation, and multi-image payload processing."
        ],
        repo: "https://github.com/yash-pouranik/trekStay",
        live: "https://trekstay.onrender.com/"
    },
    {
        slug: "pandey-dhudh-bhandar",
        title: "Pandey Ledger",
        year: "2025",
        category: "Real-world Utility",
        tagline: "Digital Credit Ledger & Settlement System",
        stats: "Node.js · MongoDB · Production Local Business App",
        badge: "Real-world Utility",
        stack: ["Node.js", "MongoDB", "Express"],
        bullets: [
            "Digitizes pen-and-paper udhaar (credit) registers",
            "Real-time balance calculations per customer",
            "Actively deployed for a real local business"
        ],
        desc: "Pandey Ledger is a custom financial utility application created for a local business to digitize pen-and-paper credit registers (udhaar).",
        highlights: [
            "Automated daily transaction logging with real-time balance calculations.",
            "Detailed customer credit histories simplifying monthly balance settlements.",
            "Deployed and actively utilized by a local business owner."
        ],
        repo: "https://github.com/yash-pouranik/PandeyDhudhBhandar",
        live: "https://pandeydudhbhandar.bitbros.in/"
    }
];

const articles = [
    {
        title: "Building Kite: A Guardrailed DevSecOps Copilot on the Switch Protocol",
        url: "https://medium.com/@yashpouranik124/building-kite-a-guardrailed-devsecops-copilot-on-the-switch-protocol-460ccedeb964",
        date: "Nov 7, 2026",
        readTime: "14 min read",
        tag: "DevSecOps & AI",
        description: "A technical deep dive into building a human-in-the-loop security assistant connecting Discord to Switch Protocol, inspecting live Kubernetes clusters with cryptographic plan verification."
    },
    {
        title: "Why Telegram is Spending Crores for a New Web Domain Called .gram",
        url: "https://medium.com/@yashpouranik124/why-telegram-is-spending-crores-for-a-new-web-domain-called-gram-e6dd888f9302",
        date: "Aug 20, 2026",
        readTime: "4 min read",
        tag: "Tech Strategy",
        description: "An analysis of Telegram's strategic application to ICANN for the '.gram' TLD and how registry ownership prevents platform DNS disruptions."
    },
    {
        title: "From No-Backend to First Login: Supabase vs. urBackend",
        url: "https://medium.com/@yashpouranik124/supabase-vs-urbackend-0f61fa8528a4",
        date: "Aug 3, 2026",
        readTime: "8 min read",
        tag: "Backend Architecture",
        description: "Comparing Supabase and urBackend when moving from a client-only static app to secure multi-tenant data persistence, auth, and storage."
    },
    {
        title: "I Had Zero Idea What RLS Was, So I Built It for MongoDB",
        url: "https://medium.com/@yashpouranik124/i-had-zero-idea-what-rls-was-so-i-built-it-for-mongodb-9f1e11eeba8a",
        date: "Jun 24, 2026",
        readTime: "8 min read",
        tag: "System Design",
        description: "A deep dive into row-level security primitives and how I implemented custom RLS filters directly inside MongoDB queries for urBackend."
    },
    {
        title: "We Needed Soft Delete in Our Open-Source BaaS",
        url: "https://medium.com/@yashpouranik124/we-needed-soft-delete-in-our-open-source-baas-0659a5ba2e2f",
        date: "Jun 5, 2026",
        readTime: "6 min read",
        tag: "Data Architecture",
        description: "Why hard deletion breaks relational integrity in BaaS environments, and how we implemented recoverable soft-deletes without polluting queries."
    },
    {
        title: "Implementing a Redis-Backed Login Lockout System in Node.js",
        url: "https://medium.com/@yashpouranik124/implementing-a-redis-backed-login-lockout-system-in-node-js-76f6b342452d",
        date: "May 25, 2026",
        readTime: "3 min read",
        tag: "Security & Caching",
        description: "How to safeguard authentication routes against brute-force attacks using Redis sliding-window rate limiting and temporary lockouts."
    },
    {
        title: "Stop Guessing API Bugs: How I Built Git for API Interactions",
        url: "https://medium.com/@yashpouranik124/stop-guessing-api-bugs-how-i-built-git-for-api-interactions-14a29d3bb428",
        date: "Mar 16, 2026",
        readTime: "18 min read",
        tag: "Developer Tooling",
        description: "The architectural design story behind Kiroo — capturing deterministic API traffic snapshots for seamless debugging replays."
    },
    {
        title: "urBackend — v0.2.0 — The Dynamic Infrastructure Update",
        url: "https://medium.com/@yashpouranik124/urbackend-v0-2-0-the-dynamic-infrastructure-update-66cb3d037900",
        date: "Mar 11, 2026",
        readTime: "3 min read",
        tag: "Release & Infra",
        description: "Introducing BYO (Bring Your Own) database, storage, and email infrastructure with encrypted credential management in urBackend v0.2.0."
    },
    {
        title: "Introducing errlocal v0.3.0: From Static Hints to Interactive Auto-Fixing",
        url: "https://medium.com/@yashpouranik124/introducing-errlocal-v0-3-0-from-static-hints-to-interactive-auto-fixing-97d742b8eee6",
        date: "Feb 21, 2026",
        readTime: "4 min read",
        tag: "Developer Tooling",
        description: "Moving beyond progressive static error hints to interactive, code-aware auto-fixing directly inside the terminal."
    },
    {
        title: "errlocal(V0.1.2) — AI‑Powered, Localized Debugging for the Command Line",
        url: "https://medium.com/@yashpouranik124/errlocal-v0-1-2-ai-powered-localized-debugging-for-the-command-line-a6975789f762",
        date: "Feb 20, 2026",
        readTime: "5 min read",
        tag: "Developer Tooling",
        description: "How errlocal parses terminal stack traces and uses Groq LLM + Lingo.dev to deliver localized, step-by-step debugging guidance."
    }
];

const videos = [
    {
        id: "kJiW5vHZOQM",
        title: "My First App Lasted 3 Days. So I Built a Voice Khata for a Dairy Shop.",
        description: "How a form-based credit ledger for Pandey Doodh Bhandar lasted 3 days — and why rebuilding it as a voice-first khata solved the real workflow.",
        url: "https://youtu.be/kJiW5vHZOQM",
        date: "Nov 2026",
        duration: "2:58"
    },
    {
        id: "IGbrkjlOiR0",
        title: "A Dairy Shopkeeper Asked for a Voice-First Khata | Pandey Doodh Bhandar",
        description: "Walkthrough of the voice-first credit ledger built for a local Indore dairy shopkeeper (#DeployWithEmbarko).",
        url: "https://youtu.be/IGbrkjlOiR0",
        date: "Nov 2026",
        duration: "1:59"
    },
    {
        id: "B9QOnqwWjek",
        title: "Kite: A Guardrailed DevSecOps Copilot on Switch Protocol",
        description: "Live demo of Kite — inspecting Kubernetes clusters via Discord with cryptographic tool-layer plan verification and dual-track remediations.",
        url: "https://youtu.be/B9QOnqwWjek",
        date: "Nov 2026",
        duration: "2:19"
    },
    {
        id: "r6e58UXxfVY",
        title: "VYNN – Team MCP Gateway on Kubernetes (Helm, OAuth 2.1, K3s)",
        description: "Full architecture & live demo of Vynn Team MCP Gateway: Kubernetes K3s deployment, Helm charts, OAuth 2.1 PKCE, RBAC, and multi-provider agent studio.",
        url: "https://youtu.be/r6e58UXxfVY",
        date: "Oct 2026",
        duration: "19:33"
    },
    {
        id: "EuZ__rt31bc",
        title: "Privacy Print - Demo",
        description: "Product demonstration of Privacy Print.",
        url: "https://youtu.be/EuZ__rt31bc",
        date: "Sep 2026",
        duration: "1:34"
    },
    {
        id: "17KfXosIttE",
        title: "CyberTrace - Demo",
        description: "Live walkthrough of CyberTrace (cybertrace.urbackend.in).",
        url: "https://youtu.be/17KfXosIttE",
        date: "Sep 2026",
        duration: "1:42"
    },
    {
        id: "c3VIaiM4ks8",
        title: "AssetFlow - Asset Management System",
        description: "Demo of AssetFlow, an end-to-end asset management system.",
        url: "https://youtu.be/c3VIaiM4ks8",
        date: "Jul 2026",
        duration: "3:13"
    },
    {
        id: "OKY3gWdeg4k",
        title: "Stop Guessing API Bugs: How I Built “Git” for API Interactions | kiroo",
        description: "Deep dive explaining the core concept of Kiroo — deterministic API recording, inspection, and replay logs directly in development.",
        url: "https://youtu.be/OKY3gWdeg4k?si=Yi3kFtGYJ0_wVfmU",
        date: "Mar 2026",
        duration: "4:15"
    },
    {
        id: "BxfQUFHwpLk",
        title: "AI CLI that FIXES your code in the terminal! (errlocal v0.3.0 Demo)",
        description: "A comprehensive demo of Errlocal CLI parsing raw terminal stack traces and streaming AI-suggested error fixes in real time.",
        url: "https://youtu.be/BxfQUFHwpLk?si=jMPhC3fG6_a9VsGD",
        date: "Feb 2026",
        duration: "1:42"
    }
];

// Videos route
app.get("/videos", (req, res) => {
    res.render("videos", {
        title: "Videos & Demos — Yash Pouranik",
        description: "Watch video demos, walk-throughs, and technical breakdowns of urBackend, Errlocal, and Kiroo.",
        canonical: "https://yashpouranik.urbackend.in/videos",
        activePage: "videos",
        videos: videos
    });
});

// Root route
app.get('/', async (req, res) => {
    try {
        const count = await trackVisit();
        res.render("index", {
            title: "Yash Pouranik | Backend & AI Engineer",
            description: "Building AI-powered systems, MCP gateways, and multi-tenant backend infrastructure.",
            canonical: "https://yashpouranik.urbackend.in/",
            activePage: "home",
            featuredProjects: projects.slice(0, 4), // Top 4 Backend & AI projects
            featuredArticles: articles.slice(0, 4),
            visitNumber: ordinalSuffix(count)
        });
    } catch (err) {
        console.error('Visit counter error:', err);
        res.render("index", {
            title: "Yash Pouranik | Backend & AI Engineer",
            description: "Building AI-powered systems, MCP gateways, and multi-tenant backend infrastructure.",
            canonical: "https://yashpouranik.urbackend.in/",
            activePage: "home",
            featuredProjects: projects.slice(0, 4),
            featuredArticles: articles.slice(0, 4),
            visitNumber: '1st'
        });
    }
});

// About route
app.get("/about", (req, res) => {
    res.render("about", {
        title: "About — Yash Pouranik | Backend Engineer",
        description: "Learn about Yash Pouranik — computer science student, open-source maintainer, and backend engineer building distributed systems and developer tooling.",
        canonical: "https://yashpouranik.urbackend.in/about",
        activePage: "about"
    });
});

// Projects route
app.get("/projects", (req, res) => {
    res.render("projects", {
        title: "Projects — Yash Pouranik | Backend Engineer",
        description: "Explore backend infrastructure, developer CLI tools, SDKs, and high-traffic web applications built by Yash Pouranik.",
        canonical: "https://yashpouranik.urbackend.in/projects",
        activePage: "projects",
        projects: projects
    });
});

// Articles route
app.get("/articles", (req, res) => {
    res.render("articles", {
        title: "Articles & Engineering Logs — Yash Pouranik",
        description: "Technical write-ups by Yash Pouranik on Row-Level Security, Redis caching, soft-deletes, and API replay systems.",
        canonical: "https://yashpouranik.urbackend.in/articles",
        activePage: "articles",
        articles: articles
    });
});

// Devlog route
app.get("/urbackend/devlog", (req, res) => {
    res.render("devlog", {
        title: "urBackend Engineering Log — Yash Pouranik",
        description: "Detailed devlog entries covering query optimization, Redis auth caching, database connection pooling, and latency reductions.",
        canonical: "https://yashpouranik.urbackend.in/urbackend/devlog",
        activePage: "devlog",
        entries: devlogData
    });
});

// Project detail route
app.get("/projects/:slug", (req, res) => {
    const project = projects.find(p => p.slug === req.params.slug);
    if (project) {
        res.render("project-detail", {
            title: `${project.title} — Yash Pouranik`,
            description: `${project.title}: ${project.tagline}. ${project.desc.substring(0, 140)}...`,
            canonical: `https://yashpouranik.urbackend.in/projects/${project.slug}`,
            activePage: "projects",
            project: project
        });
    } else {
        res.redirect("/projects");
    }
});

// 404 Handler
app.use((req, res) => {
    res.status(404).render("index", {
        title: "404 - Page Not Found — Yash Pouranik",
        description: "The page you are looking for does not exist.",
        canonical: "https://yashpouranik.urbackend.in/",
        activePage: "",
        featuredProjects: projects.slice(0, 4),
        featuredArticles: articles,
        visitNumber: '1st'
    });
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
    console.log(`Server listening on port ${port}`);
});
