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
Object.defineProperty(exports, "__esModule", { value: true });
exports.WahaService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
let WahaService = class WahaService {
    cfg;
    baseUrl;
    apiKey;
    constructor(cfg) {
        this.cfg = cfg;
        this.baseUrl = cfg.get('WAHA_BASE_URL');
        this.apiKey = cfg.get('WAHA_API_KEY');
    }
    async health() {
        const res = await fetch(`${this.baseUrl}/health`, {
            headers: { 'X-Api-Key': this.apiKey },
        });
        return { ok: res.ok, status: res.status };
    }
    async sendMessage(message) {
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
};
exports.WahaService = WahaService;
exports.WahaService = WahaService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService])
], WahaService);
//# sourceMappingURL=waha.service.js.map