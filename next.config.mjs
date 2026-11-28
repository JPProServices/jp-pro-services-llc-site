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
      // Unconfirmed roofing types: temporary redirects until the client confirms they offer them.
      ...["/commercial-roofing", "/flat-roofing", "/tile-slate", "/metal-roofing"].map((source) => ({
        source,
        destination: "/roofing-gutters",
        permanent: false,
      })),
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
