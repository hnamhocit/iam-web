"use client";

import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export function LandingCtaFooter() {
  return (
    <>
      {/* PRE-FOOTER CTA */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-16 sm:py-24">
        <div className="rounded-2xl bg-card px-6 py-14 sm:px-12 sm:py-20 text-center space-y-5">
          <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-foreground leading-[1.1] max-w-2xl mx-auto">
            Sẵn sàng kết nối ứng dụng với VNTEZ IAM?
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-xl mx-auto">
            Đăng ký ứng dụng trong cổng quản trị, cấu hình Redirect URI và hoàn
            tất kết nối Single Sign-On chuẩn quốc tế trong chưa đầy 5 phút.
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-6">
            <Button
              size="lg"
              asChild
              className="rounded-full px-7 h-11 text-[15px] font-medium"
            >
              <Link href="/developers">Vào Developer Hub</Link>
            </Button>

            <Link
              href="/login"
              className="inline-flex items-center gap-1 text-[15px] font-normal text-primary hover:underline underline-offset-4"
            >
              <span>Đăng nhập</span>
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* MINIMAL FOOTER */}
      <footer className="border-t border-border py-14 text-muted-foreground">
        <div className="w-full max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
            <div className="space-y-3">
              <div className="flex items-baseline gap-1.5 font-display tracking-[-0.02em]">
                <span className="text-sm font-semibold text-foreground">
                  VNTEZ
                </span>
                <span className="font-mono text-[11px] font-medium text-muted-foreground">
                  IAM
                </span>
              </div>

              <p className="text-xs text-muted-foreground leading-relaxed max-w-xs">
                Nền tảng định danh trung tâm và xác thực bảo mật OAuth 2.0 PKCE
                cho hệ sinh thái VNTEZ.
              </p>

              <div className="inline-flex items-center gap-2 text-xs font-mono text-muted-foreground">
                <span className="h-2 w-2 rounded-full bg-success" />
                <span>All systems operational</span>
              </div>
            </div>

            <div className="space-y-2.5">
              <h4 className="text-xs font-semibold text-foreground">
                Lập trình viên
              </h4>
              <ul className="space-y-2 text-xs">
                <li>
                  <Link
                    href="/developers"
                    className="hover:text-foreground transition-colors"
                  >
                    Developer Hub
                  </Link>
                </li>
                <li>
                  <a
                    href="#endpoints"
                    className="hover:text-foreground transition-colors"
                  >
                    REST API Endpoints
                  </a>
                </li>
                <li>
                  <a
                    href="/.well-known/openid-configuration"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-foreground transition-colors"
                  >
                    OpenID Configuration
                  </a>
                </li>
                <li>
                  <a
                    href="/.well-known/jwks.json"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-foreground transition-colors"
                  >
                    JWKS Public Keys
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-2.5">
              <h4 className="text-xs font-semibold text-foreground">
                Hệ sinh thái VNTEZ
              </h4>
              <ul className="space-y-2 text-xs">
                <li>
                  <a
                    href="https://vntez.com"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-foreground transition-colors"
                  >
                    VNTEZ Portal
                  </a>
                </li>
                <li>
                  <a
                    href="https://console.vntez.com"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-foreground transition-colors"
                  >
                    VNTEZ Console
                  </a>
                </li>
                <li>SoloType</li>
                <li>Workers Hub</li>
              </ul>
            </div>

            <div className="space-y-2.5">
              <h4 className="text-xs font-semibold text-foreground">
                Pháp lý &amp; An toàn
              </h4>
              <ul className="space-y-2 text-xs">
                <li>
                  <Link
                    href="/terms"
                    className="hover:text-foreground transition-colors"
                  >
                    Điều khoản sử dụng
                  </Link>
                </li>
                <li>
                  <Link
                    href="/privacy"
                    className="hover:text-foreground transition-colors"
                  >
                    Chính sách bảo mật
                  </Link>
                </li>
                <li>RFC 7636 PKCE S256</li>
                <li>OpenID Connect Core</li>
              </ul>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
            <p>
              © {new Date().getFullYear()} VNTEZ Identity &amp; Access
              Management.
            </p>
            <p className="font-mono text-[11px]">
              Secured by Cloudflare Workers &amp; Supabase Auth
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
