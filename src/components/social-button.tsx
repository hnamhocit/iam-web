"use client";

import type React from "react";
import { Button } from "@/components/ui/button";
import { safeReturnTo, getNavigationOrigin } from "@/lib/redirect";
import { createClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";
import { type Provider, useAuthStore } from "@/stores/auth.store";

interface SocialButtonProps {
  provider: Provider;
  label: string;
  icon: React.ReactNode;
  className?: string;
}

export function SocialButton({
  provider,
  label,
  icon,
  className,
}: SocialButtonProps) {
  const { isLoading, startLoading, stopLoading, setError, clearError } =
    useAuthStore();
  const isThisLoading = isLoading === provider;
  const isAnyLoading = isLoading !== null;

  const handleClick = async () => {
    if (isAnyLoading) return;
    clearError();
    startLoading(provider);
    try {
      const searchParams = new URLSearchParams(window.location.search);
      const raw = searchParams.get("redirect_url");
      const promptParam = searchParams.get("prompt");
      const returnTo = safeReturnTo(raw);

      // Khởi tạo Supabase client chuẩn trình duyệt để lưu PKCE verifier trực tiếp vào cookie
      const supabase = createClient();
      if (promptParam === "login" || promptParam === "select_account") {
        await supabase.auth.signOut({ scope: "local" }).catch(() => {});
      }
      const redirectUri = new URL("/auth/callback", getNavigationOrigin());
      if (returnTo) {
        redirectUri.searchParams.set("redirect_url", returnTo);
      }

      const { data, error } = await supabase.auth.signInWithOAuth({
        provider,
        options: {
          redirectTo: redirectUri.toString(),
          queryParams:
            provider === "google" ? { prompt: "select_account" } : undefined,
        },
      });

      if (error) {
        throw error;
      }

      if (data?.url) {
        window.location.href = data.url;
        return;
      }
    } catch (err: any) {
      console.error(`[SocialButton] OAuth ${provider} error:`, err);
      stopLoading();
      setError(
        err instanceof Error ? err.message : "Đã xảy ra lỗi khi đăng nhập.",
      );
    }
  };

  const providerStyles = {
    google: "hover:bg-accent",
    github: "hover:bg-accent",
    facebook: "hover:bg-accent",
  }[provider];

  return (
    <Button
      type="button"
      variant="outline"
      onClick={handleClick}
      disabled={isAnyLoading}
      className={cn(
        "group relative flex h-11 w-full cursor-pointer items-center justify-center rounded-lg border border-input bg-background px-4 text-sm font-medium text-foreground transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-50",
        providerStyles,
        className,
      )}
    >
      <div className="flex items-center gap-2.5 min-w-0">
        <span className="flex h-5 w-5 items-center justify-center shrink-0">
          {icon}
        </span>
        <span className="tracking-tight text-foreground font-medium truncate">
          {label}
        </span>
      </div>

      {isThisLoading && (
        <div className="absolute inset-0 flex items-center justify-center rounded-xl bg-background/90 backdrop-blur-sm">
          <span className="h-4 w-4 animate-spin rounded-full border-2 border-primary border-t-transparent" />
        </div>
      )}
    </Button>
  );
}
