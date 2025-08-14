import { PartialType } from '@nestjs/mapped-types';
import { CreateDelDto } from './create-del.dto';

export class UpdateDelDto extends PartialType(CreateDelDto) {}
