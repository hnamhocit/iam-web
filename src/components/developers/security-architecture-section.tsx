"use client";

const SECURITY_PILLARS = [
  {
    title: "PKCE S256 & Cryptographic Binding",
    badge: "RFC 7636",
    points: [
      "Client sinh code_verifier dài 43–128 ký tự thuộc tập [A-Za-z0-9._~-].",
      "Băm SHA-256 qua Web Crypto rồi encode base64url để tạo code_challenge.",
      "Chỉ chấp nhận code_challenge_method = S256 (từ chối plain).",
    ],
  },
  {
    title: "Atomic Single-Use Code & Chống Replay",
    badge: "Postgres RPC",
    points: [
      "Authorization code được ràng buộc chặt với (code, client_id, redirect_uri, user_id, code_challenge).",
      "Khi POST /oauth/token, RPC consume_oauth_code_v1 dùng row-level lock đánh dấu used = true nguyên tử.",
      "Mọi nỗ lực dùng lại code hoặc race-condition đều bị từ chối với invalid_grant.",
    ],
  },
  {
    title: "Redirect URI & Client Type Enforcement",
    badge: "Strict Match",
    points: [
      "So khớp chính xác tuyệt đối; từ chối wildcard (*), fragment (#), và userinfo (user:pass@).",
      "Bắt buộc https:// trên production; http:// chỉ cho phép với loopback.",
      "Public client bị cấm gửi client_secret; Confidential client xác thực qua secret.",
    ],
  },
  {
    title: "Audience-Scoped Identity & RBAC",
    badge: "Zero-Trust",
    points: [
      "JWT Access Token được ký RS256/HS256 và gắn chặt với client_id đích qua claim aud.",
      "Tại /oauth/userinfo, server kiểm tra trạng thái active của cả user lẫn app đích.",
      "Quyền hạn (roles, permissions) được cô lập hoàn toàn theo từng app.",
    ],
  },
];

export function SecurityArchitectureSection() {
  return (
    <section
      id="security"
      className="scroll-mt-18 pt-8 border-t border-border space-y-6"
    >
      <div className="space-y-1.5">
        <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-foreground">
          3. Kiến trúc bảo mật &amp; Cơ chế hoạt động thực tế
        </h2>
        <p className="text-sm text-muted-foreground max-w-2xl leading-relaxed">
          Mô tả chi tiết cách VNTEZ IAM xử lý mật mã, chống tấn công phát lại
          và cô lập quyền hạn ở tầng giao thức.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {SECURITY_PILLARS.map((pillar) => (
          <div
            key={pillar.title}
            className="rounded-2xl bg-card p-6 space-y-3"
          >
            <div className="flex items-baseline justify-between gap-3">
              <h3 className="font-display text-base font-semibold text-foreground">
                {pillar.title}
              </h3>
              <span className="font-mono text-[11px] text-muted-foreground shrink-0">
                {pillar.badge}
              </span>
            </div>

            <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground leading-relaxed">
              {pillar.points.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1 w-1 rounded-full bg-muted-foreground/60 shrink-0" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
