/** @type {import('next').NextConfig} */

module.exports = {
  reactStrictMode: true,
  images: {
    // 90 for the travel photos; everything else keeps the default 75.
    qualities: [75, 90],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'pbs.twimg.com',
        port: '',
      },
    ],
  },
};
