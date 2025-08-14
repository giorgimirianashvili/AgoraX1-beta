import { PartialType } from '@nestjs/mapped-types';
import { CreateRegDto } from './create-reg.dto';

export class UpdateRegDto extends PartialType(CreateRegDto) {}
