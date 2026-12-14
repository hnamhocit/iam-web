# IAM Web (`iam-web`)

Ứng dụng Web Độc lập (Standalone Next.js Web Application) cho Cổng Định danh Tập trung (VNTEZ IAM — Unified Identity & OAuth 2.0 PKCE SSO).

---

## 1. Công nghệ sử dụng
- **Framework**: Next.js (App Router, Turbopack, React 19).
- **Cấu trúc**: Standalone Web App (source code tại `src/`, static assets tại `public/`, tests tại `tests/`).
- **Backend & Database**: Supabase SSR (`@supabase/ssr`, `@supabase/supabase-js`), Server Actions & Route Handlers.
- **Tiêu chuẩn Auth**: OAuth 2.0 PKCE (RFC 7636), OpenID Connect (OIDC), JWT (`jose`, `jsonwebtoken`).
- **Giao diện & Hiệu ứng**: `framer-motion`, Shadcn UI (`src/components/ui/`).
- **Styling**: Tailwind CSS v4 (`src/app/globals.css`).
- **Package Manager**: Bun.

---

## 2. Cấu trúc thư mục

```text
iam-web/
├── public/                 # Static assets, icons, fonts, favicon
├── src/
│   ├── app/                # Next.js App Router (Pages, Layout, Routes, APIs)
│   ├── components/         # Giao diện modular
│   │   ├── developers/     # Developer Hub & OAuth Interactive Specs
│   │   ├── landing/        # Landing Page Sections
│   │   ├── oauth/          # OAuth Consent & Screens
│   │   └── ui/             # Core Shadcn UI Components
│   ├── lib/                # Utilities, Supabase Clients, OAuth & Security Helpers
│   ├── stores/             # Zustand State Stores
│   └── proxy.ts            # Next.js Edge Proxy (Middleware)
├── tests/                  # Security, protocol & runtime tests (bun test)
├── components.json         # Shadcn configuration
├── next.config.mjs         # Standalone Next.js config
├── package.json            # Scripts & dependencies
├── postcss.config.mjs      # Tailwind CSS v4 PostCSS plugin
├── tsconfig.json           # Path alias (@/* -> ./src/*)
└── README.md
```

---

## 3. Các trang & Endpoints chính
- **`/` (Landing Page)**: Trang giới thiệu & tài liệu tổng quan VNTEZ IAM (hiển thị cho cả người dùng đã đăng nhập và chưa đăng nhập).
- **`/login`**: Trang đăng nhập SSO (Google, GitHub, Facebook). Sau khi đăng nhập, chuyển hướng về `redirect_url` hợp lệ hoặc về `/` nếu không có `redirect_url`.
- **`/developers` (Developer Hub & Playground)**:
  - Sơ đồ tương tác luồng OAuth 2.0 PKCE S256.
  - Đặc tả các endpoint Authorize, Token, Userinfo, Discovery.
  - AI Prompts Tab (Cursor Composer & Claude Code).
- **OAuth & Auth Endpoints**:
  - `/oauth/authorize`: Tiếp nhận yêu cầu đăng nhập và tạo mã authorization code.
  - `/oauth/token`: Xác thực PKCE S256 verifier và cấp phát JWT.
  - `/oauth/userinfo`: Trả về claims của người dùng.
  - `/oauth/logout` & `/auth/logout`: Đăng xuất tập trung SSO (RP-Initiated Logout).
  - `/auth/callback`: Xử lý OAuth callback từ Supabase.
- **`/terms` & `/privacy`**: Điều khoản sử dụng và Chính sách bảo mật.

---

## 4. Phát triển & Kiểm thử

```bash
# Cài đặt dependencies
bun install

# Khởi chạy dev server
bun run dev

# Chạy test
bun test

# Kiểm tra TypeScript
bun run typecheck

# Build production
bun run build
```

Shared IAM security status and owner-managed database workflow: [Security notes](./SECURITY.md).
