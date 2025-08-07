// backend/src/users/users.service.ts (versión corregida)
import { Injectable, OnModuleInit, NotFoundException } from '@nestjs/common'; // <-- 1. Importa NotFoundException
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';

@Injectable()
export class UsersService implements OnModuleInit {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  async onModuleInit() {
    const testUser = await this.usersRepository.findOne({
      where: { email: 'test@example.com' },
    });

    if (!testUser) {
      console.log('Test user not found, creating one...');
      const newUser = this.usersRepository.create({
        email: 'test@example.com',
      });
      await this.usersRepository.save(newUser);
      console.log('Test user created.');
    }
  }

  // 2. Método 'findOne' corregido
  async findOne(id: number): Promise<User> {
    const user = await this.usersRepository.findOneBy({ id });
    if (!user) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }
    return user;
  }
}