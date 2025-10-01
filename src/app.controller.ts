import { Controller, Get, HttpCode } from '@nestjs/common';
import { AppService } from './app.service';
import { ApiTags } from '@nestjs/swagger';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @ApiTags('health')
  @Get('health')
  @HttpCode(200)
  health() {
    return {
      status: 'ok',
      statusCode: 200,
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
    };
  }
}
