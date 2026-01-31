# Developer Manifest — TEST V4 - 2

## Project Structure
```
├── .github/
│   └── workflows/
│       └── ci.yml
├── .vscode/
│   └── settings.json
├── docs/
│   └── I18N.md
├── messages/
│   ├── en.json
│   └── fr.json
├── public/
│   └── .gitkeep
├── src/
│   ├── app/
│   │   ├── [locale]/
│   │   │   ├── (admin)/
│   │   │   │   ├── admin/
│   │   │   │   └── layout.tsx
│   │   │   ├── (auth)/
│   │   │   │   ├── forgot-password/
│   │   │   │   ├── login/
│   │   │   │   ├── register/
│   │   │   │   └── reset-password/
│   │   │   ├── (dashboard)/
│   │   │   │   ├── dashboard/
│   │   │   │   └── layout.tsx
│   │   │   ├── (marketing)/
│   │   │   │   ├── layout.tsx
│   │   │   │   └── page.tsx
│   │   │   ├── error.tsx
│   │   │   ├── layout.tsx
│   │   │   └── not-found.tsx
│   │   ├── api/
│   │   │   └── auth/
│   │   │       └── [...nextauth]/
│   │   ├── favicon.ico
│   │   ├── globals.css
│   │   ├── robots.ts
│   │   └── sitemap.ts
│   ├── components/
│   │   ├── admin/
│   │   │   └── sidebar.tsx
│   │   ├── dashboard/
│   │   │   └── sidebar.tsx
│   │   ├── forms/
│   │   │   └── .gitkeep
│   │   ├── landing/
│   │   │   ├── benefits.tsx
│   │   │   ├── cta.tsx
│   │   │   ├── faq.tsx
│   │   │   ├── features.tsx
│   │   │   ├── footer.tsx
│   │   │   ├── hero.tsx
│   │   │   ├── interactive-demo.tsx
│   │   │   ├── logos.tsx
│   │   │   ├── navbar.tsx
│   │   │   ├── pricing.tsx
│   │   │   └── testimonials.tsx
│   │   ├── layout/
│   │   │   └── .gitkeep
│   │   ├── shared/
│   │   │   └── .gitkeep
│   │   ├── ui/
│   │   │   ├── accordion.tsx
│   │   │   ├── avatar.tsx
│   │   │   ├── badge.tsx
│   │   │   ├── button.test.tsx
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── dialog.tsx
│   │   │   ├── dropdown-menu.tsx
│   │   │   ├── form.tsx
│   │   │   ├── input.tsx
│   │   │   ├── label.tsx
│   │   │   ├── select.tsx
│   │   │   ├── skeleton.tsx
│   │   │   ├── switch.tsx
│   │   │   ├── table.tsx
│   │   │   ├── tabs.tsx
│   │   │   └── textarea.tsx
│   │   ├── mode-toggle.tsx
│   │   └── theme-provider.tsx
│   ├── config/
│   │   └── .gitkeep
│   ├── hooks/
│   │   └── .gitkeep
│   ├── i18n/
│   │   ├── request.ts
│   │   └── routing.ts
│   ├── lib/
│   │   ├── auth.ts
│   │   ├── logger.ts
│   │   └── utils.ts
│   ├── store/
│   │   └── .gitkeep
│   ├── types/
│   │   └── .gitkeep
│   ├── middleware.ts
│   └── smoke.test.ts
├── tests/
│   └── e2e/
│       └── example.spec.ts
├── .env.example
├── .gitattributes
├── .gitignore
├── .prettierrc
├── .vercelignore
├── components.json
├── eslint_report.txt
├── eslint.config.mjs
├── jest.config.js
├── jest.setup.ts
├── next-env.d.ts
├── next.config.ts
├── package.json
├── playwright.config.ts
├── postcss.config.mjs
├── README.md
├── tailwind.config.ts
├── tsconfig.json
└── vercel.json
```

