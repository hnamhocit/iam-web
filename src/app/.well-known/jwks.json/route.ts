import crypto from "node:crypto";
import { NextResponse } from "next/server";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Access-Control-Allow-Headers": "*",
};

export async function OPTIONS() {
  return new NextResponse(null, {
    status: 204,
    headers: corsHeaders,
  });
}

function getRsaJwk(): Record<string, unknown> | null {
  const publicPem = process.env.VNTEZ_JWT_PUBLIC_KEY;
  const privatePem = process.env.VNTEZ_JWT_PRIVATE_KEY;
  if (!publicPem && !privatePem) return null;

  try {
    let keyObject: crypto.KeyObject;
    if (publicPem) {
      keyObject = crypto.createPublicKey(publicPem);
    } else if (privatePem) {
      keyObject = crypto.createPublicKey(crypto.createPrivateKey(privatePem));
    } else {
      return null;
    }

    if (
      keyObject.asymmetricKeyType !== "rsa" ||
      (keyObject.asymmetricKeyDetails?.modulusLength ?? 0) < 2048
    ) {
      return null;
    }

    const jwk = keyObject.export({ format: "jwk" }) as Record<string, unknown>;
    const spkiDer = keyObject.export({ type: "spki", format: "der" });
    const kid = crypto
      .createHash("sha256")
      .update(spkiDer)
      .digest("base64url")
      .slice(0, 16);

    return {
      ...jwk,
      kid,
      use: "sig",
      alg: "RS256",
    };
  } catch {
    return null;
  }
}

export async function GET() {
  const jwk = getRsaJwk();

  return NextResponse.json(
    { keys: jwk ? [jwk] : [] },
    {
      status: 200,
      headers: {
        ...corsHeaders,
        "Content-Type": "application/json",
        "Cache-Control": "public, max-age=3600",
      },
    },
  );
}
