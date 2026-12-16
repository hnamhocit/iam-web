import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { LoginContent } from "@/components/login-content";
import { safeReturnTo } from "@/lib/redirect";
import { getApp, listOAuthClients } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Sign in — VNTEZ IAM",
  description:
    "Sign in once with your unified VNTEZ account across the VNTEZ ecosystem.",
  alternates: { canonical: "/login" },
};

async function resolveVerifiedRequestingApp(redirectUrl?: string) {
  const safe = safeReturnTo(redirectUrl);
  if (!safe || !safe.startsWith("/oauth/authorize")) return null;
  try {
    const parsed = new URL(safe, "https://vntez-iam.local");
    const targetAppId =
      parsed.searchParams.get("app_id") || parsed.searchParams.get("client_id");
    if (!targetAppId) return null;
    const app = await getApp(targetAppId);
    if (!app || app.status !== "active") return null;
    return {
      id: app.id,
      name: app.name,
      logoUrl: app.logo_url || app.avatar_url || null,
    };
  } catch {
    return null;
  }
}

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ redirect_url?: string; prompt?: string }>;
}) {
  await connection();
  const params = await searchParams;
  const forceReauth =
    params.prompt === "login" || params.prompt === "select_account";

  if (!forceReauth) {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (user) {
      const returnTo = safeReturnTo(params.redirect_url);
      if (returnTo) redirect(returnTo);
      redirect("/");
    }
  }

  const [requestingApp, allClients] = await Promise.all([
    resolveVerifiedRequestingApp(params.redirect_url),
    listOAuthClients().catch(() => []),
  ]);

  const ecosystemApps = allClients
    .filter((c) => c.status === "active")
    .slice(0, 6)
    .map((c) => ({
      id: c.client_id,
      name: c.name,
      logoUrl: c.logo_url ?? null,
    }));

  return (
    <LoginContent
      requestingApp={requestingApp}
      ecosystemApps={ecosystemApps}
    />
  );
}
