export type Role = 'TENANT_ADMIN' | 'MANAGER' | 'AGENT' | 'AUDITOR';
export declare const ROLES_KEY = "roles";
export declare const Roles: (...roles: Role[]) => import("@nestjs/common").CustomDecorator<string>;
