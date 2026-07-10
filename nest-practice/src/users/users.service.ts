import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '@prisma/client';
@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}
  // async create(createUserDto: CreateUserDto) {
  //   const user = await this.prisma.user.findUnique({
  //     where: {
  //       email: createUserDto.email,
  //     },
  //   });
  //   if (user) {
  //     throw new BadRequestException('Email already exists');
  //   }
  //   return this.prisma.user.create({
  //     data: createUserDto,
  //   });
  // }
  async create(createUserDto: CreateUserDto) {
    try {
      return await this.prisma.user.create({
        data: createUserDto,
      });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        switch (error.code) {
          case 'P2002':
            throw new BadRequestException('Email already exists');
        }
      }

      throw new BadRequestException('Failed to create user');
    }
  }

  async findAll() {
    const users = await this.prisma.user.findMany();

    if (!users) {
      throw new NotFoundException('Üser is not found');
    }
    return { users };
  }

  async findOne(id: number) {
    let user = await this.prisma.user.findUnique({
      where: {
        id,
      },
    });
    if (!user) {
      throw new NotFoundException('Üser is not found');
    }
    return user;
  }

  async update(id: number, updateUserDto: UpdateUserDto) {
    try {
      return await this.prisma.user.update({
        where: { id },
        data: updateUserDto,
      });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === 'P2025') {
          throw new NotFoundException('Úser not found');
        }
        if (error.code === 'P2002') {
          throw new BadRequestException();
        }
      }
    }
  }

  remove(id: number) {
    return `This action removes a #${id} user`;
  }
}
