import { Controller, Get, ServiceUnavailableException } from '@nestjs/common';
import { HealthResponse, HealthService } from './health.service';

@Controller('health')
export class HealthController {
  constructor(private readonly healthService: HealthService) {}

  @Get('live')
  getLiveness(): { status: 'ok'; timestamp: string } {
    return { status: 'ok', timestamp: new Date().toISOString() };
  }

  @Get('ready')
  async getReadiness(): Promise<HealthResponse> {
    const result = await this.healthService.checkDependencies();
    if (result.status === 'error') throw new ServiceUnavailableException(result);
    return result;
  }
}
