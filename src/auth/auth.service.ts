import { Injectable } from '@nestjs/common';
import { CreateAuthDto } from './dto/create-auth.dto';
import { UpdateAuthDto } from './dto/update-auth.dto';
import { Encrypt0r } from '../../services/universalEncryptor/universalEncryptor.service';
import { PrismaService } from '../../prisma/prisma.service';
import { API0, API0ENUM } from '../../global-dto/gdto.dto';

@Injectable()
export class AuthService {
  constructor(
    private prismaservice: PrismaService,
    private universalencryptor: Encrypt0r,
  ) {}

  async login(createAuthDto: CreateAuthDto): Promise<API0> {
    const searchforusers = await this.prismaservice.user.findFirst({
      where: { email: createAuthDto.email },
    });
    console.log(searchforusers);
    if (!searchforusers) {
      return {
        message: API0ENUM.err,
        error: searchforusers,
        data: 'The user does not exist!',
      };
    }
    const res0 = await this.universalencryptor.compareForSalt(
      createAuthDto.password,
      searchforusers.password,
    );
    if (!res0) {
      return {
        message: API0ENUM.err,
        error: 'pswd err',
        data: 'The password is incorrect',
      };
    }
    return {
      message: API0ENUM.all_ok,
      error: '',
      data: 'authentication successful',
    };
  }
}
