import { NextResponse } from "next/server";
import { verifyAccessToken } from "@/lib/oauth/jwt";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { resolveUserInfo } from "@/lib/security/userinfo";
import { SecurityResolutionError } from "@/lib/security/identity";

const headers = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-App-Id", "Cache-Control": "no-store", Pragma: "no-cache" };
export function OPTIONS() { return new NextResponse(null, { status: 204, headers }); }
async function handleUserInfo(req: Request) {
  const match = /^Bearer ([^\s]+)$/.exec(req.headers.get("Authorization") || "");
  if (!match) return NextResponse.json({ error: "invalid_token" }, { status: 401, headers });
  let claims;
  try {
    const queryApp = new URL(req.url).searchParams.get("app_id"), headerApp = req.headers.get("X-App-Id");
    if (headerApp && queryApp && headerApp !== queryApp) throw new Error();
    claims = verifyAccessToken(match[1], headerApp || queryApp || undefined);
  } catch { return NextResponse.json({ error: "invalid_token" }, { status: 401, headers }); }
  try { return NextResponse.json(await resolveUserInfo(supabaseAdmin, claims.sub, claims.aud), { headers }); }
  catch (error) {
    const status = error instanceof SecurityResolutionError ? error.status : 503;
    return NextResponse.json({ error: status === 401 ? "invalid_token" : "temporarily_unavailable" }, { status, headers });
  }
}
export const GET = handleUserInfo;
export const POST = handleUserInfo;
