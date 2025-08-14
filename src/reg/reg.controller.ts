import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { RegService } from './reg.service';
import { CreateRegDto } from './dto/create-reg.dto';
import { UpdateRegDto } from './dto/update-reg.dto';

@Controller('reg')
export class RegController {
  constructor(private readonly regService: RegService) {}

  @Post()
  create(@Body() createRegDto: CreateRegDto) {
    return this.regService.create(createRegDto);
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
