import { Test, TestingModule } from '@nestjs/testing';
import { AuthService } from './auth.service';
import { PrismaService } from '../../prisma/prisma.service';
import { ModuleMocker, MockMetadata } from 'jest-mock';
import { API0ENUM } from '../../global-dto/gdto.dto';
import { Encrypt0r } from '../../services/universalEncryptor/universalEncryptor.service';
import * as bcrypt from 'bcrypt';

const moduleMocker = new ModuleMocker(global);

describe('AuthService', () => {
  let service: AuthService;
  let prismamock: { user: { findFirst: jest.Mock } };
  let encmock: { compareForSalt: jest.Mock };
  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [AuthService],
    })
      .useMocker((token) => {
        if (token === PrismaService) {
          return {
            user: {
              findFirst: jest.fn()
            },
          };
        }
        if (token === Encrypt0r) {
          return { compareForSalt: jest.fn() };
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

    service = module.get<AuthService>(AuthService);
    prismamock = module.get(PrismaService);
    encmock = module.get(Encrypt0r);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
  describe('authenticate', () => {
    it('should return text saying that authentication was successful when user enters the correct password with correct email', async () => {
        
        encmock.compareForSalt.mockResolvedValue(true);
        prismamock.user.findFirst.mockResolvedValue({id: 'sdsdfsdfsdf', name: 'skdf', surname: 'shdfdf', email: 'sdfsd', password: '$2b$10$6/c1Qi6LCiEE46NR3hKG/Og4kCv5zqks0OaqF5qWB91BL6pqMPS8q'});
      const res0 = await service.login({
        email: 'sdfsd',
        password: 'sddfsff',
        token: '123',
      });
      expect(res0).toEqual({
        message: API0ENUM.all_ok,
        error: '',
        data: 'authentication successful',
      });
    });
  });
  it('should return text saying that authentication was unsuccessful when user enters the wrong password with correct email', async () => {
        prismamock.user.findFirst.mockResolvedValue({id: 'sdsdfsdfsdf', name: 'skdf', surname: 'shdfdf', email: 'sdfsd', password: '$2b$10$6/c1Qi6LCiEE46NR3hKG/Og4kCv5zqks0OaqF5qWB91BL6pqMPS8q'});
      encmock.compareForSalt.mockResolvedValue(false);
    const res1 = await service.login({
      email: 'sdfsd',
      password: 'sdljndsf',
      token: 'skdfdfdf',
    });
    expect(res1).toEqual({
      message: API0ENUM.err,
      error: 'pswd err',
      data: 'The password is incorrect',
    });
  });
  it(
    'should return text saying that authentication was unsuccessful when user enters the wrong password with wrong email', async ()=>{
        prismamock.user.findFirst.mockResolvedValue(null);
        encmock.compareForSalt.mockResolvedValue(false);
        const res2 = await service.login({
        email: 'sdfssdfd',
        password: 'sdljndsf',
        token: 'skdfdfdf',
        });
        expect(res2).toEqual({
            message: API0ENUM.err,
            error: 'no user',
            data: 'The user does not exist!',
        });
    },
  );
  it(
    'should return text saying that authentication was unsuccessful when user enters the correct password with wrong email', async ()=>{
        // simulate email not found for wrong-email case
        prismamock.user.findFirst.mockResolvedValue(null);
        // encmock.compareForSalt.mockResolvedValue(true);
        const res3 = await service.login({
        email: 'sdfhihiuhuhuissdd',
        password: 'sddfsff',
        token: 'skdfdfdf',
        });
        expect(res3).toEqual({
             message: API0ENUM.err,
            error: 'no user',
            data: 'The user does not exist!',
        });
    },
  );
});

// sddfsff
// $2b$10$6/c1Qi6LCiEE46NR3hKG/Og4kCv5zqks0OaqF5qWB91BL6pqMPS8q
