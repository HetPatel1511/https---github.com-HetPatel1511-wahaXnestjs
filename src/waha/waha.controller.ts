// generated-with-ai
import { Controller, Get } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { WahaService } from './waha.service';

@ApiTags('integrations/waha')
@Controller('integrations/waha')
export class WahaController {
  constructor(private waha: WahaService) {}

  @Get('health')
  health() {
    return this.waha.health();
  }
}


