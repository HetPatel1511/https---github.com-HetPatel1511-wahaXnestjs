// generated-with-ai
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Message, MessageDirection } from '../entities/message.entity';
import { WahaService } from 'src/waha/waha.service';

@Injectable()
export class MessagesService {
	constructor(@InjectRepository(Message) private messagesRepo: Repository<Message>, private wahaService: WahaService) {}

	async sendOutbound(params: { tenantId: string; sessionId: string; to: string; body: string }) {
		const message = this.messagesRepo.create({
			tenantId: params.tenantId,
			sessionId: params.sessionId,
			direction: MessageDirection.OUT,
			toMsisdn: params.to,
			body: params.body,
			status: 'queued',
		});
		const res = await this.wahaService.sendMessage({ chatId: params.to, text: params.body, session: "default" });
		if (res.ok) {
			message.status = 'sent';
		} else {
			message.status = 'failed';
		}
		return this.messagesRepo.save(message);
	}

	async listByTenant(tenantId: string, options?: { skip?: number; take?: number }) {
		const skip = options?.skip ?? 0;
		const take = options?.take ?? 50;
		const [items, total] = await this.messagesRepo.findAndCount({
			where: { tenantId },
			skip,
			take,
			order: { createdAt: 'DESC' }
		});
		return { items, total, skip, take };
	}
}


