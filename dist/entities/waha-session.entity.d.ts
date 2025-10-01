import { Tenant } from './tenant.entity';
import { Message } from './message.entity';
export declare class WahaSession {
    id: string;
    tenantId: string;
    tenant: Tenant;
    externalSessionId: string;
    status: string;
    meta?: Record<string, any> | null;
    lastQr?: string | null;
    engine?: string | null;
    createdAt: Date;
    messages: Message[];
}
