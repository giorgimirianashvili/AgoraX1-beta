import { Module } from '@nestjs/common';
import { RepostService } from './repost.service';
import { RepostController } from './repost.controller';
import { PrismaService } from 'prisma/prisma.service';

@Module({
  controllers: [RepostController],
  providers: [RepostService, PrismaService],
})
export class RepostModule {}
