# Development Rules

- Preserve the existing Next.js App Router, React, TypeScript, Gemini, and InsForge architecture unless a task explicitly requires a change.
- Inspect nearby implementations and existing project guidance before adding new routes, components, clients, or utilities.
- Prefer the simplest maintainable implementation; reuse existing components and utilities and avoid unnecessary dependencies, abstractions, and duplicate code.
- Preserve existing behavior unless the requested change requires otherwise. Keep changes scoped and do not modify unrelated files.
- Keep secrets out of client-side code, documentation, and version control. Use environment variables; do not expose the InsForge admin key.
- Validate untrusted input at the server boundary and handle expected failures with clear, appropriate responses.
- Run relevant lint, build, or test checks after code changes. Do not claim a check passed unless it was actually run; note unavailable checks.
- For documentation, describe verified repository behavior and label external or unverified configuration as unknown.
