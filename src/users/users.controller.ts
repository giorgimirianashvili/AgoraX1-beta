import { Controller, Get } from '@nestjs/common';
import { UsersService } from './users.service';
import { API0ENUM } from 'global-dto/gdto.dto';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}
  @Get()
  async getAllUsers() {
    return await this.usersService.unauthorizedFetcherOfAllUsers();
  }
}
