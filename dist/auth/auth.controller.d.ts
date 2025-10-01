import { AuthService } from './auth.service';
import { RefreshTokenDto } from './dto/refresh-token.dto';
export declare class AuthController {
    private auth;
    constructor(auth: AuthService);
    login(body: {
        tenantId: string;
        email: string;
        password: string;
    }): Promise<{
        accessToken: string;
        refreshToken: string;
    }>;
    refresh(body: RefreshTokenDto): Promise<{
        accessToken: string;
        refreshToken: string;
    }>;
}
