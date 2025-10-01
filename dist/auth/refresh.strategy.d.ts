import { Strategy } from 'passport-jwt';
import { ConfigService } from '@nestjs/config';
declare const RefreshStrategy_base: new (...args: [opt: import("passport-jwt").StrategyOptionsWithRequest] | [opt: import("passport-jwt").StrategyOptionsWithoutRequest]) => Strategy & {
    validate(...args: any[]): unknown;
};
export declare class RefreshStrategy extends RefreshStrategy_base {
    constructor(config: ConfigService);
    validate(payload: any): Promise<{
        userId: any;
        tenantId: any;
    }>;
}
export {};
