import { Repository } from 'typeorm';
import { User } from '../entities/user.entity';
import { JwtService } from '@nestjs/jwt';
export declare class AuthService {
    private usersRepo;
    private jwt;
    constructor(usersRepo: Repository<User>, jwt: JwtService);
    validateUserByEmail(tenantId: string, email: string, password: string): Promise<User>;
    issueTokens(user: {
        id: string;
        tenantId: string;
        role: string;
    }): Promise<{
        accessToken: string;
        refreshToken: string;
    }>;
    validateRefreshToken(refreshToken: string): Promise<{
        id: any;
        tenantId: any;
        role: import("../entities/user.entity").UserRole;
    }>;
    refreshTokens(refreshToken: string): Promise<{
        accessToken: string;
        refreshToken: string;
    }>;
}
