"use client";

import { Cpu, KeyRound, Layers, LogOut, ShieldCheck, Zap } from "lucide-react";

const FEATURES = [
  {
    icon: KeyRound,
    title: "Đăng nhập một chạm",
    desc: "Chỉ cần đăng nhập một lần duy nhất để chuyển đổi mượt mà giữa các ứng dụng trong hệ sinh thái.",
    color: "text-primary bg-primary/10",
  },
  {
    icon: ShieldCheck,
    title: "PKCE S256 & RS256 JWKS",
    desc: "Chống đánh chặn authorization code và hỗ trợ xác thực JWT local không cần gọi mạng lặp lại.",
    color: "text-emerald-500 bg-emerald-500/10",
  },
  {
    icon: Zap,
    title: "Tốc độ phản hồi Edge",
    desc: "Hạ tầng phân tán toàn cầu giúp việc trao đổi token và xác thực diễn ra tức thì với độ trễ tối thiểu.",
    color: "text-amber-500 bg-amber-500/10",
  },
  {
    icon: Layers,
    title: "Cô lập quyền theo App",
    desc: "Token gắn chặt audience (aud) theo từng app_id, phân tách roles và permissions độc lập.",
    color: "text-sky-500 bg-sky-500/10",
  },
  {
    icon: LogOut,
    title: "Đăng xuất đồng bộ",
    desc: "Một lần đăng xuất qua RP-Initiated Logout sẽ đóng phiên an toàn trên toàn bộ ứng dụng vệ tinh.",
    color: "text-rose-500 bg-rose-500/10",
  },
  {
    icon: Cpu,
    title: "Chuẩn OIDC & OAuth 2.0",
    desc: "Tương thích ngay với Auth.js, NextAuth, jose, Passport hoặc @vntez/sdk chỉ trong vài phút.",
    color: "text-purple-500 bg-purple-500/10",
  },
];

export function LandingFeatures() {
  return (
    <section
      id="features"
      className="scroll-mt-20 relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 border-t border-border/50"
    >
      <div className="max-w-2xl space-y-2 mb-10">
        <h2 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-foreground">
          Thiết kế cho bảo mật và trải nghiệm mượt mà
        </h2>
        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
          Mỗi lớp xác thực đều tuân thủ đặc tả RFC 6749, RFC 7636 và OpenID
          Connect Core.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {FEATURES.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="rounded-2xl border border-border bg-card p-6 space-y-3 shadow-xs transition-colors hover:border-primary/35"
            >
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-xl ${item.color}`}
              >
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="font-display text-base font-bold text-foreground">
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
