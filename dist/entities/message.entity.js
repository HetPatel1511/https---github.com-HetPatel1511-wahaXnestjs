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
exports.Message = exports.MessageDirection = void 0;
const typeorm_1 = require("typeorm");
const tenant_entity_1 = require("./tenant.entity");
const waha_session_entity_1 = require("./waha-session.entity");
var MessageDirection;
(function (MessageDirection) {
    MessageDirection["IN"] = "in";
    MessageDirection["OUT"] = "out";
})(MessageDirection || (exports.MessageDirection = MessageDirection = {}));
let Message = class Message {
    id;
    tenantId;
    tenant;
    sessionId;
    session;
    direction;
    toMsisdn;
    fromMsisdn;
    body;
    status;
    raw;
    createdAt;
};
exports.Message = Message;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], Message.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'tenant_id' }),
    __metadata("design:type", String)
], Message.prototype, "tenantId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => tenant_entity_1.Tenant, (t) => t.messages, { onDelete: 'CASCADE' }),
    __metadata("design:type", tenant_entity_1.Tenant)
], Message.prototype, "tenant", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'session_id' }),
    __metadata("design:type", String)
], Message.prototype, "sessionId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => waha_session_entity_1.WahaSession, (s) => s.messages, { onDelete: 'CASCADE' }),
    __metadata("design:type", waha_session_entity_1.WahaSession)
], Message.prototype, "session", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'enum', enum: MessageDirection }),
    __metadata("design:type", String)
], Message.prototype, "direction", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'to_msisdn' }),
    __metadata("design:type", String)
], Message.prototype, "toMsisdn", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'from_msisdn', type: 'varchar', nullable: true }),
    __metadata("design:type", Object)
], Message.prototype, "fromMsisdn", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], Message.prototype, "body", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], Message.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'json', nullable: true }),
    __metadata("design:type", Object)
], Message.prototype, "raw", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'created_at' }),
    __metadata("design:type", Date)
], Message.prototype, "createdAt", void 0);
exports.Message = Message = __decorate([
    (0, typeorm_1.Entity)('messages'),
    (0, typeorm_1.Index)(['tenantId']),
    (0, typeorm_1.Index)(['tenantId', 'sessionId'])
], Message);
//# sourceMappingURL=message.entity.js.map