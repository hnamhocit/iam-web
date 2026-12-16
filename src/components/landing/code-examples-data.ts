import { Code2, Sparkles, Terminal } from "lucide-react";

const SDK_AI_PROMPT = `Integrate VNTEZ IAM authentication into this application using @vntez/sdk v0.3.0.
Read the official documentation at https://vntez-docs.vercel.app/en/docs/cloud/vntez-iam/sdk
and mount a single catch-all route at app/api/auth/[...vntez]/route.ts using createVntezAuthHandler from "@vntez/sdk/next".
Use auth.requirePermission(req, "<resource>:<action>") on protected API routes and hasPermission/hasRole from "@vntez/sdk" in UI components.`;

export const MASTER_AI_INTEGRATION_PROMPT = SDK_AI_PROMPT;

export const CODE_EXAMPLES = {
  aiPrompt: {
    label: "AI Prompt",
    icon: Sparkles,
    filename: "prompt-codex-claude.md",
    code: SDK_AI_PROMPT,
  },
  typescript: {
    label: "Next.js (@vntez/sdk)",
    icon: Code2,
    filename: "app/api/auth/[...vntez]/route.ts",
    code: `import { createVntezAuthHandler } from "@vntez/sdk/next";

export const auth = createVntezAuthHandler({
  clientId: process.env.VNTEZ_CLIENT_ID!,
  clientSecret: process.env.VNTEZ_CLIENT_SECRET,
  iamUrl: process.env.VNTEZ_IAM_URL || "https://vntez-iam.vercel.app",
  sessionSecret: process.env.VNTEZ_SESSION_SECRET!,
});

export const { GET, POST } = auth;
// Automatically serves:
//   GET  /api/auth/login     (PKCE S256 + ?prompt=select_account)
//   GET  /api/auth/callback  (encrypted HttpOnly session cookie)
//   GET  /api/auth/me        (auto-rotates refresh_token)
//   POST /api/auth/logout    (revokes token + SSO logoutUrl)`,
  },
  curl: {
    label: "OAuth 2.0 cURL",
    icon: Terminal,
    filename: "oauth-token.sh",
    code: `# Exchange authorization code for access_token + refresh_token
curl -X POST https://iam.hnamhocit.workers.dev/oauth/token \\
  -H "Content-Type: application/x-www-form-urlencoded" \\
  -d "grant_type=authorization_code" \\
  -d "code=YOUR_AUTH_CODE" \\
  -d "client_id=your-app-id" \\
  -d "redirect_uri=https://yourapp.com/api/auth/callback" \\
  -d "code_verifier=YOUR_PKCE_VERIFIER"

# Rotate access_token using refresh_token
curl -X POST https://iam.hnamhocit.workers.dev/oauth/token \\
  -H "Content-Type: application/x-www-form-urlencoded" \\
  -d "grant_type=refresh_token" \\
  -d "client_id=your-app-id" \\
  -d "refresh_token=vntez_rt_..."`,
  },
} as const;
