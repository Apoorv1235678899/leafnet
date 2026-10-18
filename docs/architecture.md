# Architecture

This document describes the checked-in application. InsForge project policies and the production hosting environment are external to this repository and have not been verified.

## Stack and structure

- Next.js 16.2.6 App Router, React 19.2.4, TypeScript 5, Tailwind CSS 4, and PostCSS.
- `@google/genai` calls Google Gemini; `@insforge/sdk` provides database and storage access. Geist fonts are loaded by the root layout. `lucide-react` is a dependency, though the inspected UI primarily uses inline SVGs.
- Node.js version is not pinned in the inspected files.

```text
app/
  page.tsx                 Landing page
  layout.tsx               Root layout, metadata, fonts, navbar
  globals.css              Tailwind import and global styles
  upload/page.tsx          Client-side upload and diagnosis workflow
  history/page.tsx         Recent completed diagnoses
  results/[id]/page.tsx    Diagnosis detail and status handling
  results/[id]/            Pending polling and share control
  api/upload/route.ts      Image validation, storage upload, pending row
  api/diagnose/route.ts    Fetch image, call Gemini, update row
components/               Navigation, upload UI, diagnosis/result displays
lib/
  gemini.ts                Gemini client and structured analysis
  insforge.ts              InsForge clients and data/storage functions
  types.ts                 Diagnosis and API TypeScript contracts
public/                    Static assets
```

## Application flow

1. The visitor chooses a single image on `/upload`; the upload zone previews it and rejects files over 10 MB in the browser.
2. `POST /api/upload` accepts an `image` multipart field, permits JPEG, PNG, WebP, and HEIC MIME types, and enforces a 10 MB maximum. It creates a UUID-based filename, uploads the bytes to the InsForge `plant-image` bucket, then inserts a `pending` row in `diagnoses` with the returned image URL and empty result fields.
3. The browser sends that URL and row ID to `POST /api/diagnose`. The route fetches the stored image, derives a MIME type from its URL extension, calls Gemini, and updates the row to `complete`. On failure it attempts to set the row status to `error` and returns an error response.
4. The browser navigates to `/results/[id]`. The server page loads the row; while it is pending, a client component refreshes the page every three seconds. Completed results show the diagnosis, severity, confidence, visual markers, alternatives, treatment steps, image, and a `SourceNote` component. The current `SourceNote.tsx` content is photo guidance, not citations.
5. `/history` queries the newest 20 diagnosis rows, then displays only rows with `complete` status. The page does not apply a user or owner filter.

## Main UI components

- `Navbar`, `PhotoGuide`, and `UploadZone` provide navigation, capture advice, file selection/drop, preview, and removal.
- `LoadingDiagnosis` shows the three upload/analyze/save progress steps.
- `DiagnosisCard`, `ConfidenceBar`, and `SeverityBadge` present primary result, confidence, and severity.
- `VisualMarkers`, `DifferentialList`, and `TreatmentPanel` render observations, alternatives, and first-line/severe-case advice.
- `ShareButton` copies the current result URL to the clipboard.

## Gemini integration

`lib/gemini.ts` creates a server-side `GoogleGenAI` client using `GEMINI_API_KEY`. It sends image data inline to model `gemini-3.6-flash`, requests JSON with a response schema, and parses the fields defined by `DiagnosisResult`. The prompt asks for a primary diagnosis, confidence, severity, visual markers, alternatives, treatment guidance, and diagnostic notes. Temporary errors matching 503, `UNAVAILABLE`, or “high demand” are retried up to three attempts with a five-second delay. Empty or invalid JSON responses fail the request.

The upload route accepts HEIC, but the Gemini helper only preserves JPEG, PNG, GIF, and WebP MIME types; other types are sent as JPEG. Whether a HEIC payload is accepted by the model after that relabeling is not verified.

## InsForge integration

`lib/insforge.ts` initializes an anon client and an admin client from environment variables. Database reads, inserts, and updates use the anon client against the `diagnoses` table. Image upload uses the admin client against the `plant-image` storage bucket and stores the resulting URL in the diagnosis row.

The database schema, row-level security rules, bucket visibility/download policy, retention policy, and deployed InsForge settings are not in this repository and were not inspected. `AGENTS.md` identifies the InsForge project, but that does not establish its effective policies.

## Authentication, configuration, and operations

No app-level sign-in, session, middleware, user ID, or ownership checks were found in the inspected application code. The API routes and history/result reads do not scope data to a user. Whether external InsForge policies restrict access is unknown.

The `.env.example` template names these variables; values are intentionally omitted here:

- `GEMINI_API_KEY`
- `INSFORGE_BASE_URL`
- `INSFORGE_ANON_KEY`
- `INSFORGE_API_KEY`

Local `.env*` files are ignored by Git, except `.env.example`. Do not expose the admin API key to browser code.

The package scripts provide `dev`, `build`, `start`, and `lint`. `next.config.ts` has no project-specific settings. No deployment target, container definition, CI workflow, or production hosting configuration was found, so the deployment architecture and runtime configuration are unknown. The API routes use `Buffer` and server-side SDK clients, so they require a compatible server runtime.

Upload validation failures return HTTP 400; caught route failures return HTTP 500. Route errors are logged server-side and error messages are also returned to the caller. History and result pages catch query errors; history displays its empty state on failure, while results display an unavailable state.
