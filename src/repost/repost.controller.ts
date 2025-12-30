import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Req,
} from '@nestjs/common';
import { RepostService } from './repost.service';
import { CreateRepostDto } from './dto/create-repost.dto';
import { UpdateRepostDto } from './dto/update-repost.dto';
// import type { Request } from 'express';

@Controller('repost')
export class RepostController {
  constructor(private readonly repostService: RepostService) {}

  // @Post()
  // async create(@Req() request: Request) {
  //   const extracted_headers = await request.headers;
  //   console.log(extracted_headers.token);
  //   // return this.repostService.create();
  // }

  @Get()
  findAll() {
    return this.repostService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.repostService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateRepostDto: UpdateRepostDto) {
    return this.repostService.update(+id, updateRepostDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.repostService.remove(+id);
  }
}
