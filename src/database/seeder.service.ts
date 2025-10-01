// generated-with-ai
import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Tenant } from '../entities/tenant.entity';
import { User, UserRole } from '../entities/user.entity';
import * as bcrypt from 'bcrypt';

@Injectable()
export class SeederService implements OnModuleInit {
  constructor(
    @InjectRepository(Tenant) private tenantsRepo: Repository<Tenant>,
    @InjectRepository(User) private usersRepo: Repository<User>,
  ) {}

  async onModuleInit() {
    const name = 'Demo Co';
    let tenant = await this.tenantsRepo.findOne({ where: { name } });
    if (!tenant) {
      tenant = await this.tenantsRepo.save(this.tenantsRepo.create({ name }));
    }
    const email = 'admin@demo.local';
    const existing = await this.usersRepo.findOne({ where: { tenantId: tenant.id, email } });
    if (!existing) {
      const passwordHash = await bcrypt.hash('Admin!234', 10);
      await this.usersRepo.save(
        this.usersRepo.create({ tenantId: tenant.id, email, passwordHash, role: UserRole.TENANT_ADMIN }),
      );
    }
  }
}


