import { supabaseAdmin } from "./admin";

function normalizeScopes(raw?: string | null): string[] {
  const tokens = (raw || "openid profile email")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  return Array.from(new Set(tokens.length > 0 ? tokens : ["openid", "profile", "email"]));
}

export async function hasMatchingOAuthConsent(
  userId: string,
  clientId: string,
  requestedScope?: string | null,
): Promise<boolean> {
  try {
    const { data, error } = await supabaseAdmin
      .from("oauth_consents")
      .select("scope")
      .eq("user_id", userId)
      .eq("client_id", clientId)
      .maybeSingle<{ scope: string }>();

    if (error || !data?.scope) return false;
    const granted = new Set(normalizeScopes(data.scope));
    return normalizeScopes(requestedScope).every((s) => granted.has(s));
  } catch {
    return false;
  }
}

export async function upsertOAuthConsent(
  userId: string,
  clientId: string,
  scope?: string | null,
): Promise<void> {
  try {
    const normalizedScope = normalizeScopes(scope).join(" ");
    const now = new Date().toISOString();
    await supabaseAdmin.from("oauth_consents").upsert(
      {
        user_id: userId,
        client_id: clientId,
        scope: normalizedScope,
        granted_at: now,
        updated_at: now,
      },
      { onConflict: "user_id,client_id" },
    );
  } catch (err) {
    console.warn("[oauth_consents] Failed to upsert consent:", err);
  }
}

export async function recordIamAuditLog(entry: {
  actorId?: string | null;
  appId?: string | null;
  action: string;
  targetType?: string | null;
  targetId?: string | null;
  changes?: Record<string, unknown>;
}): Promise<void> {
  try {
    await supabaseAdmin.from("audit_logs").insert({
      actor_id: entry.actorId ?? null,
      app_id: entry.appId ?? null,
      action: entry.action,
      target_type: entry.targetType ?? null,
      target_id: entry.targetId ?? null,
      changes: entry.changes ?? {},
    });
  } catch (err) {
    console.warn("[audit_logs] Failed to record IAM audit log:", err);
  }
}
