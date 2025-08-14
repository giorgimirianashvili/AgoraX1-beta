import { Test, TestingModule } from '@nestjs/testing';
import { RegController } from './reg.controller';
import { RegService } from './reg.service';

describe('RegController', () => {
  let controller: RegController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [RegController],
      providers: [RegService],
    }).compile();

    controller = module.get<RegController>(RegController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
