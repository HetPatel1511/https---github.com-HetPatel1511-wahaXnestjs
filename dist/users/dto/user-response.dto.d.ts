import { UserRole } from '../../entities/user.entity';
export declare class UserResponseDto {
    id: string;
    email: string;
    role: UserRole;
    createdAt: Date;
    tenantId: string;
}
