"use client";

import { ArrowRight, Code2, LogOut, Menu } from "lucide-react";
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
    <header className="sticky top-0 z-50 w-full border-b border-border/60 bg-background/85 backdrop-blur-xl transition-colors">
      <div className="mx-auto flex h-14 w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-2.5 group shrink-0">
          <VntezLogo size={26} />
          <div className="flex items-center gap-1.5 font-display font-bold tracking-tight">
            <span className="text-base sm:text-lg text-foreground group-hover:text-primary transition-colors">
              VNTEZ
            </span>
            <span className="rounded-md border border-primary/30 bg-primary/10 px-1.5 py-0.5 font-mono text-[10px] font-bold text-primary">
              IAM
            </span>
          </div>
        </Link>

        {/* Desktop Navigation — clean, no Terms/Privacy clutter */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-1 text-sm font-medium text-muted-foreground"
        >
          {NAV_LINKS.map((item) =>
            item.isRoute ? (
              <Link
                key={item.href}
                href={item.href}
                className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 hover:bg-muted/70 hover:text-foreground transition-colors"
              >
                <Code2 className="h-3.5 w-3.5 text-primary" />
                <span>{item.label}</span>
              </Link>
            ) : (
              <a
                key={item.href}
                href={item.href}
                className="rounded-lg px-3 py-1.5 hover:bg-muted/70 hover:text-foreground transition-colors"
              >
                {item.label}
              </a>
            ),
          )}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2 shrink-0">
          {user ? (
            <div className="flex items-center gap-1.5">
              <Link
                href="https://vntez-console.vercel.app"
                className={buttonVariants({
                  variant: "outline",
                  size: "sm",
                  className:
                    "hidden sm:inline-flex items-center gap-2 text-xs font-semibold px-3 h-8 rounded-lg border-border hover:bg-muted/60",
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
                  <div className="h-4 w-4 rounded-full bg-primary/15 text-primary text-[10px] font-bold flex items-center justify-center">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                )}
                <span className="max-w-[110px] truncate text-xs">
                  {user.name}
                </span>
              </Link>
              <a
                href="/auth/logout"
                className={buttonVariants({
                  variant: "ghost",
                  size: "sm",
                  className:
                    "gap-1.5 text-xs text-muted-foreground hover:text-destructive h-8 px-2.5 rounded-lg",
                })}
                title="Đăng xuất khỏi IAM"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span className="hidden md:inline">Đăng xuất</span>
              </a>
            </div>
          ) : (
            <Button
              size="sm"
              asChild
              className="rounded-lg h-8 px-3.5 text-xs font-semibold gap-1.5 cursor-pointer"
            >
              <Link href="/login">
                <span>Đăng nhập</span>
                <ArrowRight className="h-3 w-3" />
              </Link>
            </Button>
          )}

          <ModeToggle />

          {/* Mobile Popover Nav */}
          <div className="md:hidden">
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="h-8 w-8 rounded-lg"
              aria-label="Mở menu điều hướng"
              popoverTarget="landing-mobile-menu"
            >
              <Menu className="h-4 w-4" />
            </Button>
            <nav
              id="landing-mobile-menu"
              popover="auto"
              aria-label="Mobile Navigation"
              className="fixed inset-x-4 top-16 m-0 rounded-2xl border border-border bg-card p-3 shadow-xl text-foreground"
            >
              <div className="flex flex-col gap-1">
                {NAV_LINKS.map((item) =>
                  item.isRoute ? (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-medium hover:bg-muted transition-colors"
                    >
                      <Code2 className="h-4 w-4 text-primary" />
                      <span>{item.label}</span>
                    </Link>
                  ) : (
                    <a
                      key={item.href}
                      href={item.href}
                      className="rounded-xl px-3 py-2.5 text-sm font-medium hover:bg-muted transition-colors"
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
