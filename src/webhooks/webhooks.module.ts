// generated-with-ai
import { Module } from '@nestjs/common';
import { WebhooksController } from './webhooks.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Message } from '../entities/message.entity';
import { WahaSession } from '../entities/waha-session.entity';

@Module({
	imports: [TypeOrmModule.forFeature([Message, WahaSession])],
	controllers: [WebhooksController],
})
export class WebhooksModule {}


