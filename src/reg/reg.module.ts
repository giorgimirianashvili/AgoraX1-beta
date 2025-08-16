import { Module } from '@nestjs/common';
import { RegService } from './reg.service';
import { RegController } from './reg.controller';
import { PassportModule } from '@nestjs/passport';
import { PrismaService } from 'prisma/prisma.service';
import { BufferMod } from 'services/buffercombinator.service';
import { Encrypt0r } from 'services/universalEncryptor/universalEncryptor.service';

@Module({
  imports: [PassportModule.register({ defaultStrategy: 'jwt' })],
  controllers: [RegController],
  providers: [RegService, PrismaService, BufferMod, Encrypt0r],
})
export class RegModule {}
