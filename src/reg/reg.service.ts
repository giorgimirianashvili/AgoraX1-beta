import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { CreateRegDto } from './dto/create-reg.dto';
import { UpdateRegDto } from './dto/update-reg.dto';
import { PrismaService } from 'prisma/prisma.service';
import { BufferMod } from 'services/buffercombinator.service';
import { Encrypt0r } from 'services/universalEncryptor/universalEncryptor.service';
import { API0, API0ENUM } from './dto/api0.dto';
import { stringify } from 'querystring';

@Injectable()
export class RegService {
  constructor(
    private ps: PrismaService,
    private bm: BufferMod,
    private enc: Encrypt0r,
  ) {}
  async create(createRegDto: CreateRegDto): Promise<API0> {
    const hash0: string | InternalServerErrorException =
      await this.enc.createSha256(
        this.bm.NormalCombination(
          createRegDto.name,
          createRegDto.surname,
          createRegDto.email,
        ),
      );
    if (hash0 instanceof InternalServerErrorException) {
      return { message: API0ENUM.err, error: hash0.message, data: null };
    }
    const res0 = await this.ps.user.findMany({ where: { identifier: hash0 } });
    if (res0.length === 0) {
      const passwd0 = await this.enc.encryptWithsalt(createRegDto.password, 10);
      const t0 = await this.ps.user.create({
        data: {
          name: createRegDto.name,
          identifier: hash0,
          surname: createRegDto.surname,
          email: createRegDto.email,
          dob: createRegDto.dob,
          password: passwd0,
        },
      });
      console.log(t0);
      return { message: API0ENUM.all_ok, error: null, data: t0.identifier };
    }
    return { message: API0ENUM.err, error: 'User already exists!', data: null };
  }

  async findAll() {
    return this.ps.user.findMany();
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
