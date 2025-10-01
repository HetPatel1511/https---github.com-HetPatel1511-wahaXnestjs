// generated-with-ai
import { Body, Controller, Get, Post, UseGuards, Headers, Query } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { MessagesService } from './messages.service';
import { AuthGuard } from '@nestjs/passport';
import { TenantGuard } from '../common/tenant.guard';
import { Roles } from '../common/roles';

@ApiTags('messages')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'), TenantGuard)
@Controller('messages')
export class MessagesController {
  constructor(private messages: MessagesService) {}

  @Get()
  @Roles('TENANT_ADMIN', 'MANAGER', 'AGENT', 'AUDITOR')
  list(
    @Headers('x-tenant-id') tenantId: string,
    @Query('skip') skip?: number,
    @Query('take') take?: number,
  ) {
    return this.messages.listByTenant(tenantId, { skip, take });
  }

  @Post('send')
  @Roles('TENANT_ADMIN', 'MANAGER', 'AGENT')
  send(
    @Headers('x-tenant-id') tenantId: string,
    @Body() body: { sessionId: string; to: string; text: string },
  ) {
    return this.messages.sendOutbound({ tenantId, sessionId: body.sessionId, to: body.to, body: body.text });
  }
}


