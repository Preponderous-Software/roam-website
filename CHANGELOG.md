# Changelog

All notable changes to the Roam website are documented here.

## [Unreleased]

## [0.4.1] - 2026-12-24

### Added

- A content security policy, in report-only form: it lists what a page may load and blocks nothing yet. No reports are sent.

### Changed

- The fonts are served by the site itself instead of Google Fonts, so a visit makes no request to Google.

## [0.4.0] - 2026-12-23

### Added

- The site keeps its own visit statistics (footfall): no cookies, no third party, and a lasting browser ID only after a yes. The privacy text says what is and is not recorded.

### Fixed

- The "No install" label and the footer's portfolio line are dark enough, or light enough, to read in light mode.

### Changed

- On a phone the top bar is one row instead of three: the Home button is left to the wordmark, which already links home, and the buttons sit closer together.

## [0.3.9] - 2026-11-19

### Fixed

- Usage reporting stays off once it is turned off. `USAGE_REPORTING_ENABLED` now keeps page-view reporting on only when unset or an on-value (`true`, `on`, `yes`, `1`); any other value, such as empty, `disabled` or a typo, turns it off, where only `false`, `0`, `no` and `off` did before. The vendored trace client (`utils/trace-client.ts`) moves from 0.4.0 to 0.5.0, which does the same for `TRACE_USAGE_REPORTING` (anything but empty or an on-value is off) and `DO_NOT_TRACK` (anything but empty, `0`, `false`, `off` or `no` is off), and treats an environment it cannot read as an opt-out.
- `CHANGELOG.md` still listed 0.3.8's change (filing 0.3.7's entries under `[0.3.7]`) under `[Unreleased]` after 0.3.8 was released on 2026-11-16. It is now filed under `[0.3.8]`.

## [0.3.8] - 2026-11-16

### Fixed

- `CHANGELOG.md` still listed 0.3.7's changes (the corrected source comments and the home and download page copy) under `[Unreleased]` after 0.3.7 was released on 2026-11-07. They are now filed under `[0.3.7]`.

## [0.3.7] - 2026-11-07

### Fixed

- `CHANGELOG.md` still listed 0.3.6's changes under `[Unreleased]` after 0.3.6 was released on 2026-11-05. They are now filed under `[0.3.6]`.
- The comment in `components/BottomBar.tsx` said the game's release version is shown on the download cards, but the cards show no version. It is on the `Latest` chip in `components/DownloadSection.tsx`, and the comment now says so.
- The comment at the top of `utils/usage-reporting.ts` said only `middleware.ts` imports the module, but `utils/page-view-reporting.ts` imports it too. It now says the module is only reached from `middleware.ts`.
- The "How to play" panel's Desktop mode said "Download a build above", but the panel is also on the home page, which has no download grid above it. "Download a build" is now a link to `/download`.
- The home page's "Two ways to play" card left out the browser, which the "How to play" panel and the hero both offer. It is now "Three ways to play" and names it.
- The download page's description said "build from source on Linux", but the Linux card says "Run from source" and there is no build step. The description now says "run from source".

## [0.3.6] - 2026-11-05

### Fixed

- `CHANGELOG.md` still listed 0.3.5's changes (the hero's video loop, the diptych share card and the `PLAY_3D_URL` docs fix) under `[Unreleased]` after 0.3.5 was released on 2026-10-30. They are now filed under `[0.3.5]`.
- `CONFIG.md`'s "Off-site links" section called the footer's danielstephenson.dev link the one link not in `utils/site.ts`, but `components/WorldDiptych.tsx` also writes its roam-usd and Strata credit links inline. The section now names all three.
- `CONFIG.md` and the comment on `SITE_ORIGIN` in `utils/site.ts` said `public/robots.txt` is built from `SITE_ORIGIN`, but it is a static file that repeats the origin by hand. Both now say so.
- `CONFIG.md` said `public/sprites/*.png` are used in the hero strip, but `components/SpriteStrip.tsx` shows 15 of the 16 and leaves out `grass.png`. It now says which.
- `README.md`'s home page screenshots were captured before 0.3.4 added the 2D / 3D pair under the hero's buttons, and the capture note did not say the pair is missing from them. It now does.
- The comment in `scripts/hero/og-card.json`, and the line in `scripts/hero/render_hero.py` that writes it, named `Components/Seo.tsx`, a path that does not exist. Both now name `components/Seo.tsx`.

