import { assertAuthorizationPkce, validRedirectUri } from "../security/oauth";
import { ADMIN_CLIENT_FIELDS, AUTH_CLIENT_FIELDS, adminClientDTO, assertClientSecurity, assertClientWrite } from "../security/clients";
import {
  createClient as createSupabaseClient,
  type SupabaseClient,
} from "@supabase/supabase-js";

let _supabaseAdmin: SupabaseClient | null = null;
let _cachedUrl = "";

/**
 * Lấy hoặc khởi tạo Supabase Admin Client an toàn.
 * Requires an explicitly configured service-role client at request time.
 */
export function getAdminClient(): SupabaseClient {
  const currentUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL;
  const currentKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!currentUrl || !currentKey) throw new Error("Supabase administrative configuration missing");

  if (!_supabaseAdmin || _cachedUrl !== currentUrl) {
    _cachedUrl = currentUrl;
    _supabaseAdmin = createSupabaseClient(currentUrl, currentKey, {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    });
  }
  return _supabaseAdmin;
}

export const supabaseAdmin = new Proxy({} as SupabaseClient, {
  get(_target, prop, receiver) {
    const client = getAdminClient();
    const value = Reflect.get(client, prop, receiver);
    if (typeof value === "function") {
      return value.bind(client);
    }
    return value;
  },
});

// Legacy support (Deprecated - Use AppRecord instead)
export interface OAuthClientRecord {
  client_id: string;
  client_type?: "public" | "confidential";
  name: string;
  redirect_uris: string[];
  logo_url?: string | null;
  description?: string | null;
  is_internal?: boolean;
  status?: "active" | "inactive";
  created_at?: string;
}

// New App Record structure (từ bảng apps)
export interface AppRecord {
  id: string; // ví dụ: 'vntez', 'solotype'
  client_id?: string; // alias client_id = id
  app_secret?: string | null;
  client_type: "public" | "confidential";
  client_secret_hash?: string | null;
  name: string;
  redirect_uris: string[];
  logo_url?: string | null;
  avatar_url?: string | null;
  description?: string | null;
  status: "active" | "inactive";
  is_internal: boolean;
  roles?: string[];
  permissions?: Record<string, string[]>;
  created_at?: string;
  updated_at?: string;
}

export interface OAuthCodeRecord {
  code: string;
  client_id: string;
  user_id: string;
  code_challenge: string | null;
  code_challenge_method: string | null;
  redirect_uri: string;
  expires_at: string;
  used: boolean;
  created_at?: string;
}

/**
 * Tìm App theo app_id / client_id từ bảng apps
 */
export async function getApp(
  appId: string,
): Promise<(AppRecord & { client_id: string }) | null> {
  const { data: appData, error: appErr } = await supabaseAdmin
    .from("apps")
    .select(ADMIN_CLIENT_FIELDS)
    .eq("id", appId)
    .maybeSingle<AppRecord>();

  if (!appErr && appData) {
    if (!["public", "confidential"].includes(appData.client_type) || !["active", "inactive"].includes(appData.status) || typeof appData.is_internal !== "boolean" || !Array.isArray(appData.redirect_uris) || !appData.redirect_uris.every(uri => validRedirectUri(uri, appData.client_type))) return null;
    return {
      ...adminClientDTO(appData),
      client_id: appData.id,
    };
  }

  return null;
}

/**
 * Tìm ứng dụng OAuth theo client_id / app_id (Bảo lưu tương thích)
 */
export async function getOAuthClient(
  clientId: string,
): Promise<OAuthClientRecord | null> {
  const result = await getApp(clientId);
  if (result) {
    return {
      client_id: result.id,
      name: result.name,
      redirect_uris: result.redirect_uris || [],
      logo_url: result.logo_url || result.avatar_url || null,
      description: result.description || null,
      is_internal: result.is_internal,
      status: result.status,
      created_at: result.created_at,
    };
  }
  return null;
}

/**
 * Lấy danh sách các ứng dụng đã đăng ký từ bảng apps
 */
