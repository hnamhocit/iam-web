import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { ModeToggle } from "@/components/ThemeToggle";
import { VntezLogo } from "@/components/ui/vntez-logo";

export type LegalAccent = "primary" | "success" | "info";

const pad = (n: number) => String(n).padStart(2, "0");

export function LegalSection({
  n,
  title,
  children,
}: {
  n?: number;
  title: string;
  accent?: LegalAccent;
  children: ReactNode;
}) {
  return (
    <section className="pt-8 border-t border-border">
      <header className="mb-4 flex items-baseline gap-3">
        {n != null && (
          <span className="font-mono text-xs text-muted-foreground tabular-nums">
            {pad(n)}
          </span>
        )}
        <h2 className="font-display text-xl font-semibold tracking-[-0.02em] text-foreground">
          {title}
        </h2>
      </header>

      <div className="space-y-3 text-[15px] leading-7 text-muted-foreground [&_strong]:text-foreground [&_strong]:font-semibold [&_ol]:list-decimal [&_ol]:space-y-2 [&_ol]:pl-5 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
        {children}
      </div>
    </section>
  );
}

export function LegalChip({
  children,
}: {
  accent?: LegalAccent;
  children: ReactNode;
}) {
  return (
    <span className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">
      {children}
    </span>
  );
}

export function LegalShell({
  title,
  updatedAt,
  badge,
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
  return (
    <div className="min-h-screen w-full bg-background text-foreground transition-colors">
      {/* Translucent Full-Width Top Bar (matches global header width) */}
      <header className="sticky top-0 z-40 w-full bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between gap-3 px-6">
          <Link
            href="/"
            className="flex items-center gap-2 hover:opacity-85 transition-opacity"
          >
            <VntezLogo size={22} />
            <span className="font-display text-[15px] font-semibold tracking-[-0.02em] text-foreground">
              VNTEZ{" "}
              <span className="font-mono text-[11px] font-medium text-muted-foreground">
                IAM
              </span>
            </span>
          </Link>

          <div className="flex items-center gap-2">
            <Link
              href={backHref}
              className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-normal text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Quay lại</span>
            </Link>
            <ModeToggle />
          </div>
        </div>
      </header>

      {/* Narrow Editorial Reading Column */}
      <main className="mx-auto w-full max-w-3xl px-6 pt-16 pb-28">
        <header className="mb-10 space-y-3">
          <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-muted-foreground">
            {badge}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-foreground leading-[1.1]">
            {title}
          </h1>
          <p className="text-sm text-muted-foreground">
            Cập nhật lần cuối:{" "}
            <span className="font-mono text-foreground">{updatedAt}</span>
          </p>
        </header>

        <article className="space-y-8">{children}</article>

        <footer className="mt-16 flex flex-col gap-3 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} VNTEZ Cloud. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <Link
              href="/"
              className="text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              Trang chủ
            </Link>
            {footerLink && (
              <Link
                href={footerLink.href}
                className="text-xs font-medium text-primary hover:underline underline-offset-4"
              >
                {footerLink.label}
              </Link>
            )}
          </div>
        </footer>
      </main>
    </div>
  );
}
