import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { DelService } from './del.service';
import { CreateDelDto } from './dto/create-del.dto';
import { UpdateDelDto } from './dto/update-del.dto';

@Controller('del')
export class DelController {
  constructor(private readonly delService: DelService) {}

  @Post()
  create(@Body() createDelDto: CreateDelDto) {
    return this.delService.create(createDelDto);
  }

  @Get()
  findAll() {
    return this.delService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.delService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateDelDto: UpdateDelDto) {
    return this.delService.update(+id, updateDelDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.delService.remove(+id);
  }
}
