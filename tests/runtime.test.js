import { test, expect, mock, afterAll } from "bun:test";
import { generateKeyPairSync, randomBytes, createHash } from "node:crypto";
import { hashClientSecret } from "../src/lib/security/credentials";
import { signAccessToken, verifyAccessToken } from "../src/lib/oauth/jwt";

const originalFetch = globalThis.fetch;
const savedEnv = { ...process.env };
afterAll(() => { globalThis.fetch = originalFetch; process.env = savedEnv; });
Object.assign(process.env, { NEXT_PUBLIC_SUPABASE_URL: "https://supabase.test", SUPABASE_SERVICE_ROLE_KEY: "synthetic-service-key", NEXT_PUBLIC_SITE_URL: "https://issuer.test", VNTEZ_JWT_ISSUER: "https://issuer.test", VNTEZ_JWT_SECRET: randomBytes(32).toString("hex") });
delete process.env.VNTEZ_JWT_PRIVATE_KEY; delete process.env.VNTEZ_JWT_PUBLIC_KEY;
let codeWrites = 0, codeInsertFailure = false;
let user = null, membership = [], failLookup = false, schemaError = false, writes = 0, storedApp, storedCode;
mock.module("../src/lib/supabase/server", () => ({ createClient: async () => ({ auth: { getUser: async () => ({ data: { user }, error: null }), exchangeCodeForSession: async () => ({ error: null }), signOut: async () => ({ error: null }) } }) }));
mock.module("next/cache", () => ({ revalidatePath() {} }));
const json = (data, status = 200) => new Response(JSON.stringify(data), { status, headers: { "Content-Type": "application/json" } });
globalThis.fetch = async (input, init = {}) => {
  const url = new URL(typeof input === "string" ? input : input.url || input.toString());
  if (url.hostname !== "supabase.test") throw new Error("Network outside test fixture blocked");
  if (url.pathname.startsWith("/auth/v1/admin/users/")) return json({ id: decodeURIComponent(url.pathname.split("/").pop()), role: "authenticated" });
  const method = init.method || "GET";
  if (url.pathname.endsWith("/iam_user_roles")) {
    const scope = url.searchParams.get("app_id");
    const rows = scope ? membership.filter(r => scope === "is.null" ? r.app_id === null : r.app_id === scope.slice(3)) : membership;
    return failLookup ? json({ message: "lookup unavailable" }, 400) : json(rows);
  }
  if (url.pathname.endsWith("/iam_roles")) return json([{ id: "admin", app_id: null }]);
  if (url.pathname.endsWith("/iam_role_permissions")) return json([]);
  if (url.pathname.endsWith("/apps")) {
    if (method === "POST") {
      writes++;
      if (schemaError) return json({ message: "Could not find the 'app_secret' column of 'apps'" }, 400);
      storedApp = JSON.parse(init.body)[0]; return json(storedApp);
    }
    if (method === "DELETE") { writes++; return json(null); }
    return json(url.searchParams.has("id") ? storedApp : [storedApp]);
  }
  if (url.pathname.endsWith("/rpc/consume_oauth_code_v1")) {
    const args = JSON.parse(init.body);
    if (storedCode.used || storedCode.client_id !== args.p_client_id || storedCode.redirect_uri !== args.p_redirect_uri || storedCode.code_challenge !== args.p_challenge) return json([]);
    storedCode.used = true; return json([{ user_id: storedCode.user_id }]);
  }
  if (url.pathname.endsWith("/oauth_codes") && method === "POST") {
    codeWrites++;
    if (codeInsertFailure) return json({ message: "fixture insert failed" }, 400);
    storedCode = JSON.parse(init.body)[0]; return json(null);
  }
  if (url.pathname.endsWith("/oauth_codes")) return json(method === "PATCH" ? null : storedCode);
  throw new Error("Unhandled test fixture request");
};
const { createClientAction, deleteClientAction, authorizeAppAction } = await import("../src/lib/oauth/actions");
const { listOAuthClients, getOAuthClient, createApp } = await import("../src/lib/supabase/admin");
const { POST } = await import("../src/app/oauth/token/route");
const form = () => { const f = new FormData(); f.set("name", "Test client"); f.set("redirect_uris", "https://client.test/cb"); f.set("is_confidential", "true"); f.set("userId", "forged-admin"); f.set("role", "admin"); f.set("email", "forged@example.test"); return f; };

