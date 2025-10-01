// generated-with-ai
import { Column, CreateDateColumn, Entity, OneToMany, PrimaryGeneratedColumn, Unique } from 'typeorm';
import { User } from './user.entity';
import { WahaSession } from './waha-session.entity';
import { Message } from './message.entity';

@Entity('tenants')
@Unique(['name'])
export class Tenant {
	@PrimaryGeneratedColumn('uuid')
	id!: string;

	@Column()
	name!: string;

	@CreateDateColumn({ name: 'created_at' })
	createdAt!: Date;

	@OneToMany(() => User, (u) => u.tenant)
	users!: User[];

	@OneToMany(() => WahaSession, (s) => s.tenant)
	sessions!: WahaSession[];

	@OneToMany(() => Message, (m) => m.tenant)
	messages!: Message[];
}
