import { Injectable, InternalServerErrorException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import * as crypto from 'crypto';
import * as forge from 'node-forge';
import * as fs from 'fs';
@Injectable()
export class Encrypt0r {
  // some notes implementation
  async encryptWithsalt(data: any, saltRounds: number): Promise<string> {
    const salt = await bcrypt.genSalt(saltRounds);
    return await bcrypt.hash(data, salt);
  }
  async compareForSalt(data: any, encryptedData: string): Promise<boolean> {
    return await bcrypt.compare(data, encryptedData);
  }

  signWithPrivate(data: string, privateKey: string, output: 'hex' | 'base64') {
    const sign0 = crypto.createSign('RSA-SHA256');
    sign0.update(data);
    const sign1 = sign0.sign(privateKey, 'hex');
    return sign1;
  }

  verifyWithPublic(data: string, publicKey: string) {
    return crypto.verify(
      'RSA-SHA256',
      Buffer.from('uwu'),
      Buffer.from(publicKey),
      Buffer.from(data, 'hex'),
    );
  }

  randonStr(size: number): string {
    const bytes0: number = Math.ceil(size / 2);
    const hex0: string = crypto.randomBytes(bytes0).toString('hex');
    return hex0;
  }

  async RsaKeysLoad(publicKey: string, privateKey: string) {
    const publicKey0 = forge.pki.publicKeyFromPem(publicKey); // Load publik key.
    const privateKey0 = forge.pki.privateKeyFromPem(privateKey); // Load private key.
    return { publickey: publicKey0, privatekey: privateKey0 };
  }

  async RsaEncrypt(
    data: string,
    publicKey: forge.pki.PublicKey,
  ): Promise<string> {
    const encrypted = publicKey.encrypt(data, 'RSA-OAEP');
    return forge.util.encode64(encrypted);
  }

  async RsaDecrypt(
    data: string,
    privateKey: forge.pki.PrivateKey,
  ): Promise<string> {
    const encryptedBytes = forge.util.decode64(data);
    const decrypted = privateKey.decrypt(encryptedBytes, 'RSA-OAEP');
    return decrypted;
  }

  async generateKeyAndIv(
    key0: number,
    iv0: number,
  ): Promise<object | InternalServerErrorException> {
    const key = crypto.randomBytes(key0);
    const iv = crypto.randomBytes(iv0);
    return { key: key, iv: iv };
  }

  async generateKey(key0: number): Promise<Buffer> {
    const key = crypto.randomBytes(key0);
    return key;
  }

  async generateIv(iv0: number): Promise<Buffer> {
    const iv = crypto.randomBytes(iv0);
    return iv;
  }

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
  ): Promise<string | InternalServerErrorException> {
    try {
      const decipher = crypto.createDecipheriv('aes-256-gcm', key, iv);
      decipher.setAuthTag(authTag);
      let decrypted = decipher.update(data);
      decrypted = Buffer.concat([decrypted, decipher.final()]);
      return decrypted.toString('utf-8');
    } catch (error) {
      return new InternalServerErrorException(error);
    }
  }

  async encrypt(
    data: string,
    publicKeyPath: string,
  ): Promise<string | InternalServerErrorException> {
    try {
      const buffer0 = Buffer.from(data, 'utf-8');
      const key0: any = fs.readFileSync(publicKeyPath, 'utf-8');
      const encrypted0 = crypto.publicEncrypt(
        {
          key: key0,
          padding: crypto.constants.RSA_PKCS1_OAEP_PADDING, // Added padding for better security.
        },
        buffer0,
      );
      return encrypted0.toString('base64');
    } catch (error) {
      return new InternalServerErrorException(error);
    }
  }
  async decrypt(
    data: string,
    privateKeyPath: string,
  ): Promise<string | InternalServerErrorException> {
    try {
      const buffer0 = Buffer.from(data, 'base64');
      const decrypted0 = crypto.privateDecrypt(
        {
          key: fs.readFileSync(privateKeyPath),
          padding: crypto.constants.RSA_PKCS1_OAEP_PADDING,
        },
        buffer0,
      );
      return decrypted0.toString('utf-8');
    } catch (error) {
      return new InternalServerErrorException(error);
    }
  }

  async createSha256(
    data: string,
  ): Promise<string | InternalServerErrorException> {
    try {
      const hashedData = crypto.createHash('sha256').update(data).digest('hex');
      return hashedData;
    } catch (error) {
      return new InternalServerErrorException(error);
    }
  }
  // Default type for public key -> spki
  // Default type for private key -> pkcs1
  async GenerateKeyPairs() {
    const { publicKey, privateKey } = crypto.generateKeyPairSync('rsa', {
      modulusLength: 2048, // 2048 is common
      publicKeyEncoding: {
        type: 'spki', // Public Key format
        format: 'pem', // PEM encoding
      },
      privateKeyEncoding: {
        type: 'pkcs1', // Private Key format
        format: 'pem', // PEM encoding
      },
    });
    return { publicKey, privateKey };
  }
}
