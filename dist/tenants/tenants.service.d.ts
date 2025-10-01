import { Repository } from 'typeorm';
import { Tenant } from '../entities/tenant.entity';
export declare class TenantsService {
    private tenantsRepo;
    constructor(tenantsRepo: Repository<Tenant>);
    create(name: string): Promise<Tenant>;
    get(id: string): Promise<Tenant | null>;
}
