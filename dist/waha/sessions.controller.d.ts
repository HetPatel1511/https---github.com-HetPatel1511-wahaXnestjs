import { Repository } from 'typeorm';
import { WahaSession } from '../entities/waha-session.entity';
import { PageQueryDto } from '../common/pagination.dto';
export declare class SessionsController {
    private sessionsRepo;
    constructor(sessionsRepo: Repository<WahaSession>);
    create(tenantId: string, body: {
        externalSessionId: string;
    }): Promise<WahaSession>;
    list(tenantId: string, q: PageQueryDto): Promise<{
        items: WahaSession[];
        page: number;
        size: number;
        total: number;
        hasMore: boolean;
    }>;
    stop(tenantId: string, id: string): Promise<WahaSession>;
}
