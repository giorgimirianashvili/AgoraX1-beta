import { Test, TestingModule } from '@nestjs/testing';
import { JwtverifierController } from './jwtverifier.controller';
import { JwtverifierService } from './jwtverifier.service';

describe('JwtverifierController', () => {
  let controller: JwtverifierController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [JwtverifierController],
      providers: [JwtverifierService],
    }).compile();

    controller = module.get<JwtverifierController>(JwtverifierController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
