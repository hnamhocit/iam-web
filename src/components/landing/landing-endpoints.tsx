"use client";

import { ChevronRight } from "lucide-react";
import Link from "next/link";

const ENDPOINTS = [
  {
    method: "GET",
    path: "/oauth/authorize",
    title: "Giao diện Ủy quyền SSO",
    desc: "Chuyển hướng trình duyệt tới cổng xác thực PKCE S256, hỗ trợ prompt=select_account và lưu consent.",
    params: "client_id, redirect_uri, response_type=code, code_challenge, prompt",
  },
  {
    method: "POST",
    path: "/oauth/token",
    title: "Cấp & Xoay vòng Token",
    desc: "Đổi authorization_code lấy access_token + refresh_token, hoặc xoay vòng với grant_type=refresh_token.",
    params: "grant_type, code | refresh_token, client_id, code_verifier",
  },
  {
    method: "POST",
    path: "/oauth/revoke",
    title: "Thu hồi Refresh Token (RFC 7009)",
    desc: "Vô hiệu hóa refresh_token tức thì và ghi nhận audit log bảo mật.",
    params: "token, client_id",
  },
  {
    method: "GET",
    path: "/oauth/userinfo",
    title: "Truy vấn Hồ sơ & Quyền hạn RBAC",
    desc: "Gửi Bearer token và X-App-Id để nhận hồ sơ OIDC cùng roles và permissions theo từng ứng dụng.",
    params: "Authorization: Bearer <token>, X-App-Id",
  },
  {
    method: "GET",
    path: "/oauth/logout",
    title: "Đăng xuất Tập trung (OIDC)",
    desc: "Đăng xuất RP-Initiated đồng bộ phiên SSO và chuyển hướng về post_logout_redirect_uri an toàn.",
    params: "post_logout_redirect_uri",
  },
];

export function LandingEndpoints() {
  return (
    <section
      id="endpoints"
      className="scroll-mt-16 w-full max-w-6xl mx-auto px-4 sm:px-6 py-20 sm:py-24"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
        <div className="space-y-2 max-w-xl">
          <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-foreground leading-[1.12]">
            5 Endpoints Chuẩn OAuth 2.0.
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
