// generated-with-ai
import { Column, CreateDateColumn, Entity, Index, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Tenant } from './tenant.entity';
import { WahaSession } from './waha-session.entity';

export enum MessageDirection {
	IN = 'in',
	OUT = 'out',
}

@Entity('messages')
@Index(['tenantId'])
@Index(['tenantId', 'sessionId'])
export class Message {
	@PrimaryGeneratedColumn('uuid')
	id!: string;

	@Column({ name: 'tenant_id' })
	tenantId!: string;

	@ManyToOne(() => Tenant, (t) => t.messages, { onDelete: 'CASCADE' })
	tenant!: Tenant;

	@Column({ name: 'session_id' })
	sessionId!: string;

	@ManyToOne(() => WahaSession, (s) => s.messages, { onDelete: 'CASCADE' })
	session!: WahaSession;

	@Column({ type: 'enum', enum: MessageDirection })
	direction!: MessageDirection;

	@Column({ name: 'to_msisdn' })
	toMsisdn!: string;

	@Column({ name: 'from_msisdn', type: 'varchar', nullable: true })
	fromMsisdn?: string | null;

	@Column()
	body!: string;

	@Column()
	status!: string;

	@Column({ type: 'json', nullable: true })
	raw?: Record<string, any> | null;

	@CreateDateColumn({ name: 'created_at' })
	createdAt!: Date;
}