## Installed Packages
**Scripts:** dev, build, start, lint, test, test:watch, test:coverage, format, format:check, test:e2e
**Dependencies:** @auth/core@^0.41.0, @hookform/resolvers@^5.2.2, @radix-ui/react-accordion@^1.2.12, @radix-ui/react-avatar@^1.1.11, @radix-ui/react-dialog@^1.1.15, @radix-ui/react-dropdown-menu@^2.1.16, @radix-ui/react-label@^2.1.8, @radix-ui/react-select@^2.2.6, @radix-ui/react-slot@^1.2.4, @radix-ui/react-switch@^1.2.6, @radix-ui/react-tabs@^1.1.13, @tanstack/react-query@^5.90.20, axios@^1.13.3, class-variance-authority@^0.7.1, clsx@^2.1.1, date-fns@^4.1.0, lucide-react@^0.563.0, next@16.1.6, next-auth@^5.0.0-beta.30, next-intl@^4.7.0, next-themes@^0.4.6, react@19.2.3, react-dom@19.2.3, react-hook-form@^7.71.1, tailwind-merge@^3.4.0, tailwindcss-animate@^1.0.7, zod@^4.3.6, zustand@^5.0.10
**Dev Dependencies:** @playwright/test@^1.58.0, @tailwindcss/postcss@^4, @testing-library/jest-dom@^6.9.1, @testing-library/react@^16.3.2, @types/jest@^30.0.0, @types/node@^20, @types/react@^19, @types/react-dom@^19, eslint@^9, eslint-config-next@16.1.4, eslint-config-prettier@^10.1.8, jest@^30.2.0, jest-environment-jsdom@^30.2.0, prettier@^3.8.1, tailwindcss@^4, ts-jest@^29.4.6, tw-animate-css@^1.4.0, typescript@^5

## Key Imports
**Path aliases:** `@/*` → `./src/*`
- `import { handlers, auth, signIn, signOut } from "@/lib/auth"`
- `import { logger, LogLevel, LogEntry } from "@/lib/logger"`
- `import { cn } from "@/lib/utils"`
**UI components (shadcn):** accordion, avatar, badge, button, card, dialog, dropdown-menu, form, input, label, select, skeleton, switch, table, tabs, textarea
  Import pattern: `import { ComponentName } from "@/components/ui/component-name"`
- `import { routing, Link, redirect, usePathname, useRouter, getPathname } from "@/i18n/routing"`

## Conventions
- Source code in `src/` directory
- Next.js App Router (`src/app/`)
- Internationalized routing via `[locale]` dynamic segment
- Route groups: (admin), (auth), (dashboard), (marketing)
- Dark mode: class-based (next-themes)
- Styling: Tailwind CSS
- File naming: kebab-case
- Components: PascalCase named exports
- Pages/Layouts: default exports (Next.js convention)

## Phase Plan
| Phase | Title | Status |
|-------|-------|--------|
| 1 | Technical Requirements & Architecture Spec | |
| 2 | Project Configuration Spec | |
| 3 | App Structure & Routing Spec | |
| 4 | Database Schema Spec | |
| 5 | TypeScript Type Definitions Spec | |
| 6 | Authentication & Session Spec | |
| 7 | Database Security & Access Control Spec | |
| 8 | Seed Data & Test Fixtures Spec | |
| 9 | Data Access Layer - Read Operations Spec | |
| 10 | Data Access Layer - Write Operations Spec | |
| 11 | Validation Schemas Spec | |
| 12 | Custom Hooks & Utilities Spec | |
| 13 | Theme & Design Tokens Spec | |
| 14 | App Layout, Navigation & Sidebar Spec | |
| 15 | Error Boundaries & Loading States Spec | |
| 16 | Dashboard Overview Page Spec | |
| 17 | Main Data Table Spec | |
| 18 | Create Entity Form/Modal Spec | |
| 19 | Edit Entity Sheet/Form Spec | |
| 20 | Entity Detail Page Spec | |
| 21 | Empty States & Placeholder UI Spec | |
| 22 | Landing Hero Section Spec | |
| 23 | Landing Features Section Spec | |
| 24 | Landing Pricing Section Spec | |
| 25 | Settings - Profile Page Spec | |
| 26 | Settings - Billing & Subscription Spec | |
| 27 | Payments Integration Spec | |
| 28 | Email Service Spec | |
| 29 | File Upload & Storage Spec | |
| 30 | SEO, Metadata & Open Graph Spec | |
| 31 | Performance & Deployment Spec | |
| 32 | Testing Spec (Unit + Integration + E2E) | |

## Files Created Per Phase
(agent updates this as it writes files)

## Decisions & Notes
(agent records architectural decisions here)
