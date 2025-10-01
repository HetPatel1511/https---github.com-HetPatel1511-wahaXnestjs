// generated-with-ai
import { Body, Controller, Headers, HttpCode, Post, UnauthorizedException } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Message, MessageDirection } from '../entities/message.entity';
import { WahaSession } from '../entities/waha-session.entity';
import { WahaWebhookDto } from './dto/waha-webhook.dto';

@ApiTags('webhooks')
@Controller('webhooks')
export class WebhooksController {
	constructor(
		@InjectRepository(Message) private messagesRepo: Repository<Message>,
		@InjectRepository(WahaSession) private sessionsRepo: Repository<WahaSession>
	) {}

	@Post('waha')
	@HttpCode(200)
	async wahaWebhook(@Headers('x-webhook-secret') secret: string, @Body() payload: WahaWebhookDto) {
		console.log('wahaWebhook', secret, payload);
		if (payload.event !== 'message' && payload.event !== 'message.ack') {
			return { ok: true };
		}

		try {
			// Find the session to get tenantId
			const session = await this.sessionsRepo.findOne({
				where: { externalSessionId: payload.session }
			});

			if (!session) {
				return { ok: true };
			}

			// Create message entity
			const message = this.messagesRepo.create({
				tenantId: session.tenantId,
				sessionId: session.id,
				direction: payload.payload.fromMe ? MessageDirection.OUT : MessageDirection.IN,
				fromMsisdn: payload.payload.fromMe ? payload.payload.to : payload.payload.from,
				toMsisdn: payload.payload.fromMe ? payload.payload.from : payload.payload.to,
				body: payload.payload.body || '',
				status: this.getStatusFromAck(payload.payload.ack),
				raw: payload,
			});

			await this.messagesRepo.save(message);

		} catch (error) {
			// Handle error silently
		}

		return { ok: true };
	}

	private getStatusFromAck(ack: number): string {
		switch (ack) {
			case 1: return 'sent';
			case 2: return 'delivered';
			case 3: return 'read';
			default: return 'unknown';
		}
	}
}


