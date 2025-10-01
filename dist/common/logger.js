"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.pinoHttpOptions = void 0;
exports.pinoHttpOptions = {
    transport: process.env.NODE_ENV !== 'production' ? { target: 'pino-pretty' } : undefined,
    level: process.env.NODE_ENV === 'production' ? 'info' : 'debug',
};
//# sourceMappingURL=logger.js.map