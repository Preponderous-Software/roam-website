// Central place for the off-site URLs and the current release the download
// buttons point at. Bumping LATEST_VERSION here is all that's needed to make
// every direct download link target a new Roam release (see CONFIG.md).

export const REPO_URL = 'https://github.com/Preponderous-Software/roam';
export const SITE_REPO_URL = 'https://github.com/Preponderous-Software/roam-website';
// The footer's "Report a Bug" link: bugs in this website, not in the game.
export const SITE_NEW_ISSUE_URL = `${SITE_REPO_URL}/issues/new`;
export const RELEASES_URL = `${REPO_URL}/releases`;
export const DISCORD_URL = 'https://discord.gg/49J4RHQxhy';

// The in-browser (Pyodide) build of Roam. Served on this same host but outside
// this Next.js app, so it is linked as a plain same-tab path.
export const PLAY_URL = '/play';
// The same build with its opt-in 3D view (Roam's RFC 0017, off by default).
export const PLAY_3D_URL = `${PLAY_URL}?view=3d`;

// The production origin. Canonical links, og:url, absolute og:image URLs and the
// sitemap are all built from it; public/robots.txt is static and repeats it by
// hand. It is a constant rather than a build-time env var so a build made
// without one can never advertise localhost.
export const SITE_ORIGIN = 'https://roam.preponderous.org';

// Turns a site path (e.g. "/download") into an absolute production URL.
export const absoluteUrl = (path: string): string =>
    `${SITE_ORIGIN}${path.startsWith('/') ? path : `/${path}`}`;

// Every indexable page on this host, listed in /sitemap.xml. PLAY_URL is served
// by the separate in-browser build container on this same host, not by this
// app, but it is a page of the site so it belongs in the sitemap too.
export const SITEMAP_PATHS: readonly string[] = ['/', '/download', PLAY_URL, '/privacy'];

// The Roam release the prominent "Download" buttons resolve to. The game itself
// is versioned independently of this website; keep this in step with the latest
// published release tag at https://github.com/Preponderous-Software/roam/releases.
export const LATEST_VERSION = '0.13.0';

// GitHub serves a release's uploaded asset at this stable path. Asset names embed
// the version (e.g. Roam-0.13.0-Setup.exe), so the URL is built from both.
export const releaseAssetUrl = (version: string, filename: string): string =>
    `${REPO_URL}/releases/download/${version}/${filename}`;
