import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Res,
  HttpStatus,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { CreateAuthDto } from './dto/create-auth.dto';
import { UpdateAuthDto } from './dto/update-auth.dto';
import {API0, API0ENUM} from 'global-dto/gdto.dto';
import type { Response } from 'express';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post()
  async create(@Body() createAuthDto: CreateAuthDto, @Res() res: Response) {
    return res.json({data: (await this.authService.login(createAuthDto)).data, success: true})
  }
  // @Post('authenticate')
  // async authenticate(@Body() ){

  // }
}