test("Web management actions require trusted global membership, ignoring forged body identity", async () => {
  for (const principal of [null, { id: "00000000-0000-4000-8000-000000000005", role: "authenticated" }]) {
    user = principal; membership = [];
    await expect(createClientAction(form())).rejects.toThrow();
    await expect(deleteClientAction("victim")).rejects.toThrow();
  }
  user = { id: "00000000-0000-4000-8000-000000000003", role: "authenticated" };
  membership = [{ role_id: "admin", app_id: "other-app" }];
  await expect(createClientAction(form())).rejects.toThrow();
  await expect(deleteClientAction("victim")).rejects.toThrow();
  failLookup = true;
  await expect(createClientAction(form())).rejects.toThrow(); failLookup = false;
  expect(writes).toBe(0);
  membership = [{ role_id: "admin", app_id: null }];
  const result = await createClientAction(form());
  expect(result.success).toBe(true);
  expect(result.client.app_secret).toBeUndefined();
  expect(result.client.client_secret_hash).toBeUndefined();
  expect(typeof result.generatedSecret).toBe("string");
  for (const dto of [...await listOAuthClients(), await getOAuthClient(storedApp.id)]) {
    expect(Object.keys(dto).some(key => /secret|hash/.test(key))).toBe(false);
  }
  expect((await deleteClientAction(storedApp.id)).success).toBe(true);
});

test("Web registration never retries without security fields", async () => {
  schemaError = true; writes = 0;
  const result = await createApp({ id: "test", name: "Test", redirect_uris: ["https://client.test/cb"], client_type: "confidential", app_secret: await hashClientSecret("synthetic") });
  expect(result.data).toBeNull(); expect(!!result.error).toBe(true); expect(writes).toBe(1);
  schemaError = false;
});

test("Web token endpoint rejects stored hash, accepts valid confidential and public PKCE flows", async () => {
  const secret = randomBytes(24).toString("hex");
  storedApp = { id: "test-client", client_type: "confidential", app_secret: await hashClientSecret(secret), status: "active", is_internal: false, redirect_uris: ["https://client.test/cb"] };
  storedCode = { code: "synthetic-code", client_id: storedApp.id, user_id: "00000000-0000-4000-8000-000000000001", redirect_uri: storedApp.redirect_uris[0], code_challenge: null, used: false, expires_at: new Date(Date.now() + 60000).toISOString() };
  const firstVerifier = randomBytes(32).toString("hex");
  storedCode.code_challenge = createHash("sha256").update(firstVerifier).digest("base64url");
  storedCode.code_challenge_method = "S256";
  const body = { code_verifier: firstVerifier, grant_type: "authorization_code", client_id: storedApp.id, code: storedCode.code, redirect_uri: storedCode.redirect_uri, client_secret: storedApp.app_secret };
  const exchange = body => POST(new Request("https://issuer.test/oauth/token", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }));
  expect((await exchange(body)).status).toBe(401);
  let response = await exchange({ ...body, client_secret: secret });
  expect(response.status).toBe(200);
  expect(verifyAccessToken((await response.json()).access_token).sub).toBe("00000000-0000-4000-8000-000000000001");
  expect((await exchange({ ...body, client_secret: secret })).status).toBe(400);
  const verifier = randomBytes(32).toString("hex");
  storedApp = { ...storedApp, client_type: "public", app_secret: null };
  storedCode = { ...storedCode, used: false, code_challenge: createHash("sha256").update(verifier).digest("base64url"), code_challenge_method: "S256" };
  response = await exchange({ ...body, client_secret: undefined, code_verifier: verifier });
  expect(response.status).toBe(200);
});

test("Web JWT rejects missing/invalid config and mismatched keys, preserves explicit HS256 and RSA", () => {
  const secret = process.env.VNTEZ_JWT_SECRET;
  const params = { userId: "00000000-0000-4000-8000-000000000001", clientId: "test-client" };
  const token = signAccessToken(params).accessToken;
  expect(verifyAccessToken(token).sub).toBe("00000000-0000-4000-8000-000000000001");
  delete process.env.VNTEZ_JWT_SECRET;
  expect(() => signAccessToken(params)).toThrow(); expect(() => verifyAccessToken(token)).toThrow();
  process.env.VNTEZ_JWT_SECRET = secret;
  process.env.VNTEZ_JWT_PRIVATE_KEY = "malformed";
  expect(() => signAccessToken(params)).toThrow(); expect(() => verifyAccessToken(token)).toThrow();
  const pair = generateKeyPairSync("rsa", { modulusLength: 2048, privateKeyEncoding: { type: "pkcs8", format: "pem" }, publicKeyEncoding: { type: "spki", format: "pem" } });
  process.env.VNTEZ_JWT_PRIVATE_KEY = pair.privateKey; process.env.VNTEZ_JWT_PUBLIC_KEY = pair.publicKey;
  expect(verifyAccessToken(signAccessToken(params).accessToken).sub).toBe("00000000-0000-4000-8000-000000000001");
  delete process.env.VNTEZ_JWT_PUBLIC_KEY;
  expect(verifyAccessToken(signAccessToken(params).accessToken).sub).toBe("00000000-0000-4000-8000-000000000001");
  process.env.VNTEZ_JWT_PUBLIC_KEY = generateKeyPairSync("rsa", { modulusLength: 2048, publicKeyEncoding: { type: "spki", format: "pem" } }).publicKey;
  expect(() => signAccessToken(params)).toThrow(); expect(() => verifyAccessToken(token)).toThrow();
  delete process.env.VNTEZ_JWT_PRIVATE_KEY; delete process.env.VNTEZ_JWT_PUBLIC_KEY;
});

