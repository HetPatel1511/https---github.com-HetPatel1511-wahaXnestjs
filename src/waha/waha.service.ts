// generated-with-ai
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class WahaService {
  private baseUrl: string;
  private apiKey: string;

  constructor(private cfg: ConfigService) {
    this.baseUrl = cfg.get<string>('WAHA_BASE_URL')!;
    this.apiKey = cfg.get<string>('WAHA_API_KEY')!;
  }

  async health() {
    const res = await fetch(`${this.baseUrl}/health`, {
      headers: { 'X-Api-Key': this.apiKey },
    });
    return { ok: res.ok, status: res.status };
  }
  
  async sendMessage(message: { chatId: string; text: string; session: string }) {
    const res = await fetch(`${this.baseUrl}/api/sendText`, {
      headers: {
        'X-Api-Key': this.apiKey,
        'Content-Type': 'application/json',
      },
      method: 'POST',
      body: JSON.stringify({
        chatId: message.chatId,
        text: message.text,
        session: message.session,
      }),
    });
    return { ok: res.ok, status: res.status };
  }
}


