"use client";

import {
  Cpu,
  KeyRound,
  Layers,
  LogOut,
  ShieldCheck,
  Zap,
} from "lucide-react";

const FEATURES = [
  {
    icon: KeyRound,
    title: "Đăng nhập một chạm",
    desc: "Chỉ cần đăng nhập một lần duy nhất để chuyển đổi mượt mà giữa các ứng dụng trong hệ sinh thái.",
  },
  {
    icon: ShieldCheck,
    title: "PKCE S256 & RS256 JWKS",
    desc: "Chống đánh chặn authorization code và hỗ trợ xác thực JWT local không cần gọi mạng lặp lại.",
  },
  {
    icon: Zap,
    title: "Tốc độ phản hồi Edge",
    desc: "Hạ tầng phân tán toàn cầu giúp việc trao đổi token và xác thực diễn ra tức thì với độ trễ tối thiểu.",
  },
  {
    icon: Layers,
    title: "Cô lập quyền theo App",
    desc: "Token gắn chặt audience (aud) theo từng app_id, phân tách roles và permissions độc lập.",
  },
  {
    icon: LogOut,
    title: "Đăng xuất đồng bộ",
    desc: "Một lần đăng xuất qua RP-Initiated Logout sẽ đóng phiên an toàn trên toàn bộ ứng dụng vệ tinh.",
  },
  {
    icon: Cpu,
    title: "Chuẩn OIDC & OAuth 2.0",
    desc: "Tương thích ngay với Auth.js, NextAuth, jose, Passport hoặc @vntez/sdk chỉ trong vài phút.",
  },
];

export function LandingFeatures() {
  return (
    <section
      id="features"
      className="scroll-mt-16 w-full max-w-6xl mx-auto px-4 sm:px-6 py-20 sm:py-24 border-t border-border"
    >
      <div className="max-w-xl space-y-2 mb-12">
        <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-foreground leading-[1.12]">
          Thiết kế cho bảo mật và độ tin cậy.
        </h2>
        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
          Mỗi lớp xác thực đều tuân thủ đặc tả RFC 6749, RFC 7636 và OpenID
          Connect Core.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {FEATURES.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="rounded-2xl bg-card p-6 sm:p-7 space-y-3"
            >
              <Icon className="h-5 w-5 text-primary" />
              <h3 className="font-display text-base font-semibold tracking-[-0.01em] text-foreground">
                {item.title}
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                {item.desc}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
