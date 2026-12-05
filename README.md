# BAIhubnet

A unified AI workspace: one React app with roughly 190 "labs" (AI tools, agent consoles, content generators, developer utilities), served by a single Express backend that calls Google Gemini and stores user data in Firestore.

Originally built in Google AI Studio: https://ai.studio/apps/92fe6d9f-31e2-45b0-817c-954ea2b30715

## Requirements

- Node.js 20 or newer
- A Gemini API key (required for any AI feature)
- A Firebase project with Firestore and Google sign-in enabled (the database is required; see `firebase-applet-config.json`)
- Optional: an ElevenLabs API key for higher-quality text-to-speech (falls back to Gemini TTS)

## Setup

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3000
```

Environment variables (see `.env.example`):

| Variable | Used by | Required |
| --- | --- | --- |
| `GEMINI_API_KEY` | All AI routes (`server.ts`) | Yes, for AI features |
| `ELEVENLABS_API_KEY` | `/api/elevenlabs/*` | No |
| `VITE_FIREBASE_*` | Firebase client (sign-in, Firestore) | Yes, for sign-in and saved data |

Check what the server sees at `GET /api/health`. It reports whether Gemini and ElevenLabs are configured and never returns secrets.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Runs the Express server with Vite middleware (hot reload) on port 3000 |
| `npm run build` | Builds the frontend to `dist/` and bundles the server to `dist/server.cjs` |
| `npm start` | Runs the production build (`node dist/server.cjs`) |
| `npm run lint` | ESLint over the project |
| `npx tsc --noEmit` | TypeScript type check |

## Architecture

- **Frontend** (`src/`): React 18, TypeScript, Vite, Tailwind CSS, Framer Motion, Recharts, lucide-react icons.
  - `src/data/modules.ts` defines the sidebar. `src/App.tsx` maps each view id to a component.
  - `src/views/` holds the labs; `src/components/` holds shared pieces; `src/data/` holds the content they render.
  - Each lab renders inside an error boundary (`src/components/ErrorBoundary.tsx`), so one failing lab does not take down the app.
- **Backend** (`server.ts`): a single Express app. JSON bodies up to 25 MB. Unknown `/api` routes return a JSON 404, and malformed JSON returns a JSON 400.
- **AI**: Google Gemini through `@google/genai` and LangChain, plus Gemini grounding with Google Search on research routes.
- **Data and auth**: Firebase Auth (Google sign-in, optional) and Firestore. Firestore rules are in `firestore.rules`. By default they deny everything except `roadmap_progress/{userId}`, which the owner can read and write.

## API routes

All routes accept and return JSON unless noted.

- **Health:** `GET /api/health`
- **Chat and reasoning:** `/api/agent`, `/api/kimi/chat`, `/api/neural/think`, `/api/neural/ground`, `/api/neural/generate`, `/api/explain`
- **Content generation:** `/api/generate-ad-copy`, `/api/gamma/generate`, `/api/comic/generate`, `/api/genspark-research`, `/api/last30days/research`, `/api/aimastery/suggestions`
- **Media:** `GET /api/elevenlabs/voices`, `/api/elevenlabs/tts` (returns audio), `/api/kling/generate`, `/api/openmontage/pipeline`, `/api/openmontage/generate`
- **Agents and orchestration:** `/api/vertex/agent` (accepts base64 attachments), `/api/vertex/execute`, `/api/vertex/orchestrate`, `/api/zerotouch/queue`, `/api/zerotouch/process`, `/api/notebook/process`
- **GitHub tools:** `/api/github/extract-tools`, `/api/github/execute-tool`
- **Memory:** `/api/memory/save`, `/api/memory/get` (stored in `users/{userId}/memories`)

## Known limitations

- **Simulated outputs.** Several features generate text in the style of a tool rather than calling that tool's service. This includes Kling video generation, GitHub tool execution (a simulated terminal log), and the OpenMontage video pipeline (which returns a fixed demo video). The "Kimi" and "Gamma" labs are Gemini-backed personas, not calls to those services.
- **Memory endpoints trust the request body.** `/api/memory/*` takes `userId` from the request without verifying a signed-in user. Anyone who knows an ID can read or write that user's memories. Fixing this needs server-side identity checks.
- **Client-side Firestore from the server.** The server uses the Firebase client SDK without a signed-in user, so Firestore rules that deny unauthenticated access will reject its writes. Confirm against your deployed rules.
- **No automated tests.** `security_spec.md` describes Firestore rule tests that have not been written.
- **Type and lint debt.** About 77 pre-existing TypeScript errors and a few `any` types remain. Run `npx tsc --noEmit` to see them.

## Deploying

`npm run build` then `npm start` serves the app and API on port 3000. Set the environment variables in your host. Make sure the host can reach the Gemini API and Firebase.
