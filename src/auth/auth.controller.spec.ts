import { ModuleMocker, MockMetadata } from 'jest-mock';
import { AuthController } from './auth.controller';
import { Test } from '@nestjs/testing';
import { AuthService } from './auth.service';
import { API0, API0ENUM } from '../../global-dto/gdto.dto';
import { Module } from '@nestjs/common';

const moduleMocker = new ModuleMocker(global);

describe('CatsController', () => {
  let controller: AuthController;

  beforeEach(async () => {
    /**
     * A reference to the compiled NestJS testing module containing the AuthController.
     * This module is configured with mocked dependencies using a custom mocker function
     * that provides mock implementations for the AuthService and other injectable tokens.
     * The moduleRef can be used to retrieve controller and service instances for testing purposes.
     */
    const moduleRef = await Test.createTestingModule({
      controllers: [AuthController],
    })
      .useMocker((token) => {
        const res0: API0 = {
          message: API0ENUM.all_ok,
          error: '',
          data: 'authentication successful',
        };
        if (token === AuthService) {
          return { findAll: jest.fn().mockResolvedValue(res0) };
        }
        if (typeof token === 'function') {
          const mockMetadata = moduleMocker.getMetadata(token) as MockMetadata<
            any,
            any
          >;
          const Mock = moduleMocker.generateFromMetadata(
            mockMetadata,
          ) as ObjectConstructor;
          return new Mock();
        }
      })
      .compile();

    controller = moduleRef.get(AuthController);
  });

  // Keep this as an example for
  const mockResponse = () => {
    const res: any = {};
    res.status = jest.fn().mockReturnValue(res);
    res.json = jest.fn().mockReturnValue(res);
    return res;
  };

  describe('authenticate', () => {
    it('returns 404 when access-token header is missing', async () => {
      const req: any = { headers: {} };
      const res = mockResponse();
      await controller.authenticate(req, res);
      expect(res.status).toHaveBeenCalledWith(404);
      expect(res.json).toHaveBeenCalledWith({ data: 'Unable to access stuff' });
    });

    it('returns 200 when access-token header is present', async () => {
      const req: any = { headers: { 'access-token': 'abc' } };
      const res = mockResponse();
      await controller.authenticate(req, res);
      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith({ success: true });
    });
  });
});
