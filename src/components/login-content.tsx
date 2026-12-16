"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  FacebookIcon,
  GithubIcon,
  GoogleIcon,
} from "@/components/icons/oauth-icons";
import {
  IdentityHubVisual,
  type EcosystemAppNode,
} from "@/components/auth/identity-hub-visual";
import { SocialButton } from "@/components/social-button";
import { ModeToggle } from "@/components/ThemeToggle";
import { VntezLogo } from "@/components/ui/vntez-logo";
import { useAuthStore } from "@/stores/auth.store";

interface RequestingApp {
  id: string;
  name: string;
  logoUrl?: string | null;
}

interface LoginContentProps {
  requestingApp?: RequestingApp | null;
  ecosystemApps?: EcosystemAppNode[];
}

const COPY = {
  en: {
    brandHeadline: "One identity. Every possibility.",
    brandSubcopy:
      "Sign in once to access VNTEZ Console, Cloud Services, and every connected application across the ecosystem.",
    directTitle: "Sign in to VNTEZ",
    directDesc: "Continue with your unified VNTEZ identity.",
    appTitle: (name: string) => `Sign in to ${name}`,
    appDesc: (name: string) =>
      `Continue to ${name} using your VNTEZ account.`,
    google: "Continue with Google",
    github: "Continue with GitHub",
    facebook: "Continue with Facebook",
    legalPrefix: "By continuing, you agree to our",
    terms: "Terms of Service",
    and: "and",
    privacy: "Privacy Policy",
    docs: "Documentation",
    status: "Trust & Legal",
  },
  vi: {
    brandHeadline: "Một định danh. Mọi khả năng.",
    brandSubcopy:
      "Đăng nhập một lần để truy cập VNTEZ Console, Cloud Services và toàn bộ ứng dụng trong hệ sinh thái.",
    directTitle: "Đăng nhập vào VNTEZ",
    directDesc: "Tiếp tục với tài khoản VNTEZ thống nhất của bạn.",
    appTitle: (name: string) => `Đăng nhập vào ${name}`,
    appDesc: (name: string) =>
      `Tiếp tục truy cập ${name} bằng tài khoản VNTEZ của bạn.`,
    google: "Tiếp tục với Google",
    github: "Tiếp tục với GitHub",
    facebook: "Tiếp tục với Facebook",
    legalPrefix: "Bằng việc tiếp tục, bạn đồng ý với",
    terms: "Điều khoản dịch vụ",
    and: "và",
    privacy: "Chính sách bảo mật",
    docs: "Tài liệu",
    status: "Pháp lý",
  },
} as const;

