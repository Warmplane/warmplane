# UI Architecture & Agent Guidelines (`ui/AGENTS.md`)

> **Purpose:** This file defines the frontend stack, design system, build workflow, and rules for AI agents modifying the Warmplane web UI.

---

## 🎨 Tech Stack & Architecture

- **Runtime & Bundler:** TypeScript + [Bun](https://bun.sh) (`bun build ./src/main.ts --outfile=./dist/bundle.js --minify`).
- **Styling Paradigm:** **Vanilla CSS & Custom Properties only**.
  - **🚫 NO Tailwind CSS:** Do NOT use Tailwind utility classes (e.g. `p-5`, `bg-gray-900`, `flex`, `space-y-4`). Tailwind is NOT installed.
  - **Single HTML Distribution:** [`ui/build.ts`](file://./ui/build.ts) inlines CSS and JS into a standalone `ui/dist/index.html` bundled into the Rust daemon binary via `include_str!`.

---

## 📐 Design Tokens & CSS Classes (`ui/src/styles/theme.css`)

Always use the established design tokens and CSS utility classes:

### CSS Custom Properties
| Variable | Value / Purpose |
| :--- | :--- |
| `var(--bg-app)` | Application background (`#0c0d10`) |
| `var(--surface)` | Dark surface (`#13151a`) |
| `var(--surface-card)` | Bento card surface (`#181b22`) |
| `var(--surface-hover)` | Hover card background (`#1f232c`) |
| `var(--border)` | Default border (`#262b36`) |
| `var(--border-subtle)` | Subtle border (`#1c202a`) |
| `var(--amber-300)` / `var(--amber-400)` / `var(--amber-500)` | Warmplane amber branding & accents |
| `var(--green-400)` | Success / connected state |
| `var(--red-400)` | Danger / denied / rejected state |
| `var(--cyan-400)` | Info / transport / server accents |
| `var(--text-main)` / `var(--text-muted)` / `var(--text-dim)` | Typography color hierarchy |
| `var(--ff-sans)` / `var(--ff-mono)` | System Sans / JetBrains & Monospace fonts |

### Reusable UI Classes
- `.bento-grid`, `.bento-card`, `.col-3`, `.col-4`, `.col-6`, `.col-12`
- `.btn`, `.btn-primary`, `.btn-ghost`, `.btn-danger`
- `.brand-badge`
- `.form-group`, `.form-label`, `.form-input`, `.form-textarea`
- `.modal-backdrop`, `.modal-box`, `.modal-header`, `.modal-title`

---

## ⚙️ State Machines & State Hygiene

Avoid introducing **implicit state machines** (scattered booleans, parallel nullable fields, or mode inferred from DOM attributes/text):

- **Model phases explicitly:** Represent multi-step workflows, forms, and async lifecycles with TypeScript discriminated unions so impossible states are unrepresentable at compile time.
- **Use shared primitives (`ui/src/machine.ts`):**
  - Use `AsyncState<T>` for loading/ready/error lifecycles instead of separate `*Loading` + `*Error` + `*Ready` flags.
  - Use `RequestGate` to discard stale out-of-order async responses instead of ad-hoc integer counters.
- **Single modal source of truth:** Route all modals through the `ActiveModal` union in `ui/src/state.ts` and `openModal()` / `closeModals()`. Do not toggle `.modal-backdrop.active` directly or add standalone modal booleans.
- **Never encode mode in the DOM:** Do not infer `create` vs `edit` or prior selection state from `input.disabled`, `dataset.*`, hidden inputs, or button/header `textContent`.
- **Protect focus & batch updates:** Combine related `store.setState(...)` calls into a single patch (or `store.batch()`). Do not trigger full `#app-main` `innerHTML` re-renders on every keystroke or periodic timer tick.

---

## 🛠️ Build & Recompilation Workflow

Whenever changes are made to files in `ui/`:

Use the **exact** Bun version pinned in `ui/package.json` (`packageManager`, currently `1.5.0`) and `.github/workflows/ci.yml` (`bun-version`). Do not use a different Bun version when committing `ui/dist/index.html` — minifier output changes across Bun versions and CI enforces byte-for-byte reproducibility via `git diff --exit-code ui/dist/index.html`. If upgrading Bun locally, update `packageManager`, `.github/workflows/ci.yml`, `.github/workflows/release-artifacts.yml`, and this file together, then rebuild and commit `ui/dist/`.

1. **Typecheck & Rebuild UI Bundle:**
   ```bash
   cd ui && bun install --frozen-lockfile && bun run typecheck && bun run build && cd ..
   ```
   (Note: `bun run build` already runs `bun build` and `bun run ./build.ts`.)
2. **Verify Bundle Sync (matches CI):**
   ```bash
   git status --short ui/dist/index.html
   ```
   Commit the updated `ui/dist/index.html` (and `ui/dist/bundle.js`) so `git diff --exit-code ui/dist/index.html` exits 0 after a clean `bun run build`.
3. **Recompile Rust Daemon:**
   The Rust binary embeds `ui/dist/index.html` at compile time. Rebuild to test:
   ```bash
   cargo build
   ```
