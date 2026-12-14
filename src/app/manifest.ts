import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "VNTEZ IAM — Unified Identity & OAuth 2.0 Platform",
    short_name: "VNTEZ IAM",
    description:
      "Cổng định danh và xác thực tập trung cho toàn bộ hệ sinh thái kỹ thuật số VNTEZ.",
    start_url: "/",
    display: "standalone",
    background_color: "#FFFFFF",
    theme_color: "#0071E3",
    categories: ["utilities", "security", "developer"],
    icons: [
      {
        src: "/icon-192.png?v=3",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/logo-512.png?v=3",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/apple-touch-icon.png?v=3",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
