// generated-with-ai
import { Column, CreateDateColumn, Entity, Index, ManyToOne, OneToMany, PrimaryGeneratedColumn, Unique } from 'typeorm';
import { Tenant } from './tenant.entity';
import { Message } from './message.entity';

@Entity('waha_sessions')
@Index(['tenantId'])
@Unique(['tenantId', 'externalSessionId'])
export class WahaSession {
	@PrimaryGeneratedColumn('uuid')
	id!: string;

	@Column({ name: 'tenant_id' })
	tenantId!: string;

	@ManyToOne(() => Tenant, (t) => t.sessions, { onDelete: 'CASCADE' })
	tenant!: Tenant;

	@Column({ name: 'external_session_id' })
	externalSessionId!: string;

	@Column()
	status!: string;

	@Column({ type: 'json', nullable: true })
	meta?: Record<string, any> | null;

	@Column({ name: 'last_qr', type: 'varchar', nullable: true })
	lastQr?: string | null;

	@Column({ type: 'varchar', nullable: true })
	engine?: string | null;

	@CreateDateColumn({ name: 'created_at' })
	createdAt!: Date;

	@OneToMany(() => Message, (m) => m.session)
	messages!: Message[];
}
