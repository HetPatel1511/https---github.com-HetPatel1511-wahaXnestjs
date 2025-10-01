import { Tenant } from './tenant.entity';
import { WahaSession } from './waha-session.entity';
export declare enum MessageDirection {
    IN = "in",
    OUT = "out"
}
export declare class Message {
    id: string;
    tenantId: string;
    tenant: Tenant;
    sessionId: string;
    session: WahaSession;
    direction: MessageDirection;
    toMsisdn: string;
    fromMsisdn?: string | null;
    body: string;
    status: string;
    raw?: Record<string, any> | null;
    createdAt: Date;
}
