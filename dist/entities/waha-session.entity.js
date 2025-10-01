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
exports.WahaSession = void 0;
const typeorm_1 = require("typeorm");
const tenant_entity_1 = require("./tenant.entity");
const message_entity_1 = require("./message.entity");
let WahaSession = class WahaSession {
    id;
    tenantId;
    tenant;
    externalSessionId;
    status;
    meta;
    lastQr;
    engine;
    createdAt;
    messages;
};
exports.WahaSession = WahaSession;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], WahaSession.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'tenant_id' }),
    __metadata("design:type", String)
], WahaSession.prototype, "tenantId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => tenant_entity_1.Tenant, (t) => t.sessions, { onDelete: 'CASCADE' }),
    __metadata("design:type", tenant_entity_1.Tenant)
], WahaSession.prototype, "tenant", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'external_session_id' }),
    __metadata("design:type", String)
], WahaSession.prototype, "externalSessionId", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], WahaSession.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'json', nullable: true }),
    __metadata("design:type", Object)
], WahaSession.prototype, "meta", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'last_qr', type: 'varchar', nullable: true }),
    __metadata("design:type", Object)
], WahaSession.prototype, "lastQr", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', nullable: true }),
    __metadata("design:type", Object)
], WahaSession.prototype, "engine", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'created_at' }),
    __metadata("design:type", Date)
], WahaSession.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => message_entity_1.Message, (m) => m.session),
    __metadata("design:type", Array)
], WahaSession.prototype, "messages", void 0);
exports.WahaSession = WahaSession = __decorate([
    (0, typeorm_1.Entity)('waha_sessions'),
    (0, typeorm_1.Index)(['tenantId']),
    (0, typeorm_1.Unique)(['tenantId', 'externalSessionId'])
], WahaSession);
//# sourceMappingURL=waha-session.entity.js.map