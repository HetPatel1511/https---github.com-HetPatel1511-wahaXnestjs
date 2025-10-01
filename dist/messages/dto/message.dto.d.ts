import { MessageDirection } from '../../entities/message.entity';
export type MessageStatus = 'queued' | 'sent' | 'delivered' | 'read' | 'failed';
export declare class SendMessageDto {
    sessionId: string;
    to: string;
    text: string;
}
export declare class MessageResponseDto {
    id: string;
    sessionId: string;
    direction: MessageDirection;
    toMsisdn: string;
    body: string;
    status: string;
    createdAt: Date;
}