test("authorization action validates exact redirect and S256 before writing code", async () => {
  user = { id: "00000000-0000-4000-8000-000000000001", role: "authenticated" };
  storedApp = { id: "authorize-test", name: "Test", client_type: "public", status: "active", is_internal: false, redirect_uris: ["https://client.test/callback?tenant=a"] };
  const challenge = createHash("sha256").update(randomBytes(32)).digest("base64url");
  const params = { clientId: storedApp.id, redirectUri: storedApp.redirect_uris[0], codeChallenge: challenge, codeChallengeMethod: "S256", state: "fixture-state" };
  for (const patch of [{ codeChallenge: undefined }, { codeChallengeMethod: undefined }, { codeChallengeMethod: "plain" }, { redirectUri: "https://client.test/callback?tenant=b" }, { redirectUri: "https://evil.test/callback" }]) {
    await expect(authorizeAppAction({ ...params, ...patch })).rejects.toThrow();
  }
  expect(codeWrites).toBe(0);
  const result = await authorizeAppAction(params);
  expect(new URL(result.redirectUrl).searchParams.has("code")).toBe(true);
  expect(new URL(result.redirectUrl).searchParams.get("state")).toBe("fixture-state");
  expect(new URL(result.redirectUrl).searchParams.get("tenant")).toBe("a");
  codeInsertFailure = true;
  await expect(authorizeAppAction(params)).rejects.toThrow(); codeInsertFailure = false;
});
test("callback/logout ignore hostile Host and reject untrusted return URLs", async () => {
  const { GET: callback } = await import("../src/app/auth/callback/route");
  const { GET: logout } = await import("../src/app/auth/logout/route");
  const headers = { Host: "evil.test", "x-forwarded-host": "evil.test", "x-forwarded-proto": "http" };
  const internal = await callback(new Request("https://issuer.test/auth/callback?code=fixture&redirect_url=%2Fsettings", { headers }));
  expect(internal.headers.get("Location")).toBe("https://issuer.test/settings");
  const external = await callback(new Request("https://issuer.test/auth/callback?code=fixture&redirect_url=https%3A%2F%2Fevil.test%2F", { headers }));
  expect(new URL(external.headers.get("Location")).hostname).toBe("vntez.vercel.app");
  const result = await logout(new Request("https://issuer.test/auth/logout?redirect_url=https%3A%2F%2Fevil.test%2F", { headers }));
  expect(result.headers.get("Location")).toBe("https://issuer.test/login?logged_out=true");
});
test("Web UserInfo rejects a valid token scoped to another application", async () => {
  const { GET } = await import("../src/app/oauth/userinfo/route");
  const { accessToken } = signAccessToken({ userId: "user", clientId: "app-a" });
  const response = await GET(new Request("https://issuer.test/oauth/userinfo?app_id=app-b", { headers: { Authorization: `Bearer ${accessToken}` } }));
  expect(response.status).toBe(401);
});

test("Web registration rejects unsafe redirects before inserting client records", async () => {
  user = { id: "00000000-0000-4000-8000-000000000004", role: "authenticated" }; membership = [{ role_id: "admin", app_id: null }];
  const before = writes;
  for (const uri of ["javascript:alert(1)", "http://remote.test/cb", "https://*.test/cb", "https://client.test/cb#fragment", "com.vntez.native:/callback"]) {
    const payload = form(); payload.set("redirect_uris",uri);
    expect(!!(await createClientAction(payload)).error).toBe(true);
  }
  expect(writes).toBe(before);
});
