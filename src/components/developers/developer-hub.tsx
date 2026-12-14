"use client";

import { ExternalLink, Package, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { AiPromptsTab } from "./ai-prompts-tab";
import { DeveloperHubHeader } from "./developer-hub-header";
import { EndpointsSpecCards } from "./endpoints-spec-cards";
import { JwtVerificationSection } from "./jwt-verification-section";
import { PkceFlowDiagram } from "./pkce-flow-diagram";
import { SecurityArchitectureSection } from "./security-architecture-section";

export { MASTER_PROMPT } from "./developer-hub-data";

interface DeveloperHubProps {
  user: {
    id: string;
    email: string;
    name: string;
    avatar: string | null;
  } | null;
  siteUrl?: string;
}

const DOC_SECTIONS = [
  {
    group: "Nguyên lý hoạt động",
    items: [
      { id: "flow", label: "1. Luồng OAuth 2.0 PKCE" },
      { id: "jwt-verify", label: "2. Verify JWT Local & JWKS" },
      { id: "security", label: "3. Kiến trúc bảo mật" },
    ],
  },
  {
    group: "API Endpoints",
    items: [
      { id: "ep-authorize", label: "GET /oauth/authorize" },
      { id: "ep-token", label: "POST /oauth/token" },
      { id: "ep-userinfo", label: "GET /oauth/userinfo" },
      { id: "ep-logout", label: "GET/POST /auth/logout" },
      { id: "ep-discovery", label: "OIDC Discovery & JWKS" },
    ],
  },
];

export function DeveloperHub({ user, siteUrl }: DeveloperHubProps) {
  const [activeTab, setActiveTab] = useState<"api" | "prompts">("api");

  // Read query param ?tab=prompts from URL
  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const tab = params.get("tab");
      if (tab === "prompts" || tab === "api") {
        setActiveTab(tab);
      }
    }
  }, []);

  const changeTab = (tab: "api" | "prompts") => {
    setActiveTab(tab);
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      url.searchParams.set("tab", tab);
      window.history.replaceState(null, "", url.toString());
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors selection:bg-primary/25 selection:text-primary">
      <DeveloperHubHeader
        user={user}
        activeTab={activeTab}
        onTabChange={changeTab}
      />

      <main className="w-full max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-8 sm:py-12">
        {/* TAB 1: Tài liệu API & Nguyên lý hoạt động */}
        {activeTab === "api" && (
          <div className="space-y-8">
            {/* Compact Hero + SDK Quick Bar */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-border/60">
              <div className="space-y-2 max-w-2xl">
                <span className="inline-flex items-center rounded-full border border-primary/25 bg-primary/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-primary">
                  OAuth 2.0 PKCE · OpenID Connect
                </span>
                <h1 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-foreground">
                  Tài liệu tích hợp &amp; Nguyên lý hoạt động
                </h1>
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                  Tổng quan luồng xác thực PKCE, cách verify JWT local qua JWKS
                  và đặc tả chi tiết các REST endpoints.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 rounded-xl border border-border bg-card px-4 py-3 shadow-xs shrink-0">
                <div className="flex items-center gap-2 text-xs font-semibold text-foreground">
                  <Package className="h-4 w-4 text-primary" />
                  <span>SDK tích hợp nhanh:</span>
                </div>
                <code className="rounded-lg border border-border bg-muted px-2.5 py-1 font-mono text-xs text-foreground">
                  bun add @vntez/sdk
                </code>
              </div>
            </div>

            {/* Mobile Section Quick Jump */}
            <div className="flex lg:hidden items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
              {DOC_SECTIONS.flatMap((group) => group.items).map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="shrink-0 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium text-muted-foreground hover:border-primary/40 hover:text-primary transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </div>

            {/* Two-Column Docs Layout: Sticky Sidebar TOC + Main Content */}
            <div className="grid grid-cols-1 lg:grid-cols-[240px_minmax(0,1fr)] gap-8 xl:gap-10 items-start">
              <aside className="hidden lg:block sticky top-20 space-y-6 rounded-2xl border border-border bg-card/50 p-4">
                {DOC_SECTIONS.map((group) => (
                  <div key={group.group} className="space-y-2">
                    <h3 className="px-2 font-mono text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                      {group.group}
                    </h3>
                    <nav className="space-y-1">
                      {group.items.map((item) => (
                        <a
                          key={item.id}
                          href={`#${item.id}`}
                          className="block rounded-lg px-2.5 py-1.5 text-xs font-medium text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
                        >
                          {item.label}
                        </a>
                      ))}
                    </nav>
                  </div>
                ))}
              </aside>

              <div className="space-y-10 min-w-0">
                <PkceFlowDiagram />
                <JwtVerificationSection gatewayUrl={siteUrl} />
                <SecurityArchitectureSection />

                <div className="pt-2 space-y-6">
                  <div className="space-y-1">
                    <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                      Đặc tả REST Endpoints
                    </h2>
                    <p className="text-sm text-muted-foreground">
                      Chi tiết tham số request/response khi tự triển khai giao
                      thức ở tầng thấp.
                    </p>
                  </div>
                  <EndpointsSpecCards gatewayUrl={siteUrl} />
                </div>

                {/* Support / Quick Action Footer Card */}
                <div className="rounded-2xl border border-border/80 bg-muted/20 p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
                  <div className="space-y-1.5 text-center sm:text-left">
                    <h3 className="font-display text-lg sm:text-xl font-bold text-foreground">
                      Cần mẫu Prompt cho AI để sinh mã tự động?
                    </h3>
                    <p className="text-xs sm:text-sm text-muted-foreground">
                      Chuyển sang tab &quot;Prompts AI&quot; để copy 1-click
                      prompt tối ưu cho Cursor, Claude Code, Windsurf.
                    </p>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => changeTab("prompts")}
                      className="rounded-xl font-semibold gap-1.5 h-9"
                    >
                      <Sparkles className="size-4 text-primary" />
                      <span>Xem Prompts AI</span>
                    </Button>
                    <Button
                      size="sm"
                      asChild
                      className="rounded-xl font-semibold shadow-xs h-9"
                    >
                      <a
                        href="https://vntez-console.vercel.app"
                        target="_blank"
                        rel="noreferrer"
                        className="gap-1.5"
                      >
                        <span>Mở VNTEZ Console</span>
                        <ExternalLink className="size-3.5" />
                      </a>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: Prompts cho AI */}
        {activeTab === "prompts" && <AiPromptsTab />}
      </main>
    </div>
  );
}
