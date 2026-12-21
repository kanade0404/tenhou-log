/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  output: 'standalone',
  // Next.js 15's built-in lint still passes ESLint 8 CLI options (useEslintrc,
  // extensions), which ESLint 10 rejects. Lint runs via `yarn lint` instead.
  eslint: {
    ignoreDuringBuilds: true,
  },
}

module.exports = nextConfig
