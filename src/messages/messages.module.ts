// generated-with-ai
import { Module } from '@nestjs/common';
import { MessagesService } from './messages.service';
import { MessagesController } from './messages.controller';
import { WahaModule } from '../waha/waha.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Message } from '../entities/message.entity';

@Module({
	imports: [TypeOrmModule.forFeature([Message]), WahaModule],
	providers: [MessagesService],
	controllers: [MessagesController],
})
export class MessagesModule {}


