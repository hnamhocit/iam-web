import { configuredIssuer, assertAccessClaims, assertIssuance } from "../security/claims";
import crypto from "crypto";
import jwt from "jsonwebtoken";

/**
 * Lấy Issuer URL chuẩn cho token
 */
export function getIssuerUrl(): string {
  return configuredIssuer(process.env.VNTEZ_JWT_ISSUER);
}

export interface AccessTokenClaims {
  sub: string;
  aud: string;
  app_id: string;
  iss: string;
  iat: number;
  exp: number;
  email?: string;
  name?: string;
  avatar?: string | null;
}

/**
 * Cấp Access Token JWT (Ký bằng RS256 nếu có Private Key, hoặc HS256 với Secret)
 */
export function signAccessToken(params: {
  userId: string;
  clientId: string;
  email?: string;
  name?: string;
  avatar?: string | null;
  expiresInSeconds?: number;
}): { accessToken: string; expiresIn: number } {
  const expiresIn = params.expiresInSeconds ?? 3600; // Mặc định 1 giờ
  assertIssuance(params.userId, params.clientId, expiresIn);
  const { signingKey, algorithm } = signingConfiguration();
  if (!signingKey) throw new Error("JWT private signing key required");

  const payload: Omit<AccessTokenClaims, "iat" | "exp"> = {
    iss: getIssuerUrl(),
    sub: params.userId,
    aud: params.clientId,
    app_id: params.clientId,
    email: params.email,
    name: params.name,
    avatar: params.avatar,
  };

  const token = jwt.sign(payload, signingKey, {
    algorithm,
    expiresIn,
  });

  return { accessToken: token, expiresIn };
}

/**
 * Xác thực Access Token JWT
 */
export function verifyAccessToken(token: string, expectedAudience?: string): AccessTokenClaims {
  const { verificationKey: keyToUse, algorithm } = signingConfiguration();
  const algorithms: jwt.Algorithm[] = [algorithm];

  const decoded = jwt.verify(token, keyToUse, {
    algorithms,
    issuer: getIssuerUrl(),
    audience: expectedAudience,
  }) as AccessTokenClaims;

  assertAccessClaims(decoded, getIssuerUrl(), expectedAudience);
  return decoded;
}

function signingConfiguration(): { signingKey?: jwt.Secret; verificationKey: jwt.Secret; algorithm: jwt.Algorithm } {
  const privatePem = process.env.VNTEZ_JWT_PRIVATE_KEY;
  const publicPem = process.env.VNTEZ_JWT_PUBLIC_KEY;
  if (privatePem || publicPem) {
    const privateKey = privatePem ? crypto.createPrivateKey(privatePem) : undefined;
    const publicKey = publicPem ? crypto.createPublicKey(publicPem) : privateKey ? crypto.createPublicKey(privateKey) : undefined;
    for (const key of [privateKey, publicKey]) {
      if (key && (key.asymmetricKeyType !== "rsa" || (key.asymmetricKeyDetails?.modulusLength ?? 0) < 2048))
        throw new Error("JWT RSA key must be at least 2048 bits");
    }
    if (!publicKey) throw new Error("JWT verification key required");
    if (privateKey && !crypto.createPublicKey(privateKey).export({ type: "spki", format: "der" })
      .equals(publicKey.export({ type: "spki", format: "der" })))
      throw new Error("JWT signing and verification keys do not match");
    return { signingKey: privateKey, verificationKey: publicKey, algorithm: "RS256" };
  }
  const secret = process.env.VNTEZ_JWT_SECRET;
  if (!secret || Buffer.byteLength(secret) < 32 || secret.includes("-----BEGIN"))
    throw new Error("Explicit JWT secret of at least 32 bytes required");
  return { signingKey: secret, verificationKey: secret, algorithm: "HS256" };
}
