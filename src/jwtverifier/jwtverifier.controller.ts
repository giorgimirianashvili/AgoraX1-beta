import { Controller } from '@nestjs/common';
import { JwtverifierService } from './jwtverifier.service';

@Controller('jwtverifier')
export class JwtverifierController {
  constructor(private readonly jwtverifierService: JwtverifierService) {}
}
