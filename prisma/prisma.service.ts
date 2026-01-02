import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit {
  constructor() {
    const adapter = new PrismaPg({
      connectionString:
        'postgres://giorgi:12345678@localhost:5431/AgoraX' as string,
    });
    super({ adapter });
  }
  async onModuleInit() {
    await this.$connect();
  }
}
