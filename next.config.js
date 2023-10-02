/** @type {import('next').NextConfig} */
const nextConfig = {
  
  reactStrictMode: true,
  
  swcMinify: true,
  output: 'export',
  images: {
    unoptimized: true
},
pageExtensions: ['mdx', 'md', 'jsx', 'js', 'tsx', 'ts'],



}

module.exports = nextConfig
