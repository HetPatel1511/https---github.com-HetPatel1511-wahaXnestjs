import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { validateEnv } from './config/config';
import { LoggerModule } from 'nestjs-pino';
import { pinoHttpOptions } from './common/logger';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { TenantsModule } from './tenants/tenants.module';
import { WahaModule } from './waha/waha.module';
import { MessagesModule } from './messages/messages.module';
import { WebhooksModule } from './webhooks/webhooks.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { createTypeOrmConfig } from './database/typeorm.config';
import { SeederService } from './database/seeder.service';
import { Tenant } from './entities/tenant.entity';
import { User } from './entities/user.entity';

@Module({
	imports: [
		ConfigModule.forRoot({ isGlobal: true, validate: validateEnv }),
		LoggerModule.forRoot({ pinoHttp: pinoHttpOptions }),
    TypeOrmModule.forRootAsync({
			inject: [ConfigService],
			useFactory: (cfg: ConfigService) => createTypeOrmConfig(cfg),
		}),
    TypeOrmModule.forFeature([Tenant, User]),
		AuthModule,
		UsersModule,
		TenantsModule,
		WahaModule,
		MessagesModule,
		WebhooksModule,
	],
	controllers: [AppController],
  providers: [AppService, SeederService],
})
export class AppModule {}
