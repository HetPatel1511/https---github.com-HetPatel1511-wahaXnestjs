import { Repository } from 'typeorm';
import { Message } from '../entities/message.entity';
import { WahaService } from 'src/waha/waha.service';
export declare class MessagesService {
    private messagesRepo;
    private wahaService;
    constructor(messagesRepo: Repository<Message>, wahaService: WahaService);
    sendOutbound(params: {
        tenantId: string;
        sessionId: string;
        to: string;
        body: string;
    }): Promise<Message>;
    listByTenant(tenantId: string, options?: {
        skip?: number;
        take?: number;
    }): Promise<{
        items: Message[];
        total: number;
        skip: number;
        take: number;
    }>;
}
