// generated-with-ai
import { registerAs } from '@nestjs/config';
import { z } from 'zod';

const EnvSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().default(4000),

  DATABASE_URL: z.string().url(),

  JWT_ACCESS_SECRET: z.string().min(16),
  JWT_REFRESH_SECRET: z.string().min(16),
  JWT_ACCESS_TTL: z.string().default('15m'),
  JWT_REFRESH_TTL: z.string().default('7d'),

  WAHA_BASE_URL: z.string().url(),
  WAHA_API_KEY: z.string().min(8),
  WEBHOOK_SECRET: z.string().min(8),

  ALLOWED_ORIGINS: z.string().default('http://localhost:3000'),
});

export type AppConfig = z.infer<typeof EnvSchema> & {
  allowedOriginsParsed: string[];
};

export const validateEnv = (config: Record<string, unknown>): AppConfig => {
  const parsed = EnvSchema.safeParse(config);
  if (!parsed.success) {
    const formatted = parsed.error.issues.map((i) => `${i.path.join('.')}: ${i.message}`).join(', ');
    throw new Error(`Invalid environment variables: ${formatted}`);
  }
  const allowedOriginsParsed = String(parsed.data.ALLOWED_ORIGINS)
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  return { ...parsed.data, allowedOriginsParsed } as AppConfig;
};

export default registerAs('app', () => ({}));


