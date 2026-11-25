import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaClient } from '@prisma/client';
import Redis from 'ioredis';

type DependencyStatus = { status: 'up' | 'down'; latencyMs: number; message?: string };
export type HealthResponse = {
  status: 'ok' | 'error';
  timestamp: string;
  dependencies: { mysql: DependencyStatus; redis: DependencyStatus; qdrant: DependencyStatus };
};

@Injectable()
export class HealthService {
  constructor(private readonly config: ConfigService) {}

  async checkDependencies(): Promise<HealthResponse> {
    const [mysql, redis, qdrant] = await Promise.all([
      this.checkMysql(),
      this.checkRedis(),
      this.checkQdrant(),
    ]);
    const dependencies = { mysql, redis, qdrant };
    const healthy = Object.values(dependencies).every(({ status }) => status === 'up');
    return { status: healthy ? 'ok' : 'error', timestamp: new Date().toISOString(), dependencies };
  }

  private async checkMysql(): Promise<DependencyStatus> {
    const startedAt = Date.now();
    const prisma = new PrismaClient();
    try {
      await prisma.$queryRaw`SELECT 1`;
      return { status: 'up', latencyMs: Date.now() - startedAt };
    } catch (error: unknown) {
      return this.failure(startedAt, error);
    } finally {
      await prisma.$disconnect();
    }
  }

  private async checkRedis(): Promise<DependencyStatus> {
    const startedAt = Date.now();
    const redis = new Redis(this.config.getOrThrow<string>('REDIS_URL'), {
      lazyConnect: true,
      connectTimeout: 2_000,
      maxRetriesPerRequest: 0,
    });
    try {
      await redis.connect();
      await redis.ping();
      return { status: 'up', latencyMs: Date.now() - startedAt };
    } catch (error: unknown) {
      return this.failure(startedAt, error);
    } finally {
      redis.disconnect();
    }
  }

  private async checkQdrant(): Promise<DependencyStatus> {
    const startedAt = Date.now();
    try {
      const url = new URL('/healthz', this.config.getOrThrow<string>('QDRANT_URL'));
      const response = await fetch(url, { signal: AbortSignal.timeout(2_000) });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return { status: 'up', latencyMs: Date.now() - startedAt };
    } catch (error: unknown) {
      return this.failure(startedAt, error);
    }
  }

  private failure(startedAt: number, error: unknown): DependencyStatus {
    return {
      status: 'down',
      latencyMs: Date.now() - startedAt,
      message: error instanceof Error ? error.message : 'Unknown dependency error',
    };
  }
}
