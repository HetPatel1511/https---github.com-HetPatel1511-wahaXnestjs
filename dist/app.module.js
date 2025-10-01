"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const app_controller_1 = require("./app.controller");
const app_service_1 = require("./app.service");
const config_1 = require("@nestjs/config");
const config_2 = require("./config/config");
const nestjs_pino_1 = require("nestjs-pino");
const logger_1 = require("./common/logger");
const auth_module_1 = require("./auth/auth.module");
const users_module_1 = require("./users/users.module");
const tenants_module_1 = require("./tenants/tenants.module");
const waha_module_1 = require("./waha/waha.module");
const messages_module_1 = require("./messages/messages.module");
const webhooks_module_1 = require("./webhooks/webhooks.module");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_config_1 = require("./database/typeorm.config");
const seeder_service_1 = require("./database/seeder.service");
const tenant_entity_1 = require("./entities/tenant.entity");
const user_entity_1 = require("./entities/user.entity");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({ isGlobal: true, validate: config_2.validateEnv }),
            nestjs_pino_1.LoggerModule.forRoot({ pinoHttp: logger_1.pinoHttpOptions }),
            typeorm_1.TypeOrmModule.forRootAsync({
                inject: [config_1.ConfigService],
                useFactory: (cfg) => (0, typeorm_config_1.createTypeOrmConfig)(cfg),
            }),
            typeorm_1.TypeOrmModule.forFeature([tenant_entity_1.Tenant, user_entity_1.User]),
            auth_module_1.AuthModule,
            users_module_1.UsersModule,
            tenants_module_1.TenantsModule,
            waha_module_1.WahaModule,
            messages_module_1.MessagesModule,
            webhooks_module_1.WebhooksModule,
        ],
        controllers: [app_controller_1.AppController],
        providers: [app_service_1.AppService, seeder_service_1.SeederService],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map