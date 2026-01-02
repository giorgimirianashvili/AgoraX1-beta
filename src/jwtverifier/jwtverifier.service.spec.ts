import { Test, TestingModule } from '@nestjs/testing';
import { JwtverifierService } from './jwtverifier.service';

describe('JwtverifierService', () => {
  let service: JwtverifierService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [JwtverifierService],
    }).compile();

    service = module.get<JwtverifierService>(JwtverifierService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
