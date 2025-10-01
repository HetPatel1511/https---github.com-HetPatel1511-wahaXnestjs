import { OnModuleInit } from '@nestjs/common';
import { Repository } from 'typeorm';
import { Tenant } from '../entities/tenant.entity';
import { User } from '../entities/user.entity';
export declare class SeederService implements OnModuleInit {
    private tenantsRepo;
    private usersRepo;
    constructor(tenantsRepo: Repository<Tenant>, usersRepo: Repository<User>);
    onModuleInit(): Promise<void>;
}