## [0.3.5] - 2026-10-30

### Changed

- The home page hero's 3D day-and-night loop is now a short muted video, `public/hero/roam-3d.webm` (VP9, 253 KB) with `public/hero/roam-3d.mp4` (H.264, 238 KB) as the fallback, in place of the 1.03 MB `roam-3d.gif`, which is removed. It is encoded from the same 36 frames, now at the still's 640 × 640 rather than 420 × 420, by `scripts/hero/render_hero.py`. The rules for when it plays are unchanged: only after the page has loaded and the hero is on screen, never for visitors who prefer reduced motion or save data (they get no video element at all), and with a pause button that now holds the current frame. The still is the video's poster.
- The share image is now `public/og-roam-2d-3d.png`, a 1200×630 card cut from the home page's 2D / 3D diptych: the same Roam world drawn by Roam's own 2D renderer beside its 3D render by [Strata](https://github.com/Preponderous-Software/strata) 0.6.0, with the title, tagline, address and a Strata credit in a band below. It replaces the seeded-island card (`public/og-image.png` and `og-card/`), which showed no Roam world. It is made by `scripts/hero/render_hero.py --card` in the same run as the hero, and `scripts/hero/og-card.json` records its alt text and SHA-256, which `__tests__/Seo.test.tsx` checks. It has a new file name, so scrapers that cached the old card fetch the new one.

### Fixed

- `CONFIG.md`'s "Off-site links" section named every URL constant in `utils/site.ts` and where it is shown except `PLAY_3D_URL` (`/play?view=3d`), which `components/WorldDiptych.tsx` links to. It now names it too.

## [0.3.4] - 2026-10-28

### Added

- The home page's hero shows one Roam world side by side in 2D and in 3D, under the buttons (`components/WorldDiptych.tsx`). The 2D half is drawn by Roam's own room renderer; the 3D half is roam-usd's export of the same world rendered by Strata 0.6.0, with a link to the in-browser 3D view at `/play?view=3d`. Both are pre-rendered files in `public/hero/`, made by `scripts/hero/render_hero.py`. The 3D half is a still until the page has loaded and it is on screen, then a day-and-night loop that can be paused; visitors who prefer reduced motion or save data keep the still.

### Changed

- The share image is now `public/og-image.png`, a 1200×630 card of a blocky island rendered in 3D with [Strata](https://github.com/Preponderous-Software/strata), with the title over it. It replaces the 600×600 `screenshots/house.png`, which `summary_large_image` cropped. `components/Seo.tsx` also emits `og:image:type`, `og:image:width`, `og:image:height`, `og:image:alt` and `twitter:image:alt`. The card is drawn from `og-card/card.json` by community-site-kit's `tools/og-card` and is pre-rendered, so nothing 3D runs on the site.

## [0.3.3] - 2026-10-25

### Fixed

- `README.md` and `CONFIG.md` said only `USAGE_REPORTING_ENABLED=false` turns usage reporting off, but `utils/usage-reporting.ts` also accepts `0`, `no` and `off`, case-insensitively and with surrounding space ignored. Both now list every accepted value.
- `README.md` said the usage-reporting status line is logged "with a key set", but `startupLine()` in `utils/usage-reporting.ts` also logs it without a key whenever an opt-out switch is set; it is skipped only when the missing key is the reason reporting is off. The README and the function's comment now say so.
- `README.md`'s "What's on it" now lists `/version.json` and `/sitemap.xml`, and `CONFIG.md` says that an unknown feature-card `icon` key renders the `public` icon.
- `README.md`'s "What's on it" described the download page as platform cards only, but `pages/download.tsx` also renders an "Or play in browser" link to `/play` and the "How to play" panel. The entry now lists all three.

## [0.3.2] - 2026-10-20

### Changed

- The download buttons now point at Roam 0.13.0 (`LATEST_VERSION` in `utils/site.ts`): the Windows installer, Windows portable zip and macOS disk image all resolve to the 0.13.0 release assets.

## [0.3.1] - 2026-10-14

### Fixed

- `CONFIG.md`'s "Off-site links" section said the issues URLs live in `utils/site.ts`, but the footer's "Report a Bug" link was built inline in `BottomBar.tsx`, and the `ISSUES_URL`/`NEW_ISSUE_URL` that were there (for the game's repo) were used nowhere. The link is now `SITE_NEW_ISSUE_URL` in `utils/site.ts`; the unused `ORG_URL`, `ISSUES_URL`, `NEW_ISSUE_URL` and `LATEST_RELEASE_URL` are removed; and the section names each URL constant and where it is shown.

## [0.3.0] - 2026-10-07

### Added

- Search and share metadata at the production origin `https://roam.preponderous.org` (`SITE_ORIGIN` in `utils/site.ts`, a constant so no build can advertise localhost): the home and download pages carry `<link rel="canonical">` and `og:url`; `og:image`/`twitter:image` are now absolute URLs; `public/robots.txt` allows all crawlers and names the sitemap; `GET /sitemap.xml` (`pages/api/sitemap.ts`, reached through a rewrite) lists `/`, `/download` and the in-browser build at `/play` from `SITEMAP_PATHS`. Error pages emit no canonical link.

## [0.2.0] - 2026-10-04

### Added

- `GET /version.json` answers `{"version": "<version>"}` with the `version` field of `package.json` as it stood when the site was built (`pages/api/version.ts`, bundled at build time and reached through a rewrite in `next.config.js`), sent with `Cache-Control: no-store`, so a deploy can be verified by the version it reports. It needs no login and is outside the page-view middleware's matcher.
- "Play in browser" links to the now-live in-browser (Pyodide) build of Roam at `/play`: a button in
  the home hero, one under the download page's intro, and one in the "How to play" panel, whose
  browser mode no longer reads "Planned" and instead says what is true of it (runs in the browser via
  WebAssembly, first load downloads the game, saves live in that browser).
- The footer links back to [danielstephenson.dev](https://danielstephenson.dev)
  ("More by Daniel Stephenson → danielstephenson.dev").
- Page views are reported to [trace](https://trace.danielstephenson.dev) as the program
  `roam-website`: one `page-view` event per HTML page served, tagged with the path and the site version
  only, sent server-side from `middleware.ts` (trace decision 0002). Crawlers, monitors,
  prefetches, assets and 404s are skipped; nothing about the visitor is sent. The key is read from
  `USAGE_REPORTING_KEY` only, and reporting is off without it, with `USAGE_REPORTING_ENABLED=false`,
  `TRACE_USAGE_REPORTING=off` or `DO_NOT_TRACK=1`. The client is `trace-client.ts` 0.1.0 vendored
  unmodified from `Stephenson-Software/trace-client-js`.

### Changed

- `utils/trace-client.ts` is re-vendored unmodified from `Stephenson-Software/trace-client-js` 0.4.0 (tag `0.4.0`, commit 1b4d0fb). Every page view now carries a random installation ID for the server as the tag `install`, so trace can count installations rather than events: `TRACE_INSTALL_ID` when set, otherwise the client's `installIdFile` option pointed at `$XDG_DATA_HOME/roam-website/trace-install-id` (or `~/.local/share/...`). The report runs in the Edge runtime, which has no `node:fs`, so without `TRACE_INSTALL_ID` the ID lasts for the server process. The opt-outs stop it: a disabled client never makes, reads or writes one. `next build` now prints the client's expected "Node.js API is used (process.getBuiltinModule)" Edge warning; the client guards the call.
- `utils/trace-client.ts` is re-vendored unmodified from `Stephenson-Software/trace-client-js`
  0.3.0, which requires the program version when the client is constructed and tags every event
  with it. `utils/usage-reporting.ts` passes the site version from `package.json` (`"unknown"` if
  blank, so building the client never throws), and `pageViewTags()` no longer adds `version` itself;
  a `page-view` still carries exactly `page` and `version`.

- `utils/trace-client.ts` is re-vendored unmodified from `Stephenson-Software/trace-client-js`
  0.2.0 (tag `0.2.0`, commit 69b494b), which checks `TRACE_USAGE_REPORTING` / `DO_NOT_TRACK` itself
  and exposes `disabledReason`. `utils/usage-reporting.ts` now uses the client's
  `TraceClient.environmentOptsOut` for that check instead of its own copy, and hands the client the
  same two values explicitly so it never falls back to `process.env`; the switches, their order and
  the logged reasons are unchanged.

- Upgraded the framework from Next.js 12.2.2 to 14.2.35, with React 18.3.1, TypeScript 5.4.5 and
  the matching ESLint/type packages. The site stays on the `pages/` router and no source file
  needed changing — nothing here imports `next/link`, so the Next 13 nested-anchor break does not
  apply. `swcMinify: false` was dropped from `next.config.js` (SWC minification has been the
  default since Next 13), and `engines.node` now records Next 14.2's floor of 18.17.

### Fixed

- `CONFIG.md`'s "Off-site links" section left out `PLAY_URL`, the `/play` path that the three
  "Play in browser" links use, and did not mention the footer's danielstephenson.dev link, which
  is written into `BottomBar.tsx` instead of `utils/site.ts`. The section now covers both.
- `README.md`'s usage-reporting section gave `/about` as an example of a reported path, but the
  site has no `/about` page — it would render the 404 and not be reported. The example is now
  `/download`, one of the routes in `PAGE_ROUTES`.

## [0.2.0-SNAPSHOT-8-8-2026] – 2026-08-08

### Changed
- roam-website is now developed AI-first. Day-to-day feature work, grooming, review and maintenance run through AI agents working directly against this repository, with the maintainers setting direction and approving what lands. The version bump marks that change in how the project is built — it is not a break in behaviour, configuration or stored data, and existing installations can upgrade in place. Released as `0.2.0-SNAPSHOT-8-8-2026`: the AI-first line has not yet been verified in live operation, and the dated snapshot designation stays until it has.

### Added

- Footer: a "Discord" link to the Preponderous community server, wired to the `DISCORD_URL`
  constant that already existed in `utils/site.ts` but was never rendered anywhere on the site.

### Fixed

- `CONFIG.md` no longer claims every download card links to the full releases page — that link
  lives on the `Latest: v<version>` chip and on the Linux card, not on the Windows or macOS cards.
- "How to play" panel: the browser-play mode no longer links to a nonexistent `/play` page or
  claims to be "Live" — it now reads "Planned", matching the roadmap framing already used in this
  file and in `README.md`.

## [0.1.0] - 2026-06-21

### Added

- Initial Roam website, built as a sibling of preponderous-dot-org and dansplugins-dot-com
  (Next.js 12 + MUI 5 + TypeScript, shared theme and dark/light color-mode toggle).
- Home page: hero with the game's sprite art, a data-driven feature grid, a screenshot
  showcase, and a "how to play" panel covering desktop, terminal (text) mode, and a flagged
  browser-play follow-up.
- Download page: platform cards linking to the latest GitHub release assets (Windows installer
  and portable zip, macOS `.dmg`, run-from-source for Linux), driven by a single
  `LATEST_VERSION` constant.
- Styled 404 / 500 pages, SEO/Open Graph metadata, and the game icon as favicon.
- Vitest unit + component tests, ESLint, Dockerfile, compose file, and CI workflow.
