import { Module } from '@nestjs/common';
import { RegService } from './reg.service';
import { RegController } from './reg.controller';
import { PassportModule } from '@nestjs/passport';

@Module({
  imports: [
    PassportModule.register({defaultStrategy: 'jwt'})
  ],
  controllers: [RegController],
  providers: [RegService],
})
export class RegModule {};