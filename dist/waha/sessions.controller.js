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
exports.SessionsController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const passport_1 = require("@nestjs/passport");
const tenant_guard_1 = require("../common/tenant.guard");
const roles_1 = require("../common/roles");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const waha_session_entity_1 = require("../entities/waha-session.entity");
const pagination_dto_1 = require("../common/pagination.dto");
let SessionsController = class SessionsController {
    sessionsRepo;
    constructor(sessionsRepo) {
        this.sessionsRepo = sessionsRepo;
    }
    async create(tenantId, body) {
        const entity = this.sessionsRepo.create({ tenantId, externalSessionId: body.externalSessionId, status: 'working' });
        return this.sessionsRepo.save(entity);
    }
    async list(tenantId, q) {
        const { skip, take } = (0, pagination_dto_1.toSkipTake)(q);
        const [items, total] = await this.sessionsRepo.findAndCount({ where: { tenantId }, skip, take, order: { createdAt: 'DESC' } });
        const page = q.page ?? 1;
        const size = q.size ?? take;
        return { items, page, size, total, hasMore: skip + items.length < total };
    }
    async stop(tenantId, id) {
        const session = await this.sessionsRepo.findOne({ where: { externalSessionId: id, tenantId } });
        if (!session) {
            throw new common_1.HttpException('Session not found', common_1.HttpStatus.NOT_FOUND);
        }
        session.status = 'stopped';
        return this.sessionsRepo.save(session);
    }
};
exports.SessionsController = SessionsController;
__decorate([
    (0, common_1.Post)(),
    (0, roles_1.Roles)('TENANT_ADMIN'),
    __param(0, (0, common_1.Headers)('x-tenant-id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], SessionsController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, roles_1.Roles)('TENANT_ADMIN', 'MANAGER', 'AGENT', 'AUDITOR'),
    __param(0, (0, common_1.Headers)('x-tenant-id')),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, pagination_dto_1.PageQueryDto]),
    __metadata("design:returntype", Promise)
], SessionsController.prototype, "list", null);
__decorate([
    (0, common_1.Post)(':id/stop'),
    (0, roles_1.Roles)('TENANT_ADMIN'),
    __param(0, (0, common_1.Headers)('x-tenant-id')),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], SessionsController.prototype, "stop", null);
exports.SessionsController = SessionsController = __decorate([
    (0, swagger_1.ApiTags)('waha/sessions'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('jwt'), tenant_guard_1.TenantGuard),
    (0, common_1.Controller)('waha/sessions'),
    __param(0, (0, typeorm_1.InjectRepository)(waha_session_entity_1.WahaSession)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], SessionsController);
//# sourceMappingURL=sessions.controller.js.map