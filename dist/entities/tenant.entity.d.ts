import { User } from './user.entity';
import { WahaSession } from './waha-session.entity';
import { Message } from './message.entity';
export declare class Tenant {
    id: string;
    name: string;
    createdAt: Date;
    users: User[];
    sessions: WahaSession[];
    messages: Message[];
}
