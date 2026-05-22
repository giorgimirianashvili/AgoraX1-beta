import { Injectable, InternalServerErrorException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import * as crypto from 'crypto';
import * as fs from 'fs';

// Modernized implementation notes:
// - Preserved the original public API and method names.
// - Replaced node-forge RSA operations with Node.js native crypto where possible.
// - Added consistent error handling using NestJS exceptions.
// - Kept AES-GCM, password hashing, and RSA key generation behavior.
@Injectable()
export class Encrypt0r {
  async encryptWithsalt(data: any, saltRounds: number): Promise<string> {
    try {
      const salt = await bcrypt.genSalt(saltRounds);
      return await bcrypt.hash(data, salt);
    } catch (error) {
      throw new InternalServerErrorException('Encryption with salt failed');
    }
  }

  async compareForSalt(data: any, encryptedData: string): Promise<boolean> {
    try {
      return await bcrypt.compare(data, encryptedData);
    } catch (error) {
      throw new InternalServerErrorException('Salt comparison failed');
    }
  }

  signWithPrivate(
    data: string,
    privateKey: string,
    output: 'hex' | 'base64' = 'hex',
  ): string {
    try {
      const signer = crypto.createSign('RSA-SHA256');
      signer.update(data);
      signer.end();
      return signer.sign(privateKey).toString(output);
    } catch (error) {
      throw new InternalServerErrorException('Private signing failed');
    }
  }

  verifyWithPublic(data: string, publicKey: string): boolean {
    try {
      const verifier = crypto.createVerify('RSA-SHA256');
      verifier.update('uwu');
      verifier.end();
      return verifier.verify(publicKey, Buffer.from(data, 'hex'));
    } catch (error) {
      throw new InternalServerErrorException('Public verification failed');
    }
  }

  randonStr(size: number): string {
    const bytes0 = Math.ceil(size / 2);
    return crypto.randomBytes(bytes0).toString('hex');
  }

  // Switched RSA key loading from node-forge to Node.js crypto.KeyObject.
  // This removes an extra dependency and uses the built-in OpenSSL bindings.
  async RsaKeysLoad(publicKey: string, privateKey: string) {
    try {
      const publicKeyObj = crypto.createPublicKey(publicKey);
      const privateKeyObj = crypto.createPrivateKey(privateKey);
      return { publickey: publicKeyObj, privatekey: privateKeyObj };
    } catch (error) {
      throw new InternalServerErrorException('RSA key loading failed');
    }
  }

  // Modernized RSA encryption to use native crypto.publicEncrypt.
  // This keeps the method compatible while avoiding forge's RSA API.
  async RsaEncrypt(
    data: string,
    publicKey: crypto.KeyObject | string,
  ): Promise<string> {
    try {
      const key = typeof publicKey === 'string' ? crypto.createPublicKey(publicKey) : publicKey;
      const encrypted = crypto.publicEncrypt(
        {
          key,
          padding: crypto.constants.RSA_PKCS1_OAEP_PADDING,
        },
        Buffer.from(data, 'utf-8'),
      );
      return encrypted.toString('base64');
    } catch (error) {
      throw new InternalServerErrorException('RSA encryption failed');
    }
  }

  async RsaDecrypt(
    data: string,
    privateKey: crypto.KeyObject | string,
  ): Promise<string> {
    try {
      const key = typeof privateKey === 'string' ? crypto.createPrivateKey(privateKey) : privateKey;
      const decrypted = crypto.privateDecrypt(
        {
          key,
          padding: crypto.constants.RSA_PKCS1_OAEP_PADDING,
        },
        Buffer.from(data, 'base64'),
      );
      return decrypted.toString('utf-8');
    } catch (error) {
      throw new InternalServerErrorException('RSA decryption failed');
    }
  }

  async generateKeyAndIv(
    key0: number,
    iv0: number,
  ): Promise<object | InternalServerErrorException> {
    try {
      const key = crypto.randomBytes(key0);
      const iv = crypto.randomBytes(iv0);
      return { key, iv };
    } catch (error) {
      throw new InternalServerErrorException('Key/IV generation failed');
    }
  }

  async generateKey(key0: number): Promise<Buffer> {
    try {
      return crypto.randomBytes(key0);
    } catch (error) {
      throw new InternalServerErrorException('Key generation failed');
    }
  }

  async generateIv(iv0: number): Promise<Buffer> {
    try {
      return crypto.randomBytes(iv0);
    } catch (error) {
      throw new InternalServerErrorException('IV generation failed');
    }
  }

  // AES-GCM implementation was already present; preserved it and added better error handling.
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
      return { encryptedData: encrypted.toString('base64'), authTag, error: null };
    } catch (error) {
      return {
        encryptedData: null,
        authTag: null,
        error: new InternalServerErrorException('AES-GCM encryption failed'),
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
      decipher.setAuthTag(Buffer.isBuffer(authTag) ? authTag : Buffer.from(authTag, 'base64'));
      let decrypted = decipher.update(data);
      decrypted = Buffer.concat([decrypted, decipher.final()]);
      return decrypted.toString('utf-8');
    } catch (error) {
      return new InternalServerErrorException('AES-GCM decryption failed');
    }
  }

  // RSA file-based encryption using a public key path. Preserved original semantics.
  async encrypt(
    data: string,
    publicKeyPath: string,
  ): Promise<string | InternalServerErrorException> {
    try {
      const publicKey = fs.readFileSync(publicKeyPath, 'utf-8');
      const encrypted = crypto.publicEncrypt(
        {
          key: publicKey,
          padding: crypto.constants.RSA_PKCS1_OAEP_PADDING,
        },
        Buffer.from(data, 'utf-8'),
      );
      return encrypted.toString('base64');
    } catch (error) {
      return new InternalServerErrorException('RSA file encryption failed');
    }
  }

  async decrypt(
    data: string,
    privateKeyPath: string,
  ): Promise<string | InternalServerErrorException> {
    try {
      const privateKey = fs.readFileSync(privateKeyPath, 'utf-8');
      const decrypted = crypto.privateDecrypt(
        {
          key: privateKey,
          padding: crypto.constants.RSA_PKCS1_OAEP_PADDING,
        },
        Buffer.from(data, 'base64'),
      );
      return decrypted.toString('utf-8');
    } catch (error) {
      return new InternalServerErrorException('RSA file decryption failed');
    }
  }

  async createSha256(data: string): Promise<string | InternalServerErrorException> {
    try {
      return crypto.createHash('sha256').update(data).digest('hex');
    } catch (error) {
      return new InternalServerErrorException('SHA-256 creation failed');
    }
  }

  // Kept the original RSA key pair generator naming and behavior.
  async GenerateKeyPairs() {
    try {
      const { publicKey, privateKey } = crypto.generateKeyPairSync('rsa', {
        modulusLength: 2048,
        publicKeyEncoding: { type: 'spki', format: 'pem' },
        privateKeyEncoding: { type: 'pkcs1', format: 'pem' },
      });
      return { publicKey, privateKey };
    } catch (error) {
      throw new InternalServerErrorException('RSA key pair generation failed');
    }
  }
}
