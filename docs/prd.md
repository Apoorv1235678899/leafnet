# Product Requirements

## Purpose and users

LeafNet is an AI-assisted plant-leaf diagnosis experience for plant owners and gardeners. It analyzes a submitted image and presents possible conditions and care guidance. The UI cautions that image quality affects accuracy; results should be treated as guidance, not a confirmed expert diagnosis.

## Implemented features

- Landing page describing the image-analysis workflow.
- Single-image selection by file picker or drag and drop, local preview/removal, and photo-taking tips.
- JPEG, PNG, WebP, and HEIC uploads up to 10 MB, with server-side MIME and size checks.
- Gemini-generated primary diagnosis, confidence, severity, visual observations, alternative possibilities, treatment guidance, and diagnostic notes.
- Diagnosis result page with pending, complete, and unavailable/error states; pending results refresh every three seconds.
- History page showing completed diagnoses from the latest 20 records.
- Share control that copies the current result URL.

## Core workflow

1. Start a diagnosis from the home or navigation screen.
2. Select one plant image and review its preview and capture guidance.
3. Submit the image for storage and AI analysis.
4. View the result and its uncertainty, alternatives, observations, and treatment suggestions.
5. Reopen a completed result from history or copy its URL.

## Functional requirements

- The upload flow must require an image and reject unsupported MIME types and files larger than 10 MB on the server.
- A successful upload creates a pending diagnosis record before analysis begins.
- A successful analysis updates that record with structured output and a complete status; a failed analysis attempts to mark it as error.
- Result and history screens must communicate unavailable, pending, empty, and completed states.
- The product must not present model output as certainty; the current prompt requests calibrated confidence and alternative possibilities.

## UI and usability requirements

- Provide a responsive navigation path to diagnosis and history.
- Show selected-image preview, removal, file size feedback, and photo tips before submission.
- Show progress while upload and analysis run, then display a readable diagnosis with confidence and severity.
- Make the difference between the primary result and alternatives visible; treatment guidance has first-line and severe-case tabs.

## Error and edge-case handling

- Missing file, disallowed MIME type, and oversized file are rejected; the UI reports oversize selection and request failures.
- Upload or analysis errors are surfaced on the upload page. Result records in error or rows that cannot be fetched show a retry path.
- Pending results refresh periodically. History query failures currently fall through to the same empty state as no completed records, so users cannot distinguish service failure from an empty history.
- HEIC is accepted by upload validation but is relabeled as JPEG before Gemini receives it; successful HEIC analysis is not verified.

## Limitations and opportunities

**Verified current limitations:** there is no app-level authentication or per-user data scoping in the inspected code; effective InsForge authorization is unknown. Only one image is submitted per diagnosis. The result page imports `SourceNote`, whose current implementation renders photo tips rather than source citations. The loading step text names Claude although the implementation uses Gemini. The README lists Express.js, which is not present in the package dependencies or app routes.

**Potential future work:** decide and implement account ownership if private per-user records are required; verify InsForge RLS and storage policies; either support HEIC correctly or remove it from accepted types; show verifiable citations or accurately label the result note; improve the history service-error state; and add focused automated tests. These are opportunities, not claims that external services are misconfigured.
