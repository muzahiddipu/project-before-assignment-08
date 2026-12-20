<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Project shape

- Single Next.js 16 App Router app (not a monorepo). Routes live in `src/app/`; path alias `@/*` → `./src/*`.
- Next 16.4.6 / React 19.3 / Tailwind 4 — newer than your training data. Local docs: `node_modules/next/dist/docs/` (App Router under `01-app/`).

## Commands

- `npm run dev` — dev server (Turbopack), port 3000.
- `npm run build` — production build; also runs the TypeScript check. Strongest verification available.
- `npm run lint` — flat-config ESLint (`eslint.config.mjs`), invoked with no file args.
- **No test runner and no typecheck script.** Manual typecheck: `npx tsc --noEmit` — but it only passes once `.next/types` exists (run `next build` or `next dev` at least once); `src/app/layout.tsx` uses the generated global `LayoutProps<"/">` type.
- Known current failure: `npm run lint` exits 1 with `react-hooks/set-state-in-effect` errors in `src/hooks/use-mobile.ts`. Don't assume you caused it.

## next.config.ts — don't casually change

- `cacheComponents: true` enables the Next 16 cache-components model; it governs data caching/route rendering. Check the local docs before assuming default caching behavior.
- The Turbopack rule mapping `*.css` → `@tailwindcss/turbopack` is required for Tailwind to compile; removing it breaks all styling.
- `experimental.agentFeedback: true` makes `next dev` write and restore a second managed block in this file (feedback-reporting instructions). Commit `AGENTS.md` with your work.

## shadcn / UI

- ~70 shadcn components are vendored in `src/components/ui/` — they are project code to edit in place, not regenerated at build time.
- `components.json` uses the non-default style `base-nova`; styles/theme tokens live in `src/app/globals.css` (Tailwind 4 CSS-first — no `tailwind.config`).
- Add components with `npx shadcn add <component>` (CLI v4: `add`, `docs`; `diff` is deprecated).
- `cn` is the [`cn` npm package](https://github.com/shadcn-ui/cn), re-exported from `src/lib/utils.ts` — not the usual clsx + tailwind-merge snippet. Don't "fix" it.
