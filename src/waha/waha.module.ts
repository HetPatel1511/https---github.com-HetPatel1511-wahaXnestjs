// generated-with-ai
import { Module } from '@nestjs/common';
import { WahaService } from './waha.service';
import { WahaController } from './waha.controller';
import { SessionsController } from './sessions.controller';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { WahaSession } from '../entities/waha-session.entity';

@Module({
	imports: [ConfigModule, TypeOrmModule.forFeature([WahaSession])],
	providers: [WahaService],
	controllers: [WahaController, SessionsController],
	exports: [WahaService],
})
export class WahaModule {}


