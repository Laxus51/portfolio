import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Source masters are already prepared at high fidelity — don't let the
    // runtime optimizer's default (75) quietly re-compress them again.
    qualities: [75, 90, 95, 100],
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
