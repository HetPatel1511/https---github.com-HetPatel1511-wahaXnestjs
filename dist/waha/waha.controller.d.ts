import { WahaService } from './waha.service';
export declare class WahaController {
    private waha;
    constructor(waha: WahaService);
    health(): Promise<{
        ok: boolean;
        status: number;
    }>;
}
