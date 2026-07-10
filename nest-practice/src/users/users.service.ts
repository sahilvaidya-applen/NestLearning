import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';

@Injectable()
export class UsersService {
  private users: any[] = [];

  create(createuserdto: CreateUserDto) {
    const existingUSer = this.users.find(
      (user) => user.email === createuserdto.email,
    );
    if (existingUSer) {
      throw new BadRequestException('Email already exists');
    }
    const user = {
      id: this.users.length + 1,
      ...createuserdto,
    };
    this.users.push(user);
    return {
      messafe: 'Üser created successfully',
      data: user,
    };
  }
  findAll() {
    return {
      message: 'user fetched succesfully',
      user: this.users,
    };
  }

  findOne(id: number) {
    const existingUSer = this.users.find((user) => user.id === id);
    if (existingUSer) {
      throw new BadRequestException(`User is not found with this ${id}`);
    }
    return {
      message: 'user fetched succesfully',
      user: this.users,
    };
  }
}
