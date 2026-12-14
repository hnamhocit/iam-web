"use client";

import { ChevronRight } from "lucide-react";
import Link from "next/link";

const ENDPOINTS = [
  {
    method: "GET",
    path: "/oauth/authorize",
    title: "Giao diện Ủy quyền SSO",
    desc: "Chuyển hướng trình duyệt tới cổng xác thực với app_id và code_challenge PKCE.",
    params: "app_id, redirect_uri, response_type, code_challenge",
  },
  {
    method: "POST",
    path: "/oauth/token",
    title: "Trao đổi Authorization Code",
    desc: "Xác thực SHA-256 của code_verifier và cấp phát JWT Access Token.",
    params: "grant_type, code, app_id, code_verifier, redirect_uri",
  },
  {
    method: "GET",
    path: "/oauth/userinfo",
    title: "Truy vấn Hồ sơ & Quyền hạn",
    desc: "Gửi Bearer token và X-App-Id để nhận hồ sơ OIDC cùng roles và permissions.",
    params: "Authorization: Bearer <token>, X-App-Id",
  },
  {
    method: "GET",
    path: "/oauth/logout",
    title: "Đăng xuất Tập trung (OIDC)",
    desc: "Đăng xuất RP-Initiated đồng bộ và chuyển hướng về redirect_url an toàn.",
    params: "post_logout_redirect_uri, redirect_url",
  },
];

export function LandingEndpoints() {
  return (
    <section
      id="endpoints"
      className="scroll-mt-16 w-full max-w-6xl mx-auto px-4 sm:px-6 py-20 sm:py-24 border-t border-border"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
        <div className="space-y-2 max-w-xl">
          <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-foreground leading-[1.12]">
            4 Endpoints Chuẩn REST.
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            Tuân thủ hoàn toàn đặc tả OAuth 2.0 (RFC 6749) và OpenID Connect
            Core. Tương thích ngay với mọi thư viện HTTP tiêu chuẩn.
          </p>
        </div>

        <Link
          href="/developers"
          className="inline-flex items-center gap-1 text-sm font-normal text-primary hover:underline underline-offset-4 shrink-0"
        >
          <span>Xem thông số đầy đủ</span>
          <ChevronRight className="h-4 w-4" />
        </Link>
      </div>

      {/* Crisp Flat Architectural List */}
      <div className="divide-y divide-border border-y border-border">
        {ENDPOINTS.map((ep) => (
          <div
            key={ep.path}
            className="py-6 grid grid-cols-1 md:grid-cols-[90px_220px_1fr] gap-3 md:gap-6 items-baseline"
          >
            <span className="font-mono text-xs font-medium text-muted-foreground">
              {ep.method}
            </span>

            <span className="font-mono text-sm font-semibold text-foreground">
              {ep.path}
            </span>

            <div className="space-y-1">
              <p className="text-sm font-medium text-foreground">{ep.title}</p>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                {ep.desc}
              </p>
              <p className="font-mono text-xs text-muted-foreground/80 pt-1">
                {ep.params}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
