import { Module } from '@nestjs/common';
import { DelService } from './del.service';
import { DelController } from './del.controller';

@Module({
  controllers: [DelController],
  providers: [DelService],
})
export class DelModule {}
