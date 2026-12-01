import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "VNTEZ IAM — Unified Identity & OAuth 2.0 Platform",
    short_name: "VNTEZ IAM",
    description:
      "Cổng định danh và xác thực tập trung cho toàn bộ hệ sinh thái kỹ thuật số VNTEZ.",
    start_url: "/",
    display: "standalone",
    background_color: "#FAFAFA",
    theme_color: "#E5484D",
    categories: ["utilities", "security", "developer"],
    icons: [
      {
        src: "/favicon.svg?v=2",
        sizes: "any",
        type: "image/svg+xml",
      },
      {
        src: "/apple-touch-icon.png?v=2",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
