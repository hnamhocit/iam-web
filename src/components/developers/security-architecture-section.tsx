"use client";

import { KeyRound, Lock, ShieldAlert, ShieldCheck } from "lucide-react";

const SECURITY_PILLARS = [
  {
    icon: KeyRound,
    title: "1. PKCE S256 & Cryptographic Binding",
    badge: "RFC 7636",
    points: [
      "Client sinh code_verifier dài 43–128 ký tự thuộc tập [A-Za-z0-9._~-].",
      "Băm SHA-256 qua Web Crypto (crypto.subtle.digest) rồi encode base64url (bỏ padding '=') để tạo code_challenge dài 43 ký tự.",
      "Chỉ chấp nhận code_challenge_method = S256 (từ chối plain). Khi đổi token, server tự băm lại code_verifier để đối soát.",
    ],
  },
  {
    icon: ShieldAlert,
    title: "2. Atomic Single-Use Code & Chống Replay",
    badge: "Postgres RPC",
    points: [
      "Authorization code được ràng buộc chặt với (code, client_id, redirect_uri, user_id, code_challenge) và thời hạn ngắn (expires_at).",
      "Khi POST /oauth/token, hệ thống gọi RPC consume_oauth_code_v1 với row-level lock để đánh dấu used = true nguyên tử.",
      "Mọi nỗ lực dùng lại code hoặc race-condition song song đều bị từ chối với lỗi invalid_grant.",
    ],
  },
  {
    icon: Lock,
    title: "3. Redirect URI & Client Type Enforcement",
    badge: "Strict Match",
    points: [
      "So khớp chính xác tuyệt đối (exact-match); từ chối wildcard (*), fragment (#), userinfo (user:pass@) và ký tự điều khiển.",
      "Bắt buộc https:// trên production; http:// chỉ cho phép với loopback (localhost, 127.0.0.1, [::1]).",
      "Public client bị cấm gửi client_secret; Confidential client bắt buộc xác thực qua client_secret_post hoặc HTTP Basic.",
    ],
  },
  {
    icon: ShieldCheck,
    title: "4. Audience-Scoped Identity & RBAC",
    badge: "Zero-Trust",
    points: [
      "JWT Access Token được ký RS256/HS256 và có thể xác minh công khai qua /.well-known/jwks.json.",
      "Tại /oauth/userinfo, server kiểm tra trạng thái active của cả user lẫn app đích (audience).",
      "Nếu gửi đồng thời header X-App-Id và query ?app_id=, hai giá trị phải khớp nhau; quyền (roles, permissions) được cô lập theo từng app.",
    ],
  },
];

export function SecurityArchitectureSection() {
  return (
    <section id="security" className="scroll-mt-24 space-y-6">
      <div className="space-y-2">
        <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
          Kiến trúc bảo mật &amp; Cơ chế hoạt động thực tế
        </h2>
        <p className="text-sm sm:text-base text-muted-foreground max-w-3xl leading-relaxed">
          Mô tả chi tiết cách VNTEZ IAM xử lý mật mã, chống tấn công phát lại
          và cô lập quyền hạn ở tầng giao thức.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {SECURITY_PILLARS.map((pillar) => {
          const Icon = pillar.icon;
          return (
            <div
              key={pillar.title}
              className="rounded-2xl border border-border bg-card p-6 space-y-4 shadow-xs"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="h-4.5 w-4.5" />
                  </div>
                  <h3 className="font-display text-base sm:text-lg font-bold text-foreground">
                    {pillar.title}
                  </h3>
                </div>
                <span className="rounded-md border border-border bg-muted px-2 py-0.5 font-mono text-[11px] font-semibold text-muted-foreground">
                  {pillar.badge}
                </span>
              </div>

              <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                {pillar.points.map((point) => (
                  <li key={point} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}
