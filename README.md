<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

Got it—since it's already pushed to GitHub (isaiah9238), keeping that stock AI Studio GHBanner README makes it look like a raw template export instead of a research-grade cognitive registry.

Here is a drop-in replacement for your README.md tailored for your AI research portfolio, documenting the actual architecture we built (named Firestore database, Studio Alchemist taxonomy, isExecutable runtime bindings, and tsx server.ts / pnpm stack):

# Genesis of Machine Cognition — Autonomous Agent Skill Registry A modular, full-stack **Agent Skill Registry & Authoring Studio** built with React, TypeScript, Vite, Express (`tsx`), and Firebase/Firestore. Designed to store, validate, and dynamically invoke structured agent capabilities (`SKILL.md` specifications) with deterministic runtime tool bindings. * **Live AI Studio Prototype:** [View in Google AI Studio](https://ai.studio/apps/cf7d8c68-3d56-4be3-9582-2d8d0481bcfc) --- ## Core Architecture Unlike static prompt libraries, this registry treats agent skills as versioned, executable contracts: 1. **Authoring Studio & Studio Alchemist Taxonomy:** Provides a structured UI for drafting, categorizing, and auditing skill metadata, domain triggers, and reference documentation (`write-skill.SKILL.md`). 2. **Executable Runtime Bindings (`isExecutable`):** Separates declarative knowledge skills from active tool invocations by enforcing explicit input parameters and output return schemas before agent execution. 3. **Named Firestore Persistence:** Targets the dedicated Firestore database instance (`ai-studio-cf7d8c68-3d56-4be3-9582-2d8d0481bcfc` under GCP project `gen-lang-client-0573899362`) with Firebase App Check (reCAPTCHA Enterprise) and OAuth authentication. 4. **Full-Stack Dev & Proxy Server (`server.ts`):** Runs a unified Node/Express backend via `tsx` alongside Vite on port `3000` to keep Gemini API keys server-side and prevent client exposure. --- ## Tech Stack * **Frontend:** React, TypeScript, Vite, Three.js / WebGL (cognitive & neural visualization modules) * **Backend & Runtime:** Node.js, Express, `tsx`, Gemini Developer API * **Database & Security:** Google Cloud Firestore (Named DB), Firebase Auth, Firebase App Check (reCAPTCHA Enterprise) * **Package Management:** `pnpm` --- ## Local Development Setup ### Prerequisites * **Node.js** (v20+ recommended) * **pnpm** (`npm install -g pnpm`) * A valid **Gemini API Key** and Firebase project credentials ### 1. Install Dependencies ```bash pnpm install 

2. Configure Environment Variables

Create a .env.local file in the project root (never commit this file to Git):

GEMINI_API_KEY=your_gemini_api_key_here 

(Ensure your Firebase config in src/services/firebase.ts points to project gen-lang-client-0573899362 and named database ai-studio-cf7d8c68-3d56-4be3-9582-2d8d0481bcfc.)

3. Start the Server

pnpm dev 

The server and Vite frontend will launch on http://localhost:3000.

Roadmap & Research Extensions

[ ] 768-D Vector Semantic Routing: Index SKILL.md embeddings (gemini-embedding-001) in Firestore for autonomous nearest-neighbor skill discovery at runtime.

[ ] Granular Firestore Security Rules: Enforce allow list and role-based write guards across public vs. private skill namespaces.

[ ] Cold-Archive Sync: Automated JSON/Markdown snapshot backups to Google Drive.

--- ### Quick Hygiene Check Before Committing the New README Since this is already on GitHub, make sure these two things are clean in the repo: 1. **`.env.local` is ignored:** Double-check your `.gitignore` includes `.env.local` and `*.env` so your Gemini API key never leaks into commit history. 2. **Code upgrades:** Do you want to tackle the **768-D vector semantic routing** or **Firestore `allow list` rules** next so you can check off items on that roadmap? 