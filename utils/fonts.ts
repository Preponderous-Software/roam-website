// The theme's font stacks. Inter (body) and Space Grotesk (headings) are
// self-hosted (public/fonts/, @font-face in styles/fonts.css) with
// font-display: swap, so text first paints in a local font and re-flows when
// the web font arrives. Each stack therefore names, right after the web font, a
// metric-matched fallback declared in styles/fonts.css: Arial (or its metric
// twin Liberation Sans) scaled to the web font's own measurements, so the swap
// barely moves anything.
export const BODY_FALLBACK_FAMILY = 'Inter Fallback';
export const HEADING_FALLBACK_FAMILY = 'Space Grotesk Fallback';

export const BODY_FONT_STACK =
    `"Inter", "${BODY_FALLBACK_FAMILY}", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`;
export const HEADING_FONT_STACK = `"Space Grotesk", "${HEADING_FALLBACK_FAMILY}", system-ui, sans-serif`;

// Preloaded in pages/_document.tsx, so the files arrive alongside the CSS
// rather than after it has been parsed.
export const FONT_PRELOADS = ['/fonts/inter-latin-v20.woff2', '/fonts/space-grotesk-latin-v22.woff2'];
