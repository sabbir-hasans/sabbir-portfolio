const headers = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
];

export default {
  poweredByHeader: false,
  agentRules: false,
  serverExternalPackages: ['pg'],
  // Addresses from the earlier version of the site
  redirects: async () => [
    { source: '/certificates', destination: '/certifications', permanent: true },
    { source: '/contact', destination: '/#contact', permanent: true },
  ],
  headers: async () => [{ source: '/:path*', headers }],
};
