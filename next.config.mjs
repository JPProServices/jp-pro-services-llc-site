/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [65, 75],
  },
  async redirects() {
    return [
      // The Roofing & Gutters page replaces the old residential roofing page.
      { source: "/residential-roofing", destination: "/roofing-gutters", permanent: true },
      // They don't do tile or slate roofs.
      { source: "/tile-slate", destination: "/roofing-gutters", permanent: true },
      // Business-card QR code: give scans their own page so they can be counted.
      {
        source: "/",
        has: [{ type: "query", key: "utm_source", value: "qr" }],
        destination: "/welcome",
        permanent: false,
      },
    ];
  },
};
export default nextConfig;
