"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateEnv = void 0;
const config_1 = require("@nestjs/config");
const zod_1 = require("zod");
const EnvSchema = zod_1.z.object({
    NODE_ENV: zod_1.z.enum(['development', 'test', 'production']).default('development'),
    PORT: zod_1.z.coerce.number().default(4000),
    DATABASE_URL: zod_1.z.string().url(),
    JWT_ACCESS_SECRET: zod_1.z.string().min(16),
    JWT_REFRESH_SECRET: zod_1.z.string().min(16),
    JWT_ACCESS_TTL: zod_1.z.string().default('15m'),
    JWT_REFRESH_TTL: zod_1.z.string().default('7d'),
    WAHA_BASE_URL: zod_1.z.string().url(),
    WAHA_API_KEY: zod_1.z.string().min(8),
    WEBHOOK_SECRET: zod_1.z.string().min(8),
    ALLOWED_ORIGINS: zod_1.z.string().default('http://localhost:3000'),
});
const validateEnv = (config) => {
    const parsed = EnvSchema.safeParse(config);
    if (!parsed.success) {
        const formatted = parsed.error.issues.map((i) => `${i.path.join('.')}: ${i.message}`).join(', ');
        throw new Error(`Invalid environment variables: ${formatted}`);
    }
    const allowedOriginsParsed = String(parsed.data.ALLOWED_ORIGINS)
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
    return { ...parsed.data, allowedOriginsParsed };
};
exports.validateEnv = validateEnv;
exports.default = (0, config_1.registerAs)('app', () => ({}));
//# sourceMappingURL=config.js.map