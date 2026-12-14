"use client";

import { ChevronRight, LogOut, Menu } from "lucide-react";
import Link from "next/link";
import { ModeToggle } from "@/components/ThemeToggle";
import { Button, buttonVariants } from "@/components/ui/button";
import { VntezLogo } from "@/components/ui/vntez-logo";

interface LandingHeaderProps {
  user?: {
    id: string;
    email: string;
    name: string;
    avatar: string | null;
  } | null;
}

const NAV_LINKS = [
  { href: "/developers", label: "Developers", isRoute: true },
  { href: "#sandbox", label: "Tích hợp nhanh", isRoute: false },
  { href: "#endpoints", label: "Endpoints", isRoute: false },
  { href: "#features", label: "Tính năng", isRoute: false },
];

export function LandingHeader({ user }: LandingHeaderProps = {}) {
  return (
    <header className="sticky top-0 z-50 w-full bg-background/80 backdrop-blur-md transition-colors">
      <div className="mx-auto flex h-12 w-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-2 shrink-0 group">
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

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-6 text-[13px] font-normal text-muted-foreground"
        >
          {NAV_LINKS.map((item) =>
            item.isRoute ? (
              <Link
                key={item.href}
                href={item.href}
                className="hover:text-foreground transition-colors"
              >
                {item.label}
              </Link>
            ) : (
              <a
                key={item.href}
                href={item.href}
                className="hover:text-foreground transition-colors"
              >
                {item.label}
              </a>
            ),
          )}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2 shrink-0">
          {user ? (
            <div className="flex items-center gap-2">
              <Link
                href="https://vntez-console.vercel.app"
                className={buttonVariants({
                  variant: "ghost",
                  size: "xs",
                  className:
                    "hidden sm:inline-flex items-center gap-1.5 text-xs font-normal text-foreground rounded-full px-2.5",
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
                <span className="max-w-[110px] truncate">{user.name}</span>
              </Link>
              <a
                href="/auth/logout"
                className={buttonVariants({
                  variant: "ghost",
                  size: "xs",
                  className:
                    "gap-1 text-xs font-normal text-muted-foreground hover:text-destructive rounded-full px-2.5",
                })}
                title="Đăng xuất khỏi IAM"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span className="hidden md:inline">Đăng xuất</span>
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

          {/* Mobile Popover Nav */}
          <div className="md:hidden">
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              className="h-7 w-7 rounded-full"
              aria-label="Mở menu điều hướng"
              popoverTarget="landing-mobile-menu"
            >
              <Menu className="h-4 w-4" />
            </Button>
            <nav
              id="landing-mobile-menu"
              popover="auto"
              aria-label="Mobile Navigation"
              className="fixed inset-x-4 top-14 m-0 rounded-2xl border border-border bg-popover p-2 text-popover-foreground"
            >
              <div className="flex flex-col">
                {NAV_LINKS.map((item) =>
                  item.isRoute ? (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="rounded-xl px-3.5 py-2.5 text-sm font-normal hover:bg-muted transition-colors"
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <a
                      key={item.href}
                      href={item.href}
                      className="rounded-xl px-3.5 py-2.5 text-sm font-normal hover:bg-muted transition-colors"
                    >
                      {item.label}
                    </a>
                  ),
                )}
              </div>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}
