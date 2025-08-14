import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { INJECTABLE_WATERMARK } from '@nestjs/common/constants';
import * as crypto from 'crypto';
import * as fs from 'fs';
@Injectable()
export class CryptoService {
  // private priavte_key: string = fs.readFileSync(
  //   // process.env.PRIVATE_KEY_PATH,
  //   'utf-8',
  // );

  // async generateKeyAndIv(
  //   key0: number,
  //   iv0: number,
  // ): Promise<object | InternalServerErrorException> {
  //   const key = crypto.randomBytes(key0);
  //   const iv = crypto.randomBytes(iv0);
  //   return { key: key, iv: iv };
  // }

  async generateKey(
    key0: number,
  ): Promise<Buffer | InternalServerErrorException> {
    const key = crypto.randomBytes(key0);
    return key;
  }

  async generateIv(
    iv0: number,
  ): Promise<Buffer | InternalServerErrorException> {
    const iv = crypto.randomBytes(iv0);
    return iv;
  }

  // async generateKey(key0: number): Promise<any | InternalServerErrorException>{
  //   const key = crypto.randomBytes(key0);
  //   return key;
  // };

  async encryptgcm(
    data: any,
    key: Buffer,
    iv: Buffer,
  ): Promise<{
    encryptedData: string | null;
    authTag: Buffer | null;
    error: InternalServerErrorException | null;
  }> {
    try {
      const dataString = typeof data === 'string' ? data : String(data);
      const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);
      let encrypted = cipher.update(dataString, 'utf-8');
      encrypted = Buffer.concat([encrypted, cipher.final()]);
      const authTag = cipher.getAuthTag();
      const encrypted0 = encrypted.toString('base64');
      return { encryptedData: encrypted0, authTag: authTag, error: null };
    } catch (error) {
      return {
        encryptedData: null,
        authTag: null,
        error: new InternalServerErrorException('Encryption failed'),
      };
    }
  }

  async decryptgcm(
    data: Buffer,
    authTag: any,
    key: Buffer,
    iv: Buffer,
  ): Promise<{
    decryptedData: any;
    error: InternalServerErrorException | null;
  }> {
    try {
      const decipher = crypto.createDecipheriv('aes-256-gcm', key, iv);
      decipher.setAuthTag(authTag);
      let decrypted = decipher.update(data);
      decrypted = Buffer.concat([decrypted, decipher.final()]);
      return { decryptedData: decrypted.toString('utf-8'), error: null };
    } catch (error) {
      return { decryptedData: null, error: new InternalServerErrorException() };
    }
  }

  async encrypt(
    data: string,
    publicKeyPath: string,
  ): Promise<string | InternalServerErrorException> {
    try {
      const buffer0 = Buffer.from(data, 'utf-8');
      const key0: any = fs.readFileSync(publicKeyPath, 'utf-8');
      const encrypted0 = crypto.publicEncrypt(key0, buffer0);
      return encrypted0.toString('base64');
    } catch (error) {
      return new InternalServerErrorException(error);
    }
  }
  // async decrypt(data: string): Promise<string | InternalServerErrorException> {
  //   try {
  //     const buffer0 = Buffer.from(data, 'base64');
  //     const decrypted0 = crypto.privateDecrypt(this.priavte_key, buffer0);
  //     return decrypted0.toString('utf-8');
  //   } catch (error) {
  //     return new InternalServerErrorException(error);
  //   }
  // }
}
