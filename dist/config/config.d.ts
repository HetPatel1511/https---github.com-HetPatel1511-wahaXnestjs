import { z } from 'zod';
declare const EnvSchema: z.ZodObject<{
    NODE_ENV: z.ZodDefault<z.ZodEnum<{
        development: "development";
        test: "test";
        production: "production";
    }>>;
    PORT: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
    DATABASE_URL: z.ZodString;
    JWT_ACCESS_SECRET: z.ZodString;
    JWT_REFRESH_SECRET: z.ZodString;
    JWT_ACCESS_TTL: z.ZodDefault<z.ZodString>;
    JWT_REFRESH_TTL: z.ZodDefault<z.ZodString>;
    WAHA_BASE_URL: z.ZodString;
    WAHA_API_KEY: z.ZodString;
    WEBHOOK_SECRET: z.ZodString;
    ALLOWED_ORIGINS: z.ZodDefault<z.ZodString>;
}, z.core.$strip>;
export type AppConfig = z.infer<typeof EnvSchema> & {
    allowedOriginsParsed: string[];
};
export declare const validateEnv: (config: Record<string, unknown>) => AppConfig;
declare const _default: (() => {}) & import("@nestjs/config").ConfigFactoryKeyHost<{}>;
export default _default;
