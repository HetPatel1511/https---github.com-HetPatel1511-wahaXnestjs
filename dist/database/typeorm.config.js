"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createTypeOrmConfig = void 0;
const tenant_entity_1 = require("../entities/tenant.entity");
const user_entity_1 = require("../entities/user.entity");
const waha_session_entity_1 = require("../entities/waha-session.entity");
const message_entity_1 = require("../entities/message.entity");
const createTypeOrmConfig = (cfg) => {
    const databaseUrl = cfg.get('DATABASE_URL');
    const isDev = (cfg.get('NODE_ENV') || 'development') === 'development';
    return {
        type: 'postgres',
        url: databaseUrl,
        autoLoadEntities: false,
        synchronize: isDev,
        logging: isDev,
        entities: [tenant_entity_1.Tenant, user_entity_1.User, waha_session_entity_1.WahaSession, message_entity_1.Message],
        migrations: ['dist/migrations/*.js'],
    };
};
exports.createTypeOrmConfig = createTypeOrmConfig;
//# sourceMappingURL=typeorm.config.js.map