"use client";

import { ShieldCheck } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  FacebookIcon,
  GithubIcon,
  GoogleIcon,
} from "@/components/icons/oauth-icons";
import { SocialButton } from "@/components/social-button";
import { ModeToggle } from "@/components/ThemeToggle";
import { VntezLogo } from "@/components/ui/vntez-logo";
import { useAuthStore } from "@/stores/auth.store";

export function LoginContent() {
  const { error, clearError } = useAuthStore();
  const [isOAuthLogin, setIsOAuthLogin] = useState(false);
  const [urlError, setUrlError] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const redirectUrl = params.get("redirect_url");
      if (redirectUrl?.includes("/oauth/authorize")) {
        setIsOAuthLogin(true);
      }

      const err = params.get("error");
      const errDesc = params.get("error_description");
      if (err) {
        if (errDesc) {
          setUrlError(`${err}: ${errDesc}`);
        } else if (err === "auth_failed") {
          setUrlError(
            "Xác thực thất bại (auth_failed): Không thể đổi mã phiên làm việc. Vui lòng thử lại.",
          );
        } else {
          setUrlError(`Lỗi xác thực: ${err}`);
        }
      }
    }
  }, []);

  const activeError = urlError || error;

  return (
    <div className="min-h-screen w-full flex flex-col justify-between bg-background text-foreground">
      {/* Minimal Translucent Header (no border) */}
      <header className="sticky top-0 z-40 w-full bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link
            href="/"
            className="flex items-center gap-2 hover:opacity-85 transition-opacity"
          >
            <VntezLogo size={22} />
            <div className="flex items-baseline gap-1.5 font-display tracking-[-0.02em]">
              <span className="text-[15px] font-semibold text-foreground">
                VNTEZ
              </span>
              <span className="font-mono text-[11px] font-medium text-muted-foreground">
                IAM
              </span>
            </div>
          </Link>

          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="text-[13px] font-normal text-muted-foreground hover:text-foreground transition-colors"
            >
              Trang chủ
            </Link>
            <Link
              href="/developers"
              className="text-[13px] font-normal text-muted-foreground hover:text-foreground transition-colors"
            >
              Developers
            </Link>
            <ModeToggle />
          </div>
        </div>
      </header>

      {/* Centered Auth Column */}
      <main className="min-h-[calc(100vh-8rem)] flex flex-col justify-center items-center px-4 py-10">
        <div className="w-full max-w-[380px] mx-auto space-y-6">
          <div className="space-y-2 text-center">
            <h1 className="font-display text-3xl font-semibold tracking-[-0.025em] text-foreground">
              Đăng nhập VNTEZ
            </h1>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Xác thực một chạm để truy cập toàn bộ ứng dụng trong hệ sinh thái
              VNTEZ.
            </p>
          </div>

          <div className="space-y-5">
            {isOAuthLogin && (
              <div className="rounded-xl bg-card p-3.5 text-xs flex items-start gap-2.5">
                <ShieldCheck className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                <div className="space-y-0.5 text-left">
                  <p className="font-medium text-foreground">
                    Yêu cầu kết nối ứng dụng
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    Đăng nhập tài khoản của bạn để tiếp tục chuyển đến ứng dụng
                    đang yêu cầu.
                  </p>
                </div>
              </div>
            )}

            {activeError && (
              <div className="rounded-xl bg-destructive/10 p-3.5 text-xs text-destructive flex justify-between items-start gap-2">
                <span className="font-medium break-words leading-relaxed text-left">
                  {activeError}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setUrlError(null);
                    clearError();
                  }}
                  className="hover:text-destructive/80 font-semibold shrink-0 text-base leading-none p-0.5 cursor-pointer"
                >
                  ×
                </button>
              </div>
            )}

            {/* Social Login */}
            <div className="space-y-2.5">
              <SocialButton
                provider="google"
                label="Tiếp tục với Google"
                icon={<GoogleIcon />}
              />
              <SocialButton
                provider="github"
                label="Tiếp tục với GitHub"
                icon={<GithubIcon />}
              />
              <SocialButton
                provider="facebook"
                label="Tiếp tục với Facebook"
                icon={<FacebookIcon />}
              />
            </div>

            {/* Legal Footer */}
            <p className="text-center text-xs text-muted-foreground leading-relaxed pt-1">
              Bằng việc tiếp tục, bạn đồng ý với{" "}
              <Link
                href="/terms"
                className="text-foreground hover:text-primary hover:underline underline-offset-4 transition-colors"
              >
                Điều khoản
              </Link>{" "}
              và{" "}
              <Link
                href="/privacy"
                className="text-foreground hover:text-primary hover:underline underline-offset-4 transition-colors"
              >
                Bảo mật
              </Link>
              .
            </p>
          </div>
        </div>
      </main>

      {/* Minimal Footer */}
      <footer className="py-5 text-center text-xs text-muted-foreground font-mono">
        <span>© {new Date().getFullYear()} VNTEZ Cloud</span>
      </footer>
    </div>
  );
}
