// generated-with-ai
import { Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { TenantsService } from './tenants.service';
import { AuthGuard } from '@nestjs/passport';
import { Roles } from '../common/roles';
import { TenantGuard } from '../common/tenant.guard';

@ApiTags('tenants')
@Controller('tenants')
export class TenantsController {
  constructor(private tenants: TenantsService) {}

  // platform admin only - placeholder, will secure later
  @Post()
  @Roles('TENANT_ADMIN')
  create(@Body() body: { name: string }) {
    return this.tenants.create(body.name);
  }

  @ApiBearerAuth()
  @UseGuards(AuthGuard('jwt'), TenantGuard)
  @Roles('TENANT_ADMIN', 'AUDITOR')
  @Get(':id')
  get(@Param('id') id: string) {
    return this.tenants.get(id);
  }
}


