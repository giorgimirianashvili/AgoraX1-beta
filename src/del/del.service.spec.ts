import { Test, TestingModule } from '@nestjs/testing';
import { DelService } from './del.service';

describe('DelService', () => {
  let service: DelService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [DelService],
    }).compile();

    service = module.get<DelService>(DelService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
