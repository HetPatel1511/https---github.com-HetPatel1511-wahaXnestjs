import { Tenant } from './tenant.entity';
export declare enum UserRole {
    TENANT_ADMIN = "TENANT_ADMIN",
    MANAGER = "MANAGER",
    AGENT = "AGENT",
    AUDITOR = "AUDITOR"
}
export declare class User {
    id: string;
    tenantId: string;
    tenant: Tenant;
    email: string;
    passwordHash: string;
    role: UserRole;
    createdAt: Date;
}
