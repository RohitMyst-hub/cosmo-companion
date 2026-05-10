/** @type {import('next').NextConfig} */
const nextConfig = {
  allowedDevOrigins: ["10.5.62.84"],
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
