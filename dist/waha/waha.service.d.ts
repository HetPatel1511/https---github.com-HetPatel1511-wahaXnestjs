import { ConfigService } from '@nestjs/config';
export declare class WahaService {
    private cfg;
    private baseUrl;
    private apiKey;
    constructor(cfg: ConfigService);
    health(): Promise<{
        ok: boolean;
        status: number;
    }>;
    sendMessage(message: {
        chatId: string;
        text: string;
        session: string;
    }): Promise<{
        ok: boolean;
        status: number;
    }>;
}
