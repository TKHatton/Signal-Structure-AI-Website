/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        // The standalone Signal Score session is retired; send it to the program.
        source: '/signal-score',
        destination: '/services',
        permanent: true,
      },
    ]
  },
  // Security headers for the public marketing site (M-4).
  // No CSP here on purpose: the marketing site loads third-party fonts/embeds
  // and a wrong CSP would break rendering. The dashboards (which hold data) set
  // a full CSP; this site gets the standard transport/sniff/clickjacking set.
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-XSS-Protection', value: '1; mode=block' },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload',
          },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
    ]
  },
}

module.exports = nextConfig
