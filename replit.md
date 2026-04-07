# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.

## Artifacts

### skills-explorer (React + Vite, at `/`)

A web app that helps non-technical Replit users (vibecoders) understand and use Replit Skills. Four pages:

- **Home** — Hero, "what are Skills?" explainer, 5-Skill spotlight, stats, GOODMORNING teaser
- **Directory** (`/directory`) — Searchable, filterable grid of all 82+ Skills with category tags
- **How to Use** (`/how-to`) — Step-by-step plain-language guide with example conversation, power tips, FAQ
- **GOODMORNING** (`/goodmorning`) — The concept Skill: bundles Security Scan, Environment Secrets, Database Health, Validation, and Deployment Readiness into one project-start ritual

Color palette: Deep navy (#secondary) + vibrant orange (#primary). Font: Inter. No backend needed — all skill data is hardcoded in `src/data/skills.ts`.

### api-server (Express 5, at `/api`)

Shared backend server. Currently only has a `/healthz` endpoint. Extend here for future backend features.

### mockup-sandbox (Vite, at `/__mockup`)

Design mockup sandbox for canvas UI prototyping.
