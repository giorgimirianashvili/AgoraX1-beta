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
import { RegService } from './reg.service';
import { CreateRegDto } from './dto/create-reg.dto';
import { UpdateRegDto } from './dto/update-reg.dto';
import { API0ENUM } from './dto/api0.dto';
import type { Response } from 'express';

@Controller('reg')
export class RegController {
  constructor(private readonly regService: RegService) {}

  @Post()
  async create(@Body() createRegDto: CreateRegDto, @Res() res: Response) {
    const res0: {
      message: API0ENUM;
      error: string | null;
      data: string | null;
    } = await this.regService.create(createRegDto);
    if (res0.message === API0ENUM.err) {
      return res
        .status(HttpStatus.INTERNAL_SERVER_ERROR)
        .json({ error: res0.error });
    }
    return res.status(HttpStatus.OK).json({ message: 'All ok!' });
  }

  @Get()
  findAll() {
    return this.regService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.regService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateRegDto: UpdateRegDto) {
    return this.regService.update(+id, updateRegDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.regService.remove(+id);
  }
}
