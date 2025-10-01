// generated-with-ai
import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { ConfigService } from '@nestjs/config';
import { Tenant } from '../entities/tenant.entity';
import { User } from '../entities/user.entity';
import { WahaSession } from '../entities/waha-session.entity';
import { Message } from '../entities/message.entity';

export const createTypeOrmConfig = (cfg: ConfigService): TypeOrmModuleOptions => {
	const databaseUrl = cfg.get<string>('DATABASE_URL')!;
	const isDev = (cfg.get<string>('NODE_ENV') || 'development') === 'development';
	return {
		type: 'postgres',
		url: databaseUrl,
		autoLoadEntities: false,
		synchronize: isDev,
		logging: isDev,
		entities: [Tenant, User, WahaSession, Message],
		migrations: ['dist/migrations/*.js'],
	};
};
