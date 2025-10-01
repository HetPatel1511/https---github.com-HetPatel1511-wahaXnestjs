import { Repository } from 'typeorm';
import { User } from '../entities/user.entity';
import { CreateUserDto } from './dto/create-user.dto';
export declare class UsersService {
    private usersRepo;
    constructor(usersRepo: Repository<User>);
    getMe(userId: string): Promise<User | null>;
    create(tenantId: string, createUserDto: CreateUserDto): Promise<User>;
    listByTenant(tenantId: string): Promise<User[]>;
}
