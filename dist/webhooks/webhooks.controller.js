"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.WebhooksController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const message_entity_1 = require("../entities/message.entity");
const waha_session_entity_1 = require("../entities/waha-session.entity");
const waha_webhook_dto_1 = require("./dto/waha-webhook.dto");
let WebhooksController = class WebhooksController {
    messagesRepo;
    sessionsRepo;
    constructor(messagesRepo, sessionsRepo) {
        this.messagesRepo = messagesRepo;
        this.sessionsRepo = sessionsRepo;
    }
    async wahaWebhook(secret, payload) {
        console.log('wahaWebhook', secret, payload);
        if (payload.event !== 'message' && payload.event !== 'message.ack') {
            return { ok: true };
        }
        try {
            const session = await this.sessionsRepo.findOne({
                where: { externalSessionId: payload.session }
            });
            if (!session) {
                return { ok: true };
            }
            const message = this.messagesRepo.create({
                tenantId: session.tenantId,
                sessionId: session.id,
                direction: payload.payload.fromMe ? message_entity_1.MessageDirection.OUT : message_entity_1.MessageDirection.IN,
                fromMsisdn: payload.payload.fromMe ? payload.payload.to : payload.payload.from,
                toMsisdn: payload.payload.fromMe ? payload.payload.from : payload.payload.to,
                body: payload.payload.body || '',
                status: this.getStatusFromAck(payload.payload.ack),
                raw: payload,
            });
            await this.messagesRepo.save(message);
        }
        catch (error) {
        }
        return { ok: true };
    }
    getStatusFromAck(ack) {
        switch (ack) {
            case 1: return 'sent';
            case 2: return 'delivered';
            case 3: return 'read';
            default: return 'unknown';
        }
    }
};
exports.WebhooksController = WebhooksController;
__decorate([
    (0, common_1.Post)('waha'),
    (0, common_1.HttpCode)(200),
    __param(0, (0, common_1.Headers)('x-webhook-secret')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, waha_webhook_dto_1.WahaWebhookDto]),
    __metadata("design:returntype", Promise)
], WebhooksController.prototype, "wahaWebhook", null);
exports.WebhooksController = WebhooksController = __decorate([
    (0, swagger_1.ApiTags)('webhooks'),
    (0, common_1.Controller)('webhooks'),
    __param(0, (0, typeorm_1.InjectRepository)(message_entity_1.Message)),
    __param(1, (0, typeorm_1.InjectRepository)(waha_session_entity_1.WahaSession)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], WebhooksController);
//# sourceMappingURL=webhooks.controller.js.map