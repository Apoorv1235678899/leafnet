# Development Checklist

## Verified outstanding issues

- [ ] Replace the stale “Claude is reading the image” progress text; the analysis client uses Google Gemini.
- [ ] Correct `SourceNote.tsx`: it currently duplicates photo guidance, so the results page does not show source citations despite the README claim.
- [ ] Reconcile the README stack description: it lists Express.js and a generic AI API, while the checked-in app uses Next.js and Google Gemini.
- [ ] Resolve the HEIC mismatch: uploads accept HEIC, but the Gemini helper sends unsupported MIME values as JPEG. Confirm model behavior or add conversion/reject HEIC.

## Potential improvements

- [ ] Decide whether diagnoses should be private and user-scoped. No app-level authentication or ownership checks were found; verify InsForge RLS and bucket policies before drawing conclusions about effective access.
- [ ] Make history distinguish a backend read failure from a genuinely empty history.

## Testing and reliability

- [ ] Add focused automated tests for upload validation, Gemini response parsing/retry behavior, and diagnosis status transitions. No test/spec files or `test` package script were found.
- [ ] Add an integration check for the full upload-to-result flow against a configured test backend/model, if suitable test credentials and services are available.

## Documentation and deployment

- [ ] Document the actual production hosting target, required server runtime, and deployment procedure when known; no hosting or CI configuration was found in the repository.
- [ ] Record the InsForge schema, access policies, storage visibility, and data-retention behavior from the deployed backend when those settings can be verified.
