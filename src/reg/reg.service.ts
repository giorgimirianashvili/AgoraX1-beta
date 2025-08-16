import { Injectable } from '@nestjs/common';
import { CreateRegDto } from './dto/create-reg.dto';
import { UpdateRegDto } from './dto/update-reg.dto';

@Injectable()
export class RegService {
  async create(createRegDto: CreateRegDto) {
    return 'This action adds a new reg';
  }

  findAll() {
    return `This action returns all reg`;
  }

  findOne(id: number) {
    return `This action returns a #${id} reg`;
  }

  update(id: number, updateRegDto: UpdateRegDto) {
    return `This action updates a #${id} reg`;
  }

  remove(id: number) {
    return `This action removes a #${id} reg`;
  }
}
