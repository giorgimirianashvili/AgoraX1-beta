import { Global, Module } from '@nestjs/common';
import { JwtverifierService } from './jwtverifier.service';
import { JwtverifierController } from './jwtverifier.controller';

@Global()
@Module({
  controllers: [JwtverifierController],
  providers: [JwtverifierService],
})
export class JwtverifierModule {}
