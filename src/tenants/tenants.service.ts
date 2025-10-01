// generated-with-ai
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Tenant } from '../entities/tenant.entity';

@Injectable()
export class TenantsService {
	constructor(@InjectRepository(Tenant) private tenantsRepo: Repository<Tenant>) {}

	create(name: string) {
		const entity = this.tenantsRepo.create({ name });
		return this.tenantsRepo.save(entity);
	}

	get(id: string) {
		return this.tenantsRepo.findOne({ where: { id } });
	}
}


