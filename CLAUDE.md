# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Hard rule: never touch the source code

The owner writes this site by hand. The AI must NEVER create, edit, format, refactor or delete source code here, and must not hand over ready-to-paste implementations of it either. This holds even when a fix is a one-liner.

- **Off limits:** `*.html`, `css/`, `js/`, `assets/`, `robots.txt`, `sitemap.xml`, and any new page, style or script of the site.
- **Allowed:** `package.json` and `package-lock.json` (dependency updates, npm scripts), helper scripts in `scripts/`, dev tooling config the owner asks for (e.g. `vite.config.mjs`), and this file with its pointers (`AGENTS.md`, `GEMINI.md`).
- **Instead of editing:** explain the concept, point at `file:line`, link the docs (MDN, WCAG), report axe or lint findings, review what the owner wrote.
- If a request seems to need a source change, say so and describe the problem; the owner makes the change.
- Never run commands that rewrite source files (`prettier --write`, `eslint --fix`).

## Commands

- `npm start`: Vite dev server. It runs axe-core on every page through `vite-plugin-a11y`; violations are logged in the browser console, not the terminal.
- `npx vite build`: build to `dist/`. Only `index.html` is an entry point, so `design-system.html` is dev-only.
- `npx eslint js`: lint.
- There are no tests.

## Structure

Plain HTML, CSS and JS personal site (online CV plus journal), no framework. Browser support: 2023+.

- `css/theme.css` holds the design tokens (custom properties); `css/base.css` holds the element and component styles that use them. Every page loads theme first, then base.
- `design-system.html` is the living style guide: components are built and shown there first, then used in real pages. State classes such as `.is-hovered`, `.is-focused` and `.card-focus` exist to display a state there and mirror the real `:hover` / `:focus-visible` rules.
- Shape buttons with `transform: skewX()`, never `clip-path`, because `clip-path` cuts off the focus outline.
- `out/` is git-ignored and local only. `out/kh-persona-design-v1.md` is the design spec and scope: pages, breakpoints, tokens, accessibility rules, SEO / ATS / print requirements. `out/site-assets/` and `out/portrait/` hold the generated images.
- Project tracking (tasks, milestones, log) lives in the owner's Obsidian note `1. Projects/2026-11 Create Blog.md`; use the `obsidian-project` skill.

## Other AI agents

Claude format is the source of truth; other agents point here. Run the `ai-agnostic-sync` skill after editing Claude config.
