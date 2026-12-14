"use client";

import { ChevronRight } from "lucide-react";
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
    <div className="min-h-screen bg-background text-foreground transition-colors selection:bg-primary/20 selection:text-primary">
      <DeveloperHubHeader
        user={user}
        activeTab={activeTab}
        onTabChange={changeTab}
      />

      <main className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        {activeTab === "api" && (
          <div className="space-y-12">
            {/* Clean Hero + SDK Bar */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-border">
              <div className="space-y-2.5 max-w-2xl">
                <p className="font-mono text-xs text-muted-foreground">
                  OAuth 2.0 PKCE · OpenID Connect · RS256 JWKS
                </p>
                <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-foreground leading-[1.1]">
                  Tài liệu tích hợp &amp; Nguyên lý hoạt động
                </h1>
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                  Tổng quan luồng xác thực PKCE, cách verify JWT local qua JWKS
                  và đặc tả chi tiết các REST endpoints.
                </p>
              </div>

              <div className="inline-flex items-center gap-3 rounded-full bg-card px-4 py-2 shrink-0">
                <span className="text-xs text-muted-foreground">SDK:</span>
                <code className="font-mono text-xs font-medium text-foreground">
                  bun add @vntez/sdk
                </code>
              </div>
            </div>

            {/* Mobile Quick Jump */}
            <div className="flex lg:hidden items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
              {DOC_SECTIONS.flatMap((group) => group.items).map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="shrink-0 rounded-full bg-card px-3.5 py-1.5 text-xs font-normal text-muted-foreground hover:text-foreground transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </div>

            {/* Two-Column Docs Layout: Borderless Sticky Sidebar (w-60) + Content */}
            <div className="grid grid-cols-1 lg:grid-cols-[240px_minmax(0,1fr)] gap-10 xl:gap-12 items-start">
              <aside className="hidden lg:block sticky top-18 w-60 space-y-6">
                {DOC_SECTIONS.map((group) => (
                  <div key={group.group} className="space-y-1.5">
                    <h3 className="px-2.5 font-mono text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                      {group.group}
                    </h3>
                    <nav className="space-y-0.5">
                      {group.items.map((item) => (
                        <a
                          key={item.id}
                          href={`#${item.id}`}
                          className="block rounded-lg px-2.5 py-1.5 text-[13px] font-normal text-muted-foreground hover:bg-card hover:text-foreground transition-colors"
                        >
                          {item.label}
                        </a>
                      ))}
                    </nav>
                  </div>
                ))}
              </aside>

              <div className="space-y-16 min-w-0">
                <PkceFlowDiagram />
                <JwtVerificationSection gatewayUrl={siteUrl} />
                <SecurityArchitectureSection />

                <section className="pt-8 border-t border-border space-y-6">
                  <div className="space-y-1.5">
                    <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-foreground">
                      Đặc tả REST Endpoints
                    </h2>
                    <p className="text-sm text-muted-foreground">
                      Chi tiết tham số request/response khi tự triển khai giao
                      thức ở tầng thấp.
                    </p>
                  </div>
                  <EndpointsSpecCards gatewayUrl={siteUrl} />
                </section>

                {/* Flat Bottom Banner */}
                <div className="rounded-2xl bg-card p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
                  <div className="space-y-1 text-center sm:text-left">
                    <h3 className="font-display text-lg font-semibold tracking-[-0.01em] text-foreground">
                      Cần mẫu Prompt cho AI để sinh mã tự động?
                    </h3>
                    <p className="text-xs sm:text-sm text-muted-foreground">
                      Chuyển sang tab &quot;Prompts AI&quot; để sao chép prompt
                      tối ưu cho Cursor, Claude Code, Windsurf.
                    </p>
                  </div>

                  <div className="flex items-center gap-4 shrink-0">
                    <Button
                      size="sm"
                      onClick={() => changeTab("prompts")}
                      className="rounded-full px-5 h-9 text-xs font-medium"
                    >
                      Xem Prompts AI
                    </Button>
                    <a
                      href="https://vntez-console.vercel.app"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-0.5 text-xs font-normal text-primary hover:underline underline-offset-4"
                    >
                      <span>Mở VNTEZ Console</span>
                      <ChevronRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "prompts" && <AiPromptsTab />}
      </main>
    </div>
  );
}
