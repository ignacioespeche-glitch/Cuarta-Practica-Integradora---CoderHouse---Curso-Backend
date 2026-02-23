import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { User } from './entities/user.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UsersService {
  private users: User[] = [];

  constructor() {
    this.users = [
      { id: 1, name: 'Ignacio', email: 'igna@mail.com' },
      { id: 2, name: 'Luna', email: 'luna@mail.com' },
      { id: 3, name: 'Coder', email: 'coder@mail.com' },
    ];
  }

  findAll(limit?: number): User[] {
    return limit ? this.users.slice(0, limit) : this.users;
  }

  findOne(id: number): User {
    const user = this.users.find((u) => u.id === id);

    if (!user) {
      throw new HttpException('User not found', HttpStatus.NOT_FOUND);
    }

    return user;
  }

  create(createUserDto: CreateUserDto): User {
    const newUser: User = {
      id: this.users.length + 1,
      ...createUserDto,
    };

    this.users.push(newUser);
    return newUser;
  }

  update(id: number, updateUserDto: UpdateUserDto): User {
    const user = this.findOne(id);

    Object.assign(user, updateUserDto);

    return user;
  }

  remove(id: number): string {
    const index = this.users.findIndex((u) => u.id === id);

    if (index === -1) {
      throw new HttpException('User not found', HttpStatus.NOT_FOUND);
    }

    this.users.splice(index, 1);

    return 'User deleted';
  }
}