export function LoginContent({
  requestingApp = null,
  ecosystemApps = [],
}: LoginContentProps) {
  const { error, clearError } = useAuthStore();
  const [locale, setLocale] = useState<"en" | "vi">("en");
  const [urlError, setUrlError] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const err = params.get("error");
    const errDesc = params.get("error_description");
    if (err) {
      if (errDesc) setUrlError(`${err}: ${errDesc}`);
      else if (err === "auth_failed") {
        setUrlError("Authentication failed. Please sign in again.");
      } else {
        setUrlError(`Authentication error: ${err}`);
      }
    }
  }, []);

  const t = COPY[locale];
  const activeError = urlError || error;
  const heading = requestingApp ? t.appTitle(requestingApp.name) : t.directTitle;
  const subheading = requestingApp ? t.appDesc(requestingApp.name) : t.directDesc;

  return (
    <div className="grid min-h-screen w-full grid-cols-1 bg-background text-foreground lg:grid-cols-[46%_54%]">
      {/* Left Brand Panel */}
      <aside className="hidden flex-col justify-between border-r border-[var(--auth-brand-border)] bg-[var(--auth-brand-surface)] p-10 text-[var(--auth-brand-foreground)] lg:flex xl:p-12">
        <Link
          href="/"
          className="inline-flex w-fit items-center gap-2.5 transition-opacity hover:opacity-85"
        >
          <VntezLogo size={24} />
          <span className="font-display text-[15px] font-semibold tracking-[-0.02em]">
            VNTEZ <span className="font-mono text-xs font-normal text-[var(--auth-brand-muted)]">IAM</span>
          </span>
        </Link>

        <div className="my-auto py-8">
          <IdentityHubVisual
            apps={ecosystemApps}
            activeAppId={requestingApp?.id}
          />
        </div>

        <div className="max-w-sm space-y-2.5">
          <h2 className="font-display text-2xl font-semibold tracking-[-0.03em] text-[var(--auth-brand-foreground)]">
            {t.brandHeadline}
          </h2>
          <p className="text-sm leading-relaxed text-[var(--auth-brand-muted)]">
            {t.brandSubcopy}
          </p>
        </div>
      </aside>

      {/* Right Authentication Workspace */}
      <div className="flex min-h-screen flex-col justify-between bg-background px-6 py-6 sm:px-10">
        {/* Compact Top Controls */}
        <header className="flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 lg:invisible"
          >
            <VntezLogo size={22} />
            <span className="font-display text-sm font-semibold tracking-tight">
              VNTEZ
            </span>
          </Link>

          <div className="flex items-center gap-2">
            <div
              role="group"
              aria-label="Language"
              className="inline-flex items-center rounded-md border border-border p-0.5 text-xs"
            >
              {(["en", "vi"] as const).map((lang) => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => setLocale(lang)}
                  aria-pressed={locale === lang}
                  className={`cursor-pointer rounded px-2 py-0.5 font-mono uppercase transition-colors ${
                    locale === lang
                      ? "bg-accent font-semibold text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {lang}
                </button>
              ))}
            </div>
            <ModeToggle />
          </div>
        </header>

        {/* Centered Auth Form (No decorative outer card) */}
        <main className="mx-auto flex w-full max-w-[380px] flex-1 flex-col justify-center py-12">
          <div className="space-y-6">
            <div className="space-y-3">
              {requestingApp ? (
                <div className="flex items-center gap-2.5">
                  {requestingApp.logoUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={requestingApp.logoUrl}
                      alt={requestingApp.name}
                      className="size-9 rounded-lg border border-border object-cover"
                    />
                  ) : (
                    <span className="flex size-9 items-center justify-center rounded-lg border border-border bg-secondary font-mono text-xs font-semibold text-foreground">
                      {requestingApp.name.slice(0, 2).toUpperCase()}
                    </span>
                  )}
                  <span className="text-xs text-muted-foreground">→</span>
                  <VntezLogo size={24} />
                </div>
              ) : (
                <div className="lg:hidden">
                  <VntezLogo size={28} />
                </div>
              )}

              <div className="space-y-1.5">
                <h1 className="font-display text-2xl font-semibold tracking-[-0.025em] text-foreground">
                  {heading}
                </h1>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {subheading}
                </p>
              </div>
            </div>

            {activeError && (
              <div
                role="alert"
                className="flex items-start justify-between gap-3 rounded-lg border border-destructive/30 bg-destructive/8 px-3.5 py-2.5 text-xs text-destructive"
              >
                <span className="leading-relaxed font-medium break-words">
                  {activeError}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setUrlError(null);
                    clearError();
                  }}
                  aria-label="Dismiss error"
                  className="shrink-0 cursor-pointer text-base leading-none hover:opacity-75"
                >
                  ×
                </button>
              </div>
            )}

            <div className="space-y-2.5">
              <SocialButton
                provider="google"
                label={t.google}
                icon={<GoogleIcon />}
              />
              <SocialButton
                provider="github"
                label={t.github}
                icon={<GithubIcon />}
              />
              <SocialButton
                provider="facebook"
                label={t.facebook}
                icon={<FacebookIcon />}
              />
            </div>

            <p className="text-xs leading-relaxed text-muted-foreground">
              {t.legalPrefix}{" "}
              <Link
                href="/terms"
                className="text-foreground underline-offset-4 hover:underline"
              >
                {t.terms}
              </Link>{" "}
              {t.and}{" "}
              <Link
                href="/privacy"
                className="text-foreground underline-offset-4 hover:underline"
              >
                {t.privacy}
              </Link>
              .
            </p>
          </div>
        </main>

        {/* Minimal Footer */}
        <footer className="flex flex-wrap items-center justify-between gap-3 text-xs text-muted-foreground">
          <span className="font-mono">© {new Date().getFullYear()} VNTEZ</span>
          <div className="flex items-center gap-4">
            <a
              href="https://vntez-docs.vercel.app/en/docs/cloud/vntez-iam"
              target="_blank"
              rel="noreferrer"
              className="hover:text-foreground transition-colors"
            >
              {t.docs}
            </a>
            <Link href="/privacy" className="hover:text-foreground transition-colors">
              {t.privacy}
            </Link>
            <Link href="/terms" className="hover:text-foreground transition-colors">
              {t.terms}
            </Link>
          </div>
        </footer>
      </div>
    </div>
  );
}
