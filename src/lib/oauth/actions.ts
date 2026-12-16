"use server";

import { assertAuthorizationPkce, redirectMatches, validRedirectUri } from "../security/oauth";
import crypto from "node:crypto";
import { revalidatePath } from "next/cache";
import {
  createApp,
  deleteOAuthClient,
  getApp,
  saveOAuthCode,
} from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";
import { requireGlobalAdmin } from "../security/require-admin";
import { requireActiveIdentity } from "../security/identity";
import { supabaseAdmin } from "../supabase/admin";
import { recordIamAuditLog, upsertOAuthConsent } from "../supabase/consents-audit";
import { hashClientSecret } from "../security/credentials";

/**
 * Server Action xử lý người dùng nhấn "Cho phép / Ủy quyền"
 */
export async function authorizeAppAction(params: {
  clientId?: string;
  appId?: string;
  redirectUri: string;
  state?: string;
  codeChallenge?: string;
  codeChallengeMethod?: string;
  scope?: string;
}) {
  const supabase = await createClient();
  const {
    data: { user }, error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    throw new Error("Người dùng chưa đăng nhập");
  }

  await requireActiveIdentity(supabaseAdmin, user.id);

  if (params.appId && params.clientId && params.appId !== params.clientId) throw new Error("Conflicting client identifiers");
  assertAuthorizationPkce(params.codeChallenge, params.codeChallengeMethod);
  const targetAppId = params.appId || params.clientId;
  if (!targetAppId) {
    throw new Error("Thiếu mã định danh ứng dụng (app_id)");
  }

  const client = await getApp(targetAppId);
  if (!client) {
    throw new Error(`Ứng dụng "${targetAppId}" không tồn tại`);
  }

  if (client.status && client.status !== "active") {
    throw new Error(
      `Ứng dụng "${client.name}" hiện đang tạm ngừng hoặc không khả dụng`,
    );
  }

  // Đối chiếu redirect_uri có khớp với danh sách đã đăng ký
  const isMatch = redirectMatches(client.redirect_uris, params.redirectUri, client.client_type);

  if (!isMatch) {
    throw new Error("Redirect URI không khớp với cấu hình của ứng dụng");
  }

  // 3. Sinh một mã ngẫu nhiên bảo mật cao (32 bytes / 256 bits, encoded as hex)
  const authCode = crypto.randomBytes(32).toString("hex");

  // Thời gian hết hạn sau 5 phút
  const expiresAt = new Date(Date.now() + 5 * 60 * 1000).toISOString();

  // 4. Lưu vào bảng oauth_codes
  const saved = await saveOAuthCode({
    code: authCode,
    client_id: targetAppId,
    user_id: user.id,
    code_challenge: params.codeChallenge,
    code_challenge_method: "S256",
    redirect_uri: params.redirectUri,
    expires_at: expiresAt,
  });

  if (!saved) {
    throw new Error("Không thể khởi tạo mã xác thực OAuth");
  }

  await upsertOAuthConsent(user.id, targetAppId, params.scope);
  await recordIamAuditLog({
    actorId: user.id,
    appId: targetAppId,
    action: "oauth.consent.granted",
    targetType: "oauth_consent",
    targetId: targetAppId,
    changes: { scope: params.scope || "openid profile email" },
  });

  // 5. Chuẩn bị URL chuyển hướng
  const redirectUrl = new URL(params.redirectUri);
  redirectUrl.searchParams.set("code", authCode);
  if (params.state) {
    redirectUrl.searchParams.set("state", params.state);
  }
  redirectUrl.searchParams.set("app_id", targetAppId);

  return { redirectUrl: redirectUrl.toString() };
}

/**
 * Server action tạo ứng dụng Client mới (Chỉ dành cho Admin)
 */
export async function createClientAction(formData: FormData) {
  await requireGlobalAdmin();

  const name = formData.get("name")?.toString().trim();
  const redirectUrisRaw = formData.get("redirect_uris")?.toString().trim();
  const isConfidential = formData.get("is_confidential") === "true";
  const description = formData.get("description")?.toString().trim() || null;

  if (!name || !redirectUrisRaw) {
    return { error: "Vui lòng nhập tên ứng dụng và ít nhất 1 Redirect URI" };
  }

  const redirect_uris = redirectUrisRaw
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);

  if (redirect_uris.length === 0 || !redirect_uris.every(uri => validRedirectUri(uri, isConfidential ? "confidential" : "public"))) {
    return { error: "Redirect URI không hợp lệ" };
  }

  // Sinh client_id
  const clientId = `vntez_${crypto.randomBytes(12).toString("hex")}`;

  // Nếu là confidential client, sinh secret
  let clientSecret: string | null = null;
  let clientSecretHash: string | null = null;

  if (isConfidential) {
    clientSecret = `vntez_sec_${crypto.randomBytes(24).toString("hex")}`;
    // Băm SHA256 để lưu trữ an toàn
    clientSecretHash = await hashClientSecret(clientSecret);
  }

  const { data, error } = await createApp({
    id: clientId,
    name,
    redirect_uris,
    app_secret: clientSecretHash,
    client_type: isConfidential ? "confidential" : "public",
    description: description || undefined,
    is_internal: false,
    status: "active",
  });

  if (error || !data) {
    return { error: error || "Không thể tạo ứng dụng OAuth" };
  }

  revalidatePath("/developers");
  revalidatePath("/");

  return {
    success: true,
    client: data,
    generatedSecret: clientSecret,
  };
}

/**
 * Server action xóa ứng dụng OAuth (Chỉ dành cho Admin)
 */
export async function deleteClientAction(clientId: string) {
  await requireGlobalAdmin();

  const success = await deleteOAuthClient(clientId);
  if (!success) {
    return { error: "Không thể xóa ứng dụng" };
  }

  revalidatePath("/developers");
  revalidatePath("/");

  return { success: true };
}
