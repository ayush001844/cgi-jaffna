/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "www.cgijaffna.gov.in",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
