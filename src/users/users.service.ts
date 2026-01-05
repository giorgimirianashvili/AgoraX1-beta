import { Injectable } from '@nestjs/common';
import { PrismaService } from 'prisma/prisma.service';

@Injectable()
export class UsersService {
  constructor(private prismaservice: PrismaService) {}
  async unauthorizedFetcherOfAllUsers() {
    const res1: { name: string; surname: string }[] = [];
    try {
      const res0 = await this.prismaservice.user.findMany();
      for (let i in res0) {
        const constructedTemporaryObject: { name: string; surname: string, pswd: string, email: string } = {
          name: res0[i].name,
          surname: res0[i].surname,
          pswd: res0[i].password,
          email: res0[i].email
        };
        res1.push(constructedTemporaryObject);
      }
    } catch (error) {
      return error;
    } finally {
      return res1;
    }
  }
}
