"use client";

import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const PROTOCOL_STEPS = [
  {
    step: "01",
    title: "PKCE Authorize",
    detail: "Sinh code_challenge (S256) và state chống CSRF.",
  },
  {
    step: "02",
    title: "Token Exchange",
    detail: "Đổi authorization code lấy JWT Access Token.",
  },
  {
    step: "03",
    title: "Verify Local JWKS",
    detail: "Xác thực chữ ký RS256 qua /.well-known/jwks.json.",
  },
  {
    step: "04",
    title: "Single Sign-Out",
    detail: "Thu hồi phiên đồng bộ trên toàn hệ sinh thái.",
  },
];

export function LandingHero() {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 sm:px-6 pt-20 sm:pt-28 pb-20 sm:pb-24">
      <div className="mx-auto max-w-3xl text-center space-y-5">
        <p className="font-mono text-xs tracking-wide text-muted-foreground">
          OAuth 2.0 PKCE · OpenID Connect · RS256 JWKS
        </p>

        <h1 className="font-display text-4xl sm:text-6xl lg:text-[64px] font-semibold tracking-[-0.03em] text-foreground leading-[1.08]">
          Xác thực một chạm cho hệ sinh thái VNTEZ.
        </h1>

        <p className="mx-auto max-w-xl text-base sm:text-lg text-muted-foreground leading-relaxed font-normal">
          Nền tảng Single Sign-On chuẩn RFC 7636 &amp; OIDC. Tích hợp nhanh với
          SDK hoặc gọi trực tiếp REST API với khả năng verify JWT local qua
          JWKS.
        </p>

        <div className="pt-3 flex flex-wrap items-center justify-center gap-6">
          <Button
            size="lg"
            asChild
            className="rounded-full px-7 h-11 text-[15px] font-medium"
          >
            <Link href="/login">Đăng nhập SSO</Link>
          </Button>

          <Link
            href="/developers"
            className="inline-flex items-center gap-1 text-[15px] font-normal text-primary hover:underline underline-offset-4"
          >
            <span>Tài liệu Developers</span>
            <ChevronRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      {/* Flat 4-Step Grid */}
      <div className="mt-20 sm:mt-24 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-border rounded-2xl bg-card">
        {PROTOCOL_STEPS.map((item) => (
          <div key={item.step} className="p-6 sm:p-7 space-y-2.5">
            <span className="block font-display text-2xl font-semibold tracking-[-0.02em] text-muted-foreground/70 tabular-nums">
              {item.step}
            </span>
            <h3 className="font-display text-[15px] font-semibold tracking-[-0.01em] text-foreground">
              {item.title}
            </h3>
            <p className="text-[13px] text-muted-foreground leading-relaxed">
              {item.detail}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
