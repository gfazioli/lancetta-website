# lancetta-website

Marketing, docs and download site for **Lancetta**, live at https://lancetta.app (`/download` redirects to the newest DMG).

## The thing to get right before anything else

**Nothing on this site may describe as shipped something the app does not do.** The app moves and nothing here fails when it does: before believing or editing any page, read `../Lancetta/AGENTS.md` and the app's `git log`, and grep for the claim, not the config key (claims live in prose: the FAQ and its JSON-LD mirror, the roadmap and the homepage strip, docs callouts).

An unshipped thing carries the `Next` badge **and** the future tense, never one without the other; change them together. `rg 'next:' components/HeroStage/HeroStage.tsx` says which hero section is unshipped today.

`config.app.*` is written by `../Lancetta/scripts/release.sh` off the built binary: never hand-edit it.

## The appcast is a contract with the app, and nothing enforces it

`public/appcast.xml` is the Sparkle feed every installed copy polls (`SUFeedURL` `https://lancetta.app/appcast.xml`; the EdDSA private key is the Keychain account `Lancetta`); `release.sh` prepends an `<item>` per release. **Never rename it, move it out of `public/`, or let a rewrite intercept it**: updates break for every install and nothing here fails.

## Figures

Every number on this site was measured, and the measurements live in `../agent-monitor-app-draft.md` in the workspace root (and, condensed, in `../Lancetta/AGENTS.md`). Do not round them, do not restate them from memory, and do not add a figure that is not in one of those two files. The figures in use and the measurement behind each: `.claude/reference/claims.md`, read before touching a number.

Anything read off a screenshot is **not** a claim and must not become one: the captures are of one developer's machine, so their token totals, plan names and percentages are illustration.

## Never broken

- **The site is light-only**: never add a dark branch or a scheme toggle.
- **Generated files are regenerated, never edited**: `theme/mantine.css`, every icon in
  `public/`, `app/opengraph-image.jpg` and the social preview.
- **Never publish the Processes pane, an agent's page in Settings, or the Maintenance
  pane off the app's fixture home**: each can carry the home directory, the user's name
  and their employer's repositories.
- **The home page never imports `PanelHint.tsx`, and a component on it brings no
  `.module.css` of its own**: each costs every page a render-blocking stylesheet.
- **Never hide served content until a script runs.**

## Tutorials in the docs

`<Tutorial n={N} />` puts a Lancetta Tutorial (the YouTube series, `components/Tutorial/tutorials.ts`) in the docs section that covers it: the poster and a Play pill until clicked, nothing from YouTube before that, a VideoObject in the served HTML. Films 01 to 05 have their subtitles burned into the picture (`burnedIn: true` in `tutorials.ts`), so for those the player starts with YouTube's own captions off (`TutorialPlayer`, as on findergit-website and netfox-website); the viewer's CC button still works. From 06 on the subtitles ship as files beside the video and the picture carries none (the author's rule, 2026-12-01): list the film without `burnedIn`, and YouTube's captions stay as the viewer has them.

- A film is listed on the day it goes out, with its YouTube id and its `published` time: a page that names a film not listed fails the build, and `Tutorial.test.tsx` fails a page that embeds one before that time (an early embed shows "Video unavailable").
- Sections: 01 `getting-started` (Install) · 02 `suggestions` (What a suggestion says) · 03 `the-menu` · 04 `the-notch` (Collapsed) · 05 `widgets` (Adding them) · 06 `the-window` (Usage, under the three cards) · 07 `maintenance` (under the pane's picture).
- Posters are `public/tutorials/lancetta-tutorial-NN.jpg`, 1280x720, the film's opening card, through ImageOptim.

## The docs engine

Since 2026-11-29 the docs run on the engine of `next-app-mantine-docs-template` (`Mantine/` workspace), not Nextra: `@next/mdx` with the content in `content/` and Nextra's `_meta` format, every piece of the interface a Mantine component. The template's `CLAUDE.md` says how it works. Removing Nextra removed `zod` (its only path) and `nextra-theme-docs`.

- **Copied from the template, byte for byte** (check with `diff -r` against it): `lib/docs/`, `lib/mdx/`, `components/shell/` (all but `DocsFooter`), `components/docs/`, `components/ColorSchemeControl/`, `components/Link/`, `app/docs/[[...slug]]/page.tsx`, `app/not-found.tsx`, `app/api/search/` (`route.server.ts`, `page-url.ts` and its test), and the MDX block of `next.config.mjs`. A fix there goes to the template first, then here and to findergit-website and netfox-website in the same work; never edit them for this site alone.
- **The site's own**: `mdx-components.tsx` (the engine's elements, plus `Kbd`, `Callout`, `Tutorial` without an import, and `img` = `DocsImage`), the rest of `next.config.mjs`, `components/MantineNavBar/` (the name the shell imports: it draws `MenuBarHeader`), `MantineFooter` under every page, docs included, `config/index.ts` (`docs`, `links`), `app/layout.tsx` (forced light, no banner), `app/global.css` (the header strip made transparent at the bar's 46px, the docs' heading faces, the active sidebar row).
- **The header is the menu bar, not a strip**: `app/global.css` sets AppShell's header to `--lan-bar-height` and takes its background and pointer events away, so the bar hangs from the top edge and the hero's wash runs behind it from y=0. Below 62em its hamburger opens the engine's sheet; from 62em to 75em, where the bar's menus are hidden and the sidebar is the desktop one, it drops the `app/_meta.tsx` links as a menu.
- **No `<main>` in a page**: the shell's `AppShell.Main` is every page's `main`.
- **Every Markdown picture is a `/public` path**, imported by the engine's `remark-static-images` and drawn by `DocsImage`: zoomable, a 2x capture at its size in points, with `sizes` for the engine's column (`docsSizes`). The first one on a page is eager and high priority (`remark-first-image-eager`), so a lead picture is plain Markdown. A layout change in `components/shell` changes that column: update `STRETCHES` with it.
- **Release notes** are compiled at build time with `marked` (`load-releases.ts`) and join the table of contents through `data-toc-entry`; the hook's runtime fallback loads the compiler only when the build could not reach GitHub.

## Read before you change

| Working on | Read first |
| :- | :- |
| Any copy: a page, the FAQ, the roadmap, the hero | `docs/content.md` |
| Styles, fonts, the palette, an icon | `docs/architecture.md` |
| A screenshot | `docs/screenshots.md` |
| Checking a page, filming motion, performance, the social preview | `docs/checking.md` |

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