export async function listOAuthClients(): Promise<OAuthClientRecord[]> {
  const { data, error } = await supabaseAdmin
    .from("apps")
    .select(ADMIN_CLIENT_FIELDS)
    .order("created_at", { ascending: false });

  if (error || !data) {
    return [];
  }
  return (data as any[]).filter(app => ["public", "confidential"].includes(app.client_type)).map((app) => ({
    client_id: app.id,
    name: app.name,
    redirect_uris: app.redirect_uris || [],
    logo_url: app.logo_url || app.avatar_url || null,
    description: app.description || null,
    is_internal: app.is_internal,
    status: app.status,
    created_at: app.created_at,
  }));
}

/**
 * Tạo mới App trong bảng apps (mới)
 */
export async function createApp(app: {
  id: string;
  name: string;
  redirect_uris: string[];
  app_secret?: string | null;
  client_type: "public" | "confidential";
  logo_url?: string | null;
  description?: string | null;
  is_internal?: boolean;
  status?: "active" | "inactive";
  roles?: string[];
  permissions?: Record<string, string[]>;
}): Promise<{ data: AppRecord | null; error: string | null }> {
  const payload: Record<string, any> = {
    id: app.id,
    client_type: app.client_type,
    app_secret: app.app_secret ?? null,
    name: app.name,
    redirect_uris: app.redirect_uris,
    status: app.status || "active",
    is_internal: app.is_internal || false,
    description: app.description || "",
  };

  if (app.app_secret) {
    payload.app_secret = app.app_secret;
  }
  if (app.logo_url) {
    payload.avatar_url = app.logo_url;
  }
  if (app.description) {
    payload.description = app.description;
  }

  try {
    assertClientSecurity(payload);
    const { data, error } = await supabaseAdmin.from("apps").insert([payload])
      .select(AUTH_CLIENT_FIELDS).single();
    if (error || !data) return { data: null, error: "Client registration failed; verify required database schema" };
    assertClientWrite(data, payload);
    return { data: adminClientDTO(data) as AppRecord, error: null };
  } catch {
    return { data: null, error: "Client registration security validation failed" };
  }
}

/**
 * Tạo mới ứng dụng OAuth client (DEPRECATED - dùng createApp thay thế)
 */
export async function deleteApp(appId: string): Promise<boolean> {
  const { error } = await supabaseAdmin.from("apps").delete().eq("id", appId);

  return !error;
}

/**
 * Tạo mới ứng dụng OAuth client (Chuyển tiếp tới createApp trên bảng apps)
 */
export async function createOAuthClient(client: {
  client_id: string;
  name: string;
  redirect_uris: string[];
  client_secret_hash?: string | null;
  logo_url?: string | null;
  description?: string | null;
  is_internal?: boolean;
}): Promise<{ data: OAuthClientRecord | null; error: string | null }> {
  const res = await createApp({
    id: client.client_id,
    name: client.name,
    redirect_uris: client.redirect_uris,
    app_secret: client.client_secret_hash,
    client_type: client.client_secret_hash ? "confidential" : "public",
    logo_url: client.logo_url,
    description: client.description,
    is_internal: client.is_internal,
  });

  if (res.data) {
    return {
      data: {
        client_id: res.data.id,
        name: res.data.name,
        redirect_uris: res.data.redirect_uris,

        logo_url: res.data.logo_url,
        description: res.data.description,
        is_internal: res.data.is_internal,
        status: res.data.status,
        created_at: res.data.created_at,
      },
      error: null,
    };
  }

  return { data: null, error: res.error };
}

/**
 * Xóa ứng dụng OAuth / App theo id
 */
export async function deleteOAuthClient(clientId: string): Promise<boolean> {
  return deleteApp(clientId);
}

/**
 * Lưu Authorization Code tạm thời (hạn 5 phút)
 */
export async function saveOAuthCode(codeData: {
  code: string;
  client_id: string;
  user_id: string;
  code_challenge: string;
  code_challenge_method: "S256";
  redirect_uri: string;
  expires_at: string;
}): Promise<boolean> {
  assertAuthorizationPkce(codeData.code_challenge, codeData.code_challenge_method);
  const { error } = await supabaseAdmin.from("oauth_codes").insert([
    {
      ...codeData,
      used: false,
    },
  ]);

  if (error) {
    // Do not log raw database errors: constraint details can contain authorization codes.
    return false;
  }
  return true;
}
