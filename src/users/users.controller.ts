// generated-with-ai
import { Body, Controller, Get, Post, UseGuards, Req, Headers } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { UsersService } from './users.service';
import { AuthGuard } from '@nestjs/passport';
import { TenantGuard } from '../common/tenant.guard';
import { Roles } from '../common/roles';
import { CreateUserDto } from './dto/create-user.dto';

@ApiTags('users')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'), TenantGuard)
@Controller('users')
export class UsersController {
  constructor(private users: UsersService) {}

  @Get('me')
  me(@Req() req: any) {
    return this.users.getMe(req.user.userId);
  }

  @Post()
  @Roles('TENANT_ADMIN')
  async create(@Headers('x-tenant-id') tenantId: string, @Body() createUserDto: CreateUserDto) {
    return this.users.create(tenantId, createUserDto);
  }

  @Get()
  @Roles('TENANT_ADMIN', 'AUDITOR')
  async list(@Headers('x-tenant-id') tenantId: string) {
    return this.users.listByTenant(tenantId);
  }
}


