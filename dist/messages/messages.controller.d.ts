import { MessagesService } from './messages.service';
export declare class MessagesController {
    private messages;
    constructor(messages: MessagesService);
    list(tenantId: string, skip?: number, take?: number): Promise<{
        items: import("../entities/message.entity").Message[];
        total: number;
        skip: number;
        take: number;
    }>;
    send(tenantId: string, body: {
        sessionId: string;
        to: string;
        text: string;
    }): Promise<import("../entities/message.entity").Message>;
}
