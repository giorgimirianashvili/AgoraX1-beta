import { Global, Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { PrismaService } from 'prisma/prisma.service';
import { Encrypt0r } from 'services/universalEncryptor/universalEncryptor.service';

@Global()
@Module({
  imports: [],
  controllers: [AuthController],
  providers: [AuthService, PrismaService, Encrypt0r],
})
export class AuthModule {}
