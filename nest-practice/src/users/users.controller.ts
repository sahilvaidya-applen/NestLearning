import { Controller, Get, Body, Post, Param } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';

@Controller('users')
export class UsersController {
  constructor(private readonly userService: UsersService) {}

  @Post()
  create(@Body() createuserdto: CreateUserDto) {
    return this.userService.create(createuserdto);
  }

  @Get()
  findAll() {
    return this.userService.findAll();
  }
  @Get(':id')
  findOne(@Param(':id') id: string) {
    return this.userService.findOne(+id);
  }
}
