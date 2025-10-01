export declare class WahaWebhookMeDto {
    id: string;
    pushName: string;
}
export declare class WahaWebhookPayloadDto {
    id: string;
    timestamp: number;
    from: string;
    fromMe: boolean;
    source: string;
    to: string;
    body: string;
    hasMedia: boolean;
    media?: any;
    ack: number;
    ackName: string;
    vCards: any[];
    _data: Record<string, any>;
}
export declare class WahaWebhookEnvironmentDto {
    version: string;
    engine: string;
    tier: string;
    browser: string;
}
export declare class WahaWebhookDto {
    id: string;
    timestamp: number;
    event: string;
    session: string;
    metadata: Record<string, any>;
    me: WahaWebhookMeDto;
    payload: WahaWebhookPayloadDto;
    engine: string;
    environment: WahaWebhookEnvironmentDto;
}
