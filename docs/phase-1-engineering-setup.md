# PR Sentinel 1.0 — Phase 1: 工程初始化

## 1. 阶段目标

建立可重复安装、可独立构建、可观测依赖状态的工程基线：Vue 3 前端、NestJS API、Prisma、MySQL、Redis、Qdrant 和 Docker Compose。本阶段不实现业务表、认证、队列、Agent 或 RAG。

## 2. 设计与原理

- 使用 pnpm workspace 管理前后端，仓库只有一份 lockfile，CI 和本地安装结果一致。
- `apps/web` 与 `apps/api` 是部署边界，不提前创建无实际代码的共享包。
- `/health/live` 只证明 NestJS 进程可响应；`/health/ready` 并行探测 MySQL、Redis、Qdrant，供部署系统判断是否可接流量。
- Compose 只负责有状态基础设施。开发态前后端在宿主机运行，热更新和调试更直接。
- Prisma schema 本阶段仅声明 MySQL datasource；业务模型在 Phase 2 统一设计并迁移。

需要掌握：workspace 依赖隔离、容器持久卷、liveness/readiness 区别、环境变量注入、Prisma Client 生成流程。

## 3. 最终目录规划

```text
pr-sentinel/
├─ apps/
│  ├─ web/                 # Vue 页面、状态、API 客户端（Phase 7 扩展）
│  └─ api/                 # NestJS 模块和 Prisma
├─ packages/               # Phase 2+ 有真实共享需求时创建
├─ docs/                   # 架构决策、阶段文档、部署与面试材料
├─ knowledge/              # Phase 6 知识文档
├─ evaluation/             # Phase 9 Golden Dataset 与 runner
├─ compose.yaml
├─ pnpm-workspace.yaml
└─ package.json
```

当前只创建 Phase 1 必需目录，避免空目录和过度抽象。

## 4. 版本建议

| 工具                   |                          建议 | 原因                                       |
| ---------------------- | ----------------------------: | ------------------------------------------ |
| Node.js                | 22 LTS（`.nvmrc` 为 22.12.0） | 长期支持，适合项目与 CI 固化               |
| pnpm                   |                          10.x | workspace 成熟、磁盘占用低、严格依赖隔离   |
| TypeScript             |                         5.9.x | 前后端统一严格模式                         |
| Vue / Vite             |                 3.5.x / 7.1.x | Vue 3 Composition API 与现代构建链         |
| NestJS                 |                        11.1.x | 当前主版本，Node 22 兼容                   |
| Prisma                 |                        6.17.x | 避免在教学主线中引入 Prisma 7 配置迁移噪声 |
| MySQL / Redis / Qdrant |              8.4 / 7.4 / 1.15 | 固定镜像版本，避免 `latest` 漂移           |

本机 Node 24 可以临时运行，但根目录 `engines` 会要求 Node 22。建议先安装 Node 22 LTS，并执行 `corepack enable`、`corepack prepare pnpm@10.20.0 --activate`。Windows 下还应执行 `pnpm --version` 确认输出为 `10.20.0`；若仍显示全局 pnpm 11，应移除旧的全局 pnpm shim 后重新启用 Corepack。

## 5. 官方初始化命令（用于理解来源）

项目已经提交等价配置，不要在现有目录重复执行：

```powershell
pnpm create vite apps/web --template vue-ts
pnpm dlx @nestjs/cli@11 new apps/api --package-manager pnpm --skip-git
Set-Location apps/api
pnpm exec prisma init --datasource-provider mysql
```

## 6. 环境与安装

先安装 Docker Desktop，并确认 `docker version` 与 `docker compose version` 成功。随后：

```powershell
Copy-Item .env.example .env
Copy-Item apps/api/.env.example apps/api/.env
Copy-Item apps/web/.env.example apps/web/.env
pnpm install
pnpm prisma:generate
pnpm prisma:validate
```

`.env` 供 Compose 使用；`apps/api/.env` 供 NestJS 与 Prisma 使用；`VITE_` 前缀变量才会暴露给浏览器。提交前必须修改示例密码，真实 `.env` 已被 Git 忽略。

## 7. 启动与测试

```powershell
docker compose config
docker compose up -d
docker compose ps
pnpm dev
```

另开终端：

```powershell
Invoke-RestMethod http://localhost:3000/api/health/live
Invoke-RestMethod http://localhost:3000/api/health/ready
Invoke-WebRequest http://localhost:5173
pnpm lint
pnpm build
pnpm test
```

预期 `live` 返回 `status: ok`；`ready` 返回 `status: ok` 且三个依赖均为 `up`；前端返回 HTTP 200；lint、build、test 全部退出码为 0。

## 8. 关键代码说明

- `compose.yaml`：为每个服务固定镜像、持久卷、端口和健康检查；MySQL 使用 `utf8mb4`。
- `main.ts`：统一 `/api` 前缀、开发态 CORS 和优雅退出钩子。
- `health.controller.ts`：liveness 不访问外部依赖，readiness 异常返回 503。
- `health.service.ts`：三项检查并行执行并记录延迟；错误按 `unknown` 收窄，没有使用 `any`。
- `schema.prisma`：仅验证连接配置，不提前定义 Phase 2 业务模型。

## 9. 常见错误

- `docker is not recognized`：安装并启动 Docker Desktop，重开 PowerShell。
- pnpm 报 Node engine：切换到 Node 22 LTS；不要用 `--ignore-engines` 掩盖版本差异。
- 3307/6379/6333 被占用：修改根 `.env` 的宿主机端口，并同步修改 API URL。
- MySQL 首次启动较慢：用 `docker compose ps` 等待 healthy，再访问 readiness。
- readiness 为 503：响应体会指出失败依赖；结合 `docker compose logs <service>` 排查。
- 修改 MySQL 密码未生效：已有 volume 保留初始化数据；开发期确认无数据后再执行 `docker compose down -v`（会删除全部基础设施数据）。

## 10. 阶段验收标准

1. `pnpm install`、`pnpm lint`、`pnpm build`、`pnpm test` 全部成功。
2. Compose 中 MySQL、Redis、Qdrant 均为 healthy。
3. Web 可访问，API liveness 为 200。
4. API readiness 为 200，三项依赖均为 `up`。
5. `pnpm prisma:validate` 和 `pnpm prisma:generate` 成功。
6. `.env` 未被 Git 跟踪，仓库只保留模板。

验收完成后使用 Conventional Commit：`chore: initialize phase 1 engineering foundation`。在你实际运行并确认前不创建提交。

## 11. 面试表达

“我把单仓库按部署边界拆成 Vue 和 NestJS 两个 workspace，使用 pnpm 锁定依赖图。开发态用 Compose 管理 MySQL、Redis、Qdrant，并把进程存活与依赖就绪拆成两个健康端点。这样 Kubernetes/容器平台不会因下游短暂故障重启健康进程，也不会在依赖未就绪时接入流量。Prisma 在第一阶段只建立连接基线，业务模型留到领域设计阶段，避免边搭脚手架边固化错误数据模型。”
