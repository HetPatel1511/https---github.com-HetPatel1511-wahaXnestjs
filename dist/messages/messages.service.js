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
exports.MessagesService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const message_entity_1 = require("../entities/message.entity");
const waha_service_1 = require("../waha/waha.service");
let MessagesService = class MessagesService {
    messagesRepo;
    wahaService;
    constructor(messagesRepo, wahaService) {
        this.messagesRepo = messagesRepo;
        this.wahaService = wahaService;
    }
    async sendOutbound(params) {
        const message = this.messagesRepo.create({
            tenantId: params.tenantId,
            sessionId: params.sessionId,
            direction: message_entity_1.MessageDirection.OUT,
            toMsisdn: params.to,
            body: params.body,
            status: 'queued',
        });
        const res = await this.wahaService.sendMessage({ chatId: params.to, text: params.body, session: "default" });
        if (res.ok) {
            message.status = 'sent';
        }
        else {
            message.status = 'failed';
        }
        return this.messagesRepo.save(message);
    }
    async listByTenant(tenantId, options) {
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
};
exports.MessagesService = MessagesService;
exports.MessagesService = MessagesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(message_entity_1.Message)),
    __metadata("design:paramtypes", [typeorm_2.Repository, waha_service_1.WahaService])
], MessagesService);
//# sourceMappingURL=messages.service.js.map