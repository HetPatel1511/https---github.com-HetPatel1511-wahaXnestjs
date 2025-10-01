import { TenantsService } from './tenants.service';
export declare class TenantsController {
    private tenants;
    constructor(tenants: TenantsService);
    create(body: {
        name: string;
    }): Promise<import("../entities/tenant.entity").Tenant>;
    get(id: string): Promise<import("../entities/tenant.entity").Tenant | null>;
}
