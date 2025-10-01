// generated-with-ai
import { Injectable, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../entities/user.entity';
import { CreateUserDto } from './dto/create-user.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
	constructor(@InjectRepository(User) private usersRepo: Repository<User>) {}

	getMe(userId: string) {
		return this.usersRepo.findOne({ where: { id: userId } });
	}

	async create(tenantId: string, createUserDto: CreateUserDto) {
		// Check if user already exists
		const existingUser = await this.usersRepo.findOne({
			where: { tenantId, email: createUserDto.email }
		});
		
		if (existingUser) {
			throw new ConflictException('User with this email already exists in this tenant');
		}

		// Hash the password
		const passwordHash = await bcrypt.hash(createUserDto.password, 10);

		// Create and save the user
		const user = this.usersRepo.create({
			tenantId,
			email: createUserDto.email,
			passwordHash,
			role: createUserDto.role
		});

		return this.usersRepo.save(user);
	}

	async listByTenant(tenantId: string) {
		return this.usersRepo.find({ where: { tenantId } });
	}
}


