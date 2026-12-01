import { NextResponse } from "next/server";
import { signAccessToken } from "@/lib/oauth/jwt";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { exchangeAuthorizationCode } from "@/lib/security/exchange";
import { normalizeTokenRequest, OAuthProtocolError, readTokenBody } from "@/lib/security/oauth";
const headers = {
  "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization", "Cache-Control": "no-store", Pragma: "no-cache",
};
export function OPTIONS() { return new NextResponse(null, { status: 204, headers }); }
export async function POST(req: Request) {
  try {
    const body = await readTokenBody(req);
    const input = normalizeTokenRequest(body, req.headers.get("Authorization"));
    const result = await exchangeAuthorizationCode(supabaseAdmin, input, (userId, clientId) => signAccessToken({ userId, clientId }));
    return NextResponse.json(result, { headers });
  } catch (err) {
    if (err instanceof OAuthProtocolError) return NextResponse.json({ error: err.error, error_description: err.message }, { status: err.status, headers: { ...headers, ...(err.status === 401 ? { "WWW-Authenticate": 'Basic realm="VNTEZ IAM"' } : {}) } });
    return NextResponse.json({ error: "server_error", error_description: "Token operation failed" }, { status: 500, headers });
  }
}
