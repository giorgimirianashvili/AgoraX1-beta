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
  Req,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { CreateAuthDto } from './dto/create-auth.dto';
import { UpdateAuthDto } from './dto/update-auth.dto';
import { API0, API0ENUM } from 'global-dto/gdto.dto';
import type { Response, Request } from 'express';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post()
  async create(@Body() createAuthDto: CreateAuthDto, @Res() res: Response) {
    return res.json({
      data: (await this.authService.login(createAuthDto)).data,
      success: true,
    });
  }
  @Post('authenticate')
  async authenticate(@Req() request: Request, @Res() response: Response) {
    const headers0 = await request.headers['access-token'];
    if (!headers0) {
      console.log('here');
      return response.status(404).json({ data: 'Unable to access stuff' });
    }
    console.log(headers0);
    return response.status(200).json({ success: true });
  }
}
