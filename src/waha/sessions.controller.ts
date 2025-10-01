// generated-with-ai
import { Body, Controller, Get, Param, Post, UseGuards, Headers, Query, HttpException, HttpStatus } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';
import { TenantGuard } from '../common/tenant.guard';
import { Roles } from '../common/roles';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { WahaSession } from '../entities/waha-session.entity';
import { PageQueryDto, toSkipTake } from '../common/pagination.dto';

@ApiTags('waha/sessions')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'), TenantGuard)
@Controller('waha/sessions')
export class SessionsController {
	constructor(@InjectRepository(WahaSession) private sessionsRepo: Repository<WahaSession>) {}

	@Post()
	@Roles('TENANT_ADMIN')
	async create(@Headers('x-tenant-id') tenantId: string, @Body() body: { externalSessionId: string }) {
		const entity = this.sessionsRepo.create({ tenantId, externalSessionId: body.externalSessionId, status: 'working' });
		return this.sessionsRepo.save(entity);
	}

  @Get()
  @Roles('TENANT_ADMIN', 'MANAGER', 'AGENT', 'AUDITOR')
  async list(@Headers('x-tenant-id') tenantId: string, @Query() q: PageQueryDto) {
    const { skip, take } = toSkipTake(q);
    const [items, total] = await this.sessionsRepo.findAndCount({ where: { tenantId }, skip, take, order: { createdAt: 'DESC' } });
    const page = q.page ?? 1;
    const size = q.size ?? take;
    return { items, page, size, total, hasMore: skip + items.length < total };
  }

	@Post(':id/stop')
	@Roles('TENANT_ADMIN')
	async stop(@Headers('x-tenant-id') tenantId: string, @Param('id') id: string) {
		const session = await this.sessionsRepo.findOne({ where: { externalSessionId: id, tenantId } });
		if (!session) {
			throw new HttpException('Session not found', HttpStatus.NOT_FOUND);
		}
		session.status = 'stopped';
		return this.sessionsRepo.save(session);
	}
}


