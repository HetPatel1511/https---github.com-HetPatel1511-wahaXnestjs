// generated-with-ai
import { Column, CreateDateColumn, Entity, Index, ManyToOne, PrimaryGeneratedColumn, Unique } from 'typeorm';
import { Tenant } from './tenant.entity';

export enum UserRole {
	TENANT_ADMIN = 'TENANT_ADMIN',
	MANAGER = 'MANAGER',
	AGENT = 'AGENT',
	AUDITOR = 'AUDITOR',
}

@Entity('users')
@Index(['tenantId'])
@Unique(['tenantId', 'email'])
export class User {
	@PrimaryGeneratedColumn('uuid')
	id!: string;

	@Column({ name: 'tenant_id' })
	tenantId!: string;

	@ManyToOne(() => Tenant, (t) => t.users, { onDelete: 'CASCADE' })
	tenant!: Tenant;

	@Column()
	email!: string;

	@Column({ name: 'password_hash' })
	passwordHash!: string;

	@Column({ type: 'enum', enum: UserRole })
	role!: UserRole;

	@CreateDateColumn({ name: 'created_at' })
	createdAt!: Date;
}
