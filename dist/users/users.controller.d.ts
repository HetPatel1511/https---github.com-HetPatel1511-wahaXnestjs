import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
export declare class UsersController {
    private users;
    constructor(users: UsersService);
    me(req: any): Promise<import("../entities/user.entity").User | null>;
    create(tenantId: string, createUserDto: CreateUserDto): Promise<import("../entities/user.entity").User>;
    list(tenantId: string): Promise<import("../entities/user.entity").User[]>;
}
