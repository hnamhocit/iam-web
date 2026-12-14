import type { Metadata, Viewport } from "next";
import {
  Inter,
  JetBrains_Mono,
  Manrope,
} from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { TopProgressBar } from "@/components/ui/top-progress-bar";
import { cn } from "@/lib/utils";

const inter = Inter({
  subsets: ["latin", "vietnamese"],
  variable: "--font-sans",
  display: "swap",
});

const manrope = Manrope({
  weight: ["500", "600", "700", "800"],
  subsets: ["latin", "vietnamese"],
  variable: "--font-display",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin", "vietnamese"],
  variable: "--font-mono",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL &&
  !process.env.NEXT_PUBLIC_SITE_URL.includes("localhost") &&
  !process.env.NEXT_PUBLIC_SITE_URL.includes("127.0.0.1")
    ? process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "")
    : process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "https://iam.vntez.com";

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FFFFFF" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  colorScheme: "dark light",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "VNTEZ IAM — Cổng Định Danh & Xác Thực SSO OAuth 2.0 PKCE",
    template: "%s | VNTEZ IAM",
  },
  description:
    "Cổng xác thực định danh tập trung SSO chuẩn quốc tế OAuth 2.0 & RFC 7636 PKCE trên hạ tầng Cloudflare Workers Edge. Tốc độ phản hồi <15ms, bảo mật đa lớp và tích hợp liền mạch cho toàn bộ hệ sinh thái VNTEZ.",
  applicationName: "VNTEZ IAM",
  authors: [{ name: "VNTEZ Cloud", url: "https://vntez.com" }],
  generator: "Next.js",
  keywords: [
    "VNTEZ IAM",
    "VNTEZ ID",
    "VNTEZ SSO",
    "Single Sign-On",
    "Identity Provider",
    "OAuth 2.0",
    "PKCE",
    "RFC 7636",
    "Xác thực tập trung",
    "Cloudflare Workers",
    "Bảo mật tài khoản",
    "VNTEZ Cloud",
  ],
  creator: "VNTEZ Cloud",
  publisher: "VNTEZ Cloud",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: siteUrl,
    languages: {
      "vi-VN": siteUrl,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.png?v=3", type: "image/png", sizes: "32x32" },
      { url: "/icon-192.png?v=3", type: "image/png", sizes: "192x192" },
    ],
    shortcut: "/favicon.ico?v=3",
    apple: [
      { url: "/apple-touch-icon.png?v=3", sizes: "180x180", type: "image/png" },
    ],
  },
  manifest: "/manifest.webmanifest",
  openGraph: {
    type: "website",
    locale: "vi_VN",
    alternateLocale: ["en_US"],
    url: siteUrl,
    siteName: "VNTEZ IAM",
    title: "VNTEZ IAM — Cổng Định Danh & Xác Thực SSO OAuth 2.0 PKCE",
    description:
      "Cổng xác thực định danh tập trung SSO chuẩn quốc tế OAuth 2.0 & RFC 7636 PKCE trên hạ tầng Cloudflare Workers Edge cho toàn bộ hệ sinh thái VNTEZ.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "VNTEZ IAM — Unified Identity & OAuth 2.0 Platform",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "VNTEZ IAM — Cổng Định Danh & Xác Thực SSO OAuth 2.0 PKCE",
    description:
      "Cổng xác thực định danh tập trung SSO chuẩn quốc tế OAuth 2.0 & RFC 7636 PKCE trên hạ tầng Cloudflare Workers Edge.",
    images: ["/opengraph-image"],
    creator: "@vntezcloud",
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  category: "authentication",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "VNTEZ Cloud",
      url: siteUrl,
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/logo.png`,
      },
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "VNTEZ IAM",
      description:
        "Unified Identity Provider & Single Sign-On for the VNTEZ Cloud ecosystem.",
      publisher: {
        "@id": `${siteUrl}/#organization`,
      },
      inLanguage: "vi-VN",
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="vi"
      className={cn(
        inter.variable,
        manrope.variable,
        jetbrainsMono.variable,
        "font-sans antialiased selection:bg-primary/20 selection:text-primary",
      )}
      suppressHydrationWarning
    >
      <head>
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </head>
      <body className="min-h-screen bg-background text-foreground antialiased font-sans">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <TopProgressBar />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
