# PR Sentinel

AI-driven GitHub Pull Request review platform. The repository currently contains the Version 1.0 Phase 1 engineering baseline only.

## Quick start

See [Phase 1 guide](docs/phase-1-engineering-setup.md) for prerequisites, architecture decisions, commands, verification, troubleshooting, and interview notes.

```powershell
Copy-Item .env.example .env
Copy-Item apps/api/.env.example apps/api/.env
Copy-Item apps/web/.env.example apps/web/.env
pnpm install
docker compose up -d
pnpm prisma:generate
pnpm dev
```

- Web: http://localhost:5173
- API liveness: http://localhost:3000/api/health/live
- API readiness: http://localhost:3000/api/health/ready
- Qdrant dashboard: http://localhost:6333/dashboard
