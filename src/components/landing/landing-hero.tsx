"use client";

import { ArrowRight, Code2, Lock, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const PROTOCOL_STEPS = [
  {
    step: "01",
    title: "PKCE Authorize",
    detail: "Sinh code_challenge (S256) & state chống CSRF",
  },
  {
    step: "02",
    title: "Token Exchange",
    detail: "Đổi authorization code lấy JWT Access Token",
  },
  {
    step: "03",
    title: "Verify Local JWKS",
    detail: "Xác thực chữ ký RS256 qua /.well-known/jwks.json",
  },
  {
    step: "04",
    title: "Single Sign-Out",
    detail: "Thu hồi phiên đồng bộ trên toàn bộ hệ sinh thái",
  },
];

export function LandingHero() {
  return (
    <section className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 sm:pt-24 pb-16 sm:pb-20 overflow-hidden">
      {/* Subtle Ambient Glow */}
      <div className="pointer-events-none absolute -top-28 left-1/2 -translate-x-1/2 h-[380px] w-[680px] rounded-full bg-primary/10 blur-[140px] dark:bg-primary/15" />

      {/* Subtle Dot Grid */}
      <div
        className="pointer-events-none absolute inset-0 text-border opacity-55 dark:opacity-25 [mask-image:linear-gradient(to_bottom,black_10%,black_45%,transparent_80%)]"
        style={{
          backgroundImage:
            "radial-gradient(currentColor 1.2px, transparent 1.2px)",
          backgroundSize: "28px 28px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-3xl text-center space-y-6">
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-3.5 py-1 text-xs font-mono text-muted-foreground shadow-xs">
          <ShieldCheck className="h-3.5 w-3.5 text-primary" />
          <span>OAuth 2.0 PKCE · OpenID Connect · RS256 JWKS</span>
        </div>

        <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-foreground leading-[1.08]">
          Xác thực một chạm cho{" "}
          <span className="text-primary">hệ sinh thái VNTEZ.</span>
        </h1>

        <p className="mx-auto max-w-2xl text-base sm:text-lg text-muted-foreground leading-relaxed font-sans">
          Nền tảng Single Sign-On chuẩn RFC 7636 &amp; OIDC. Tích hợp nhanh với
          SDK hoặc gọi trực tiếp REST API với khả năng verify JWT local qua
          JWKS.
        </p>

        {/* Clear Primary / Secondary CTA Hierarchy */}
        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <Button
            size="lg"
            asChild
            className="rounded-xl gap-2 text-sm sm:text-base font-semibold px-6 h-11 cursor-pointer shadow-sm"
          >
            <Link href="/developers">
              <Code2 className="h-4 w-4" />
              <span>Tài liệu Developers</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>

          <Button
            variant="outline"
            size="lg"
            asChild
            className="rounded-xl gap-2 text-sm sm:text-base font-semibold px-6 h-11 cursor-pointer bg-card hover:bg-muted/60"
          >
            <Link href="/login">
              <Lock className="h-4 w-4 text-muted-foreground" />
              <span>Đăng nhập SSO</span>
            </Link>
          </Button>
        </div>
      </div>

      {/* Compact 4-Step Architecture Strip */}
      <div className="relative z-10 mt-14 sm:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {PROTOCOL_STEPS.map((item) => (
          <div
            key={item.step}
            className="rounded-2xl border border-border bg-card/90 p-5 space-y-2 shadow-xs"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-bold text-primary bg-primary/10 px-2 py-0.5 rounded-md">
                {item.step}
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            </div>
            <h3 className="font-display text-sm font-bold text-foreground">
              {item.title}
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              {item.detail}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
