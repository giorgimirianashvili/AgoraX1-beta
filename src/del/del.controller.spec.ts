import { Test, TestingModule } from '@nestjs/testing';
import { DelController } from './del.controller';
import { DelService } from './del.service';

describe('DelController', () => {
  let controller: DelController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [DelController],
      providers: [DelService],
    }).compile();

    controller = module.get<DelController>(DelController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
