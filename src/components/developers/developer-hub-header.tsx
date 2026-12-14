"use client";

import { ChevronRight, LogOut } from "lucide-react";
import Link from "next/link";
import { ModeToggle } from "@/components/ThemeToggle";
import { Button, buttonVariants } from "@/components/ui/button";
import { VntezLogo } from "@/components/ui/vntez-logo";
import { cn } from "@/lib/utils";

interface DeveloperHubHeaderProps {
  user: {
    id: string;
    email: string;
    name: string;
    avatar: string | null;
  } | null;
  activeTab: "api" | "prompts";
  onTabChange: (tab: "api" | "prompts") => void;
}

export function DeveloperHubHeader({
  user,
  activeTab,
  onTabChange,
}: DeveloperHubHeaderProps) {
  return (
    <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-md">
      <div className="w-full max-w-6xl mx-auto flex h-12 items-center justify-between px-4 sm:px-6 gap-3">
        {/* Left: Brand & Breadcrumb */}
        <div className="flex items-center gap-2 shrink-0">
          <Link
            href="/"
            className="flex items-center gap-2 shrink-0 hover:opacity-85 transition-opacity"
          >
            <VntezLogo size={22} />
            <span className="font-display font-semibold text-[15px] tracking-[-0.02em] text-foreground">
              VNTEZ{" "}
              <span className="font-mono text-[11px] font-medium text-muted-foreground">
                IAM
              </span>
            </span>
          </Link>
          <span className="text-muted-foreground/40 select-none">/</span>
          <span className="text-[13px] font-normal text-muted-foreground whitespace-nowrap">
            Developers
          </span>
        </div>

        {/* Center Segmented Tabs (Desktop) */}
        <div className="hidden md:flex items-center rounded-full bg-muted p-0.5">
          <button
            type="button"
            onClick={() => onTabChange("api")}
            className={cn(
              "rounded-full px-3.5 py-1 text-xs font-medium transition-colors cursor-pointer",
              activeTab === "api"
                ? "bg-background text-foreground"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            Tài liệu API
          </button>

          <button
            type="button"
            onClick={() => onTabChange("prompts")}
            className={cn(
              "rounded-full px-3.5 py-1 text-xs font-medium transition-colors cursor-pointer",
              activeTab === "prompts"
                ? "bg-background text-foreground"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            Prompts AI
          </button>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2 shrink-0">
          {user ? (
            <div className="flex items-center gap-1.5">
              <a
                href="https://vntez-console.vercel.app"
                className={buttonVariants({
                  variant: "ghost",
                  size: "xs",
                  className: "gap-1.5 rounded-full px-2.5 text-xs font-normal",
                })}
              >
                {user.avatar ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="h-4 w-4 rounded-full object-cover"
                  />
                ) : (
                  <div className="h-4 w-4 rounded-full bg-primary/15 text-primary text-[10px] font-semibold flex items-center justify-center">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                )}
                <span className="max-w-[90px] sm:max-w-[120px] truncate">
                  {user.name}
                </span>
              </a>
              <a
                href="/auth/logout"
                title="Đăng xuất khỏi IAM"
                className={buttonVariants({
                  variant: "ghost",
                  size: "xs",
                  className:
                    "gap-1 text-xs font-normal text-muted-foreground hover:text-destructive rounded-full px-2.5",
                })}
              >
                <LogOut className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Đăng xuất</span>
              </a>
            </div>
          ) : (
            <Button
              size="xs"
              asChild
              className="rounded-full h-7 px-3.5 text-xs font-medium gap-0.5"
            >
              <Link href="/login">
                <span>Đăng nhập</span>
                <ChevronRight className="h-3.5 w-3.5" />
              </Link>
            </Button>
          )}

          <ModeToggle />
        </div>
      </div>

      {/* Mobile Tab Subnav */}
      <div className="flex md:hidden border-t border-border px-4 py-1.5 gap-2">
        <button
          type="button"
          onClick={() => onTabChange("api")}
          className={cn(
            "rounded-full px-3 py-1 text-xs font-medium transition-colors",
            activeTab === "api"
              ? "bg-muted text-foreground"
              : "text-muted-foreground",
          )}
        >
          Tài liệu API
        </button>
        <button
          type="button"
          onClick={() => onTabChange("prompts")}
          className={cn(
            "rounded-full px-3 py-1 text-xs font-medium transition-colors",
            activeTab === "prompts"
              ? "bg-muted text-foreground"
              : "text-muted-foreground",
          )}
        >
          Prompts AI
        </button>
      </div>
    </header>
  );
}
