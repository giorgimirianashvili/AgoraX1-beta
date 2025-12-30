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
  InternalServerErrorException,
} from '@nestjs/common';
import { RegService } from './reg.service';
import { CreateRegDto } from './dto/create-reg.dto';
import { UpdateRegDto } from './dto/update-reg.dto';
import { API0ENUM } from './dto/api0.dto';
import type { Response } from 'express';
import { isNotEmpty } from 'class-validator';
import { Encrypt0r } from 'services/universalEncryptor/universalEncryptor.service';

@Controller('reg')
export class RegController {
  constructor(
    private readonly regService: RegService,
    private enc: Encrypt0r,
  ) {}

  @Post()
  async create(@Body() createRegDto: CreateRegDto, @Res() res: Response) {
    const res0: {
      message: API0ENUM;
      error: string | null;
      data: string | null;
    } = await this.regService.create(createRegDto);
    if (res0.message === API0ENUM.err || res0.data === null) {
      return res
        .status(HttpStatus.INTERNAL_SERVER_ERROR)
        .json({ error: res0.error });
    }

    const res1: string | InternalServerErrorException = await this.enc.encrypt(
      res0.data,
      '/Users/giorgi/Developer/agorax1/back/agorax_v1/keys/public0.pem',
    );
    if (res1 instanceof InternalServerErrorException) {
      return res
        .status(HttpStatus.INTERNAL_SERVER_ERROR)
        .json({ message: 'Error' });
    }
    return res
      .status(HttpStatus.OK)
      .setHeader('identifier', res1)
      .setHeader('Access-Control-Allow-Headers', 'identifier')
      .setHeader('Access-Control-Expose-Headers', 'identifier')
      .json({ message: `All ok!, ${res0.data})`, success: true });
  }
}



// bye!