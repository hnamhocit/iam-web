import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { ModeToggle } from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import { VntezLogo } from "@/components/ui/vntez-logo";

export type LegalAccent = "primary" | "success" | "info";

const A: Record<
  LegalAccent,
  {
    numBadge: string;
    marker: string;
    link: string;
    chip: string;
    badge: string;
  }
> = {
  primary: {
    numBadge: "border-primary/25 bg-primary/10 text-primary",
    marker: "[&_li::marker]:text-primary",
    link: "text-primary decoration-primary/30 underline-offset-4 hover:decoration-primary/70",
    chip: "border-primary/25 bg-primary/10 text-primary",
    badge: "border-primary/25 bg-primary/10 text-primary",
  },
  success: {
    numBadge: "border-emerald-500/25 bg-emerald-500/10 text-emerald-500",
    marker: "[&_li::marker]:text-emerald-500",
    link: "text-emerald-500 decoration-emerald-500/30 underline-offset-4 hover:decoration-emerald-500/70",
    chip: "border-emerald-500/25 bg-emerald-500/10 text-emerald-500",
    badge: "border-emerald-500/25 bg-emerald-500/10 text-emerald-500",
  },
  info: {
    numBadge: "border-sky-500/25 bg-sky-500/10 text-sky-500",
    marker: "[&_li::marker]:text-sky-500",
    link: "text-sky-500 decoration-sky-500/30 underline-offset-4 hover:decoration-sky-500/70",
    chip: "border-sky-500/25 bg-sky-500/10 text-sky-500",
    badge: "border-sky-500/25 bg-sky-500/10 text-sky-500",
  },
};

const pad = (n: number) => String(n).padStart(2, "0");

export function LegalSection({
  n,
  title,
  accent = "primary",
  children,
}: {
  n?: number;
  title: string;
  accent?: LegalAccent;
  children: ReactNode;
}) {
  const a = A[accent];
  return (
    <section className="rounded-2xl border border-border bg-card p-6 sm:p-8 shadow-xs">
      <header className="mb-4 flex items-center gap-3 border-b border-border/60 pb-3.5">
        {n != null && (
          <span
            className={`inline-flex h-6 min-w-6 items-center justify-center rounded-md border px-1.5 font-mono text-xs font-bold tabular-nums ${a.numBadge}`}
          >
            {pad(n)}
          </span>
        )}
        <h2 className="font-display text-lg sm:text-xl font-bold tracking-tight text-foreground">
          {title}
        </h2>
      </header>

      <div
        className={`space-y-3 text-sm sm:text-[15px] leading-7 text-muted-foreground [&_strong]:text-foreground [&_strong]:font-semibold [&_ol]:list-decimal [&_ol]:space-y-2 [&_ol]:pl-5 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5 ${a.marker}`}
      >
        {children}
      </div>
    </section>
  );
}

export function LegalChip({
  accent = "primary",
  children,
}: {
  accent?: LegalAccent;
  children: ReactNode;
}) {
  const a = A[accent];
  return (
    <span
      className={`rounded-full border px-2.5 py-1 text-xs font-semibold ${a.chip}`}
    >
      {children}
    </span>
  );
}

export function LegalShell({
  title,
  updatedAt,
  badge,
  accent = "primary",
  backHref = "/",
  footerLink,
  children,
}: {
  title: string;
  updatedAt: string;
  badge: string;
  accent?: LegalAccent;
  backHref?: string;
  footerLink?: { href: string; label: string };
  children: ReactNode;
}) {
  const a = A[accent];
  return (
    <div className="min-h-screen w-full bg-background text-foreground transition-colors">
      {/* Compact Sticky Top Bar */}
      <div className="sticky top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur-xl">
        <div className="mx-auto flex h-14 w-full max-w-4xl items-center justify-between gap-3 px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="flex items-center gap-2 text-sm font-bold text-foreground hover:opacity-85 transition-opacity"
            >
              <VntezLogo size={24} />
              <span className="font-display">VNTEZ</span>
              <span className="rounded-md border border-primary/30 bg-primary/10 px-1.5 py-0.5 font-mono text-[10px] font-bold text-primary">
                IAM
              </span>
            </Link>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              asChild
              className="h-8 gap-1.5 rounded-lg text-xs text-muted-foreground hover:text-foreground"
            >
              <Link href={backHref}>
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Quay lại</span>
              </Link>
            </Button>
            <ModeToggle />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="mx-auto w-full max-w-4xl px-4 sm:px-6 py-10 sm:py-16">
        <header className="mb-10 space-y-4 border-b border-border/60 pb-8">
          <div className="flex flex-wrap items-center gap-3">
            <span
              className={`inline-flex items-center rounded-full border px-3 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wider ${a.badge}`}
            >
              {badge}
            </span>
            <span className="text-xs text-muted-foreground">
              Cập nhật lần cuối:{" "}
              <span className="font-mono font-medium text-foreground">
                {updatedAt}
              </span>
            </span>
          </div>

          <h1 className="font-display text-3xl sm:text-5xl font-black tracking-tight text-foreground">
            {title}
          </h1>
        </header>

        <article className="space-y-6">{children}</article>

        <footer className="mt-14 flex flex-col gap-3 border-t border-border/60 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} VNTEZ Cloud. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Trang chủ
            </Link>
            {footerLink && (
              <Link
                href={footerLink.href}
                className={`text-sm font-semibold underline ${a.link}`}
              >
                {footerLink.label}
              </Link>
            )}
          </div>
        </footer>
      </div>
    </div>
  );
}
