// What a page of this site may load. REPORT ONLY: a browser blocks nothing and only
// notes in its console what the policy would have stopped. No report address is
// set, so nothing about a visitor is sent anywhere. The other security headers are
// set by the server in front of the site. Styles are inline because MUI writes them so.
const CONTENT_POLICY = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "font-src 'self'",
  "img-src 'self' data:",
  "media-src 'self'",
  "connect-src 'self'",
  "frame-src 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join('; ')

const contentPolicyHeaders = {
  source: '/:path*',
  headers: [{ key: 'Content-Security-Policy-Report-Only', value: CONTENT_POLICY }],
}

// The font files carry their upstream version in the name (styles/fonts.css), so
// a changed font is a new address: safe to keep for a year.
const fontCacheHeaders = {
  source: '/fonts/:path*',
  headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // `next dev` runs its own code with eval, which the policy rightly dislikes.
  async headers() {
    return process.env.NODE_ENV === 'development' ? [fontCacheHeaders] : [fontCacheHeaders, contentPolicyHeaders]
  },
  // GET /version.json answers with the version this build was made from
  // (pages/api/version.ts), so a deploy can be verified by the version it
  // reports. GET /sitemap.xml is built by pages/api/sitemap.ts from the page
  // list in utils/site.ts; public/robots.txt points crawlers at it.
  async rewrites() {
    return [
      { source: '/version.json', destination: '/api/version' },
      { source: '/sitemap.xml', destination: '/api/sitemap' },
    ]
  },
}

module.exports = nextConfig
