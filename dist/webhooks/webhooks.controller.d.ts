import { Repository } from 'typeorm';
import { Message } from '../entities/message.entity';
import { WahaSession } from '../entities/waha-session.entity';
import { WahaWebhookDto } from './dto/waha-webhook.dto';
export declare class WebhooksController {
    private messagesRepo;
    private sessionsRepo;
    constructor(messagesRepo: Repository<Message>, sessionsRepo: Repository<WahaSession>);
    wahaWebhook(secret: string, payload: WahaWebhookDto): Promise<{
        ok: boolean;
    }>;
    private getStatusFromAck;
}
