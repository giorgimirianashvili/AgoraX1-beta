import { Injectable } from '@nestjs/common';
import { CreateDelDto } from './dto/create-del.dto';
import { UpdateDelDto } from './dto/update-del.dto';

@Injectable()
export class DelService {
  create(createDelDto: CreateDelDto) {
    return 'This action adds a new del';
  }

  findAll() {
    return `This action returns all del`;
  }

  findOne(id: number) {
    return `This action returns a #${id} del`;
  } 

  update(id: number, updateDelDto: UpdateDelDto) {
    return `This action updates a #${id} del`;
  }
  
  remove(id: number) {
    return `This action removes a #${id} del`;
  }
}
