# ej2-pdfviewer-react-samples

Repository for the **Essential JS 2 PDF Viewer React Sample Browser** — themed hash routes that demonstrate the Syncfusion `@syncfusion/ej2-react-pdfviewer` package.

- Build: `npm install` then `npx gulp build`.
- Dev server: `npx gulp serve` (binds to `0.0.0.0:3000`).
- Canonical preview target: `#/tailwind3/pdfviewer/default`.
- Remote: Gitea `essential-studio/ej2-pdfviewer-react-samples`, base branch `development`.

## Agent / automation control plane

All agent assets live under `.agent/`. The control plane is the source of truth — see:

- `.agent/AGENTS.md` — entry point and prime directives.
- `.agent/task-loop.md` — routing table for every request type.
- `.agent/PROJECT-STATE.md` — measured state (no "tests pass" claims; there is no test suite).
- `.agent/instructions.md` and `.agent/HARNESS.md` — harness contract and gate sequence.
- `.agent/skills/_catalog.md` — installed skills catalog.
- `.agent/workflows/publish.md` — publish / deploy / live preview workflow.

The root `AGENTS.md` and `CLAUDE.md` are pointer-only.

## Publish / deploy / live preview (opt-in)

When a user explicitly asks to **publish**, **deploy**, **preview**, **expose**, or **share a live link** for the sample browser, the agent must:

1. Route the request as `publish → workflows/publish.md`.
2. Invoke `.agent/skills/live-preview-tunnel/SKILL.md` end-to-end.
3. Rebuild via `npx gulp build`, start `npx gulp serve` in the background, health-check `curl http://localhost:3000/` → `200`.
4. Share the public URL only after the health check passes: `https://3000-${E2B_SANDBOX_ID}.e2b.app[/<route>]`.
5. Default preview target is the **Canonical PDF Viewer** sample at `#/tailwind3/pdfviewer/default`.

The publish flow is **not automatic** — the user must ask. The agent never shares `localhost`, `127.0.0.1`, port numbers, or sandbox file paths with the user. See `.agent/policies/publish-deployment.md` for the rules.

## Repository constraints

- Single package (not a monorepo). React 18 + TypeScript sample browser for Syncfusion PDF Viewer.
- Samples are `.tsx` files under `src/pdfviewer/` (plus `*-functional.tsx` pairs), registered in `src/pdfviewer/config.tsx` and the category entry in `src/common/sample-list.tsx`.
- No lock file is committed. `@syncfusion/*` versions are `*` — version alignment cannot be proven from package.json.
- No `scripts.install`, no lint script in package.json, no test suite. Lint command (user-confirmed, provided by `@syncfusion/ej2-documents-sample-helper`): `gulp es-lint-config; gulp es-lint`. Typecheck: `npx tsc --noEmit`. Build: `npm run build` (`gulp build`).
- Do not commit `dist/`, `public/`, `node_modules/`, generated `src/**/*.js`, or lock files produced only by a local install.
- No hardcoded Syncfusion license keys; do not suppress license banners.

## Repository for ej2-react-template

This is a Sample Browser repository. The `samples/` and `src/` folders contain sample registrations and components; configuration lives in `src/pdfviewer/config.tsx` and `src/common/sample-list.tsx`.
