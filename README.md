<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# Genesis of Machine Cognition — Autonomous Agent Skill Registry A modular, full-stack 

**Agent Skill Registry & Authoring Studio** built with React, TypeScript, Vite, Express (`tsx`), and Firebase/Firestore. Designed to store, validate, and dynamically invoke structured agent capabilities (`SKILL.md` specifications) with deterministic runtime tool bindings. * 

**Live AI Studio Prototype:** [View in Google AI Studio](https://ai.studio/apps/cf7d8c68-3d56-4be3-9582-2d8d0481bcfc)
---
## Core Architecture Unlike static prompt libraries, this registry treats agent skills as versioned, executable contracts: 
1. **Authoring Studio & Studio Alchemist Taxonomy:** 
Provides a structured UI for drafting, categorizing, and auditing skill metadata, domain triggers, and reference documentation (`write-skill.SKILL.md`). 
2. **Executable Runtime Bindings (`isExecutable`):** 
Separates declarative knowledge skills from active tool invocations by enforcing explicit input parameters and output return schemas before agent execution. 
3. **Named Firestore Persistence:**
Targets the dedicated Firestore database instance (`ai-studio-cf7d8c68-3d56-4be3-9582-2d8d0481bcfc` under GCP project `gen-lang-client-0573899362`) with Firebase App Check (reCAPTCHA Enterprise) and OAuth authentication. 
4. **Full-Stack Dev & Proxy Server (`server.ts`):** Runs a unified Node/Express backend via `tsx` alongside Vite on port `3000` to keep Gemini API keys server-side and prevent client exposure.
---
## Tech Stack * 
**Frontend:** 
React, TypeScript, Vite, Three.js / WebGL (cognitive & neural visualization modules) * **Backend & Runtime:** Node.js, Express, `tsx`, Gemini Developer API * 
**Database & Security:** Google Cloud Firestore (Named DB), Firebase Auth, Firebase App Check (reCAPTCHA Enterprise) * 
**Package Management:** `pnpm` 
---
## Local Development Setup
### Prerequisites * **Node.js** (v20+ recommended) * 
**pnpm** (`npm install -g pnpm`) * A valid 
**Gemini API Key** and Firebase project credentials 
### 1. Install Dependencies
```bash
pnpm install
```

### 2. Configure Environment Variables

Create a `.env.local` file in the project root (gitignored — never commit secrets):

```env
GEMINI_API_KEY=your_gemini_api_key_here
```

(Firebase client settings in `src/config/firebaseConfig.ts` target project `gen-lang-client-0573899362` and named Firestore database `ai-studio-cf7d8c68-3d56-4be3-9582-2d8d0481bcfc`.)

### 3. Start the Server

```bash
pnpm dev
```

The Express API server and Vite frontend launch on `http://localhost:3000`.

---

## What the Firebase API Means in This App

If you are inspecting the Firebase API settings (`src/config/firebaseConfig.ts` and `src/services/firebase.ts`), here is what each piece actually does:

- **Cloud Firestore (`skills` & `agent_memories`):** Stores your versioned `SKILL.md` registry entries and persistent 768-D vector agent memories across sessions.
- **Firebase Authentication:** Identifies signed-in users and admins so Firestore Security Rules (`firestore.rules`) can enforce who is allowed to read, create, edit, or delete records.
- **Firebase Cloud Storage:** Stores executable skill bundles under `/skills/{skillId}/`.
- **Firebase Web API Key (`apiKey`) vs. Private Secrets:** The browser Firebase `apiKey` only identifies which Firebase project the client talks to; security is enforced by `firestore.rules` and Firebase Auth. Private server credentials (`GEMINI_API_KEY`, `serviceAccountKey.json`, `client_secret*.json`, `.env*`) stay server-side only and are excluded via `.gitignore`.

---

## How Agent Memory Works

Gemini models themselves are **stateless** — there is no hidden internal memory store inside the model between requests. Instead, this app provides persistent memory externally:

1. **Write Memory (`agent_memories` collection):** Saving a `semantic`, `episodic`, or `procedural` memory via `src/services/agentMemoryRepository.ts` converts the text into a 768-dimensional embedding (`/api/embed`, with a deterministic local fallback) and stores both the text and vector in Cloud Firestore.
2. **Recall Memory (Vector Search):** When an agent needs prior context, the query is embedded and matched against stored memories using cosine similarity (`src/services/vectorSearch.ts`).
3. **Inject into Context:** The top matching memories are passed into the request sent to Gemini so the model can reason over remembered facts, history, and procedures.

---

## Troubleshooting & Moving Files

If you move, rename, or edit files and the applet stops loading, run the built-in zero-dependency health checker:

```bash
node scripts/checkWorkspace.mjs
# or, when package.json is valid:
npm run doctor
```

It checks for broken `package.json` syntax and missing/moved root files (`index.html`, `server.ts`, `vite.config.ts`, `tsconfig.json`, `src/main.tsx`, `src/App.tsx`, `src/config/firebaseConfig.ts`, `src/services/firebase.ts`) and prints exact step-by-step fix instructions.

---

## Roadmap & Research Extensions

- [ ] 768-D Vector Semantic Routing: Index `SKILL.md` embeddings in Firestore for autonomous nearest-neighbor skill discovery at runtime.
- [ ] Granular Firestore Security Rules: Enforce allowlist and role-based write guards across public vs. private skill namespaces.
- [ ] Cold-Archive Sync: Automated JSON/Markdown snapshot backups to Google Drive.