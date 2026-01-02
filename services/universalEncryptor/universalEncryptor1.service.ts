import { InternalServerErrorException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import * as crypto from 'crypto';
import * as fs from 'fs';

// Overcomplicated (use this later)

export class NeoEncrypt0r {
  // ----- PASSWORD HASHING -----
  async hashPassword(password: string, saltRounds = 12): Promise<string> {
    try {
      const salt = await bcrypt.genSalt(saltRounds);
      return await bcrypt.hash(password, salt);
    } catch {
      throw new InternalServerErrorException('Password hashing failed');
    }
  }

  async comparePassword(password: string, hash: string): Promise<boolean> {
    try {
      return await bcrypt.compare(password, hash);
    } catch {
      throw new InternalServerErrorException('Password comparison failed');
    }
  }

  // ----- SHA-256 HASH -----
  async sha256(data: string): Promise<string> {
    try {
      return crypto.createHash('sha256').update(data).digest('hex');
    } catch {
      throw new InternalServerErrorException('SHA-256 hashing failed');
    }
  }

  // ----- AES-GCM SYMMETRIC ENCRYPTION -----
  generateAesKey(length = 32): Buffer {
    return crypto.randomBytes(length);
  }

  generateIv(length = 12): Buffer {
    return crypto.randomBytes(length); // 96-bit recommended for GCM
  }

  encryptAesGcm(
    data: string,
    key: Buffer,
    iv: Buffer,
  ): { ciphertext: string; authTag: string } {
    try {
      const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);
      const encrypted = Buffer.concat([
        cipher.update(data, 'utf-8'),
        cipher.final(),
      ]);
      const authTag = cipher.getAuthTag();
      return {
        ciphertext: encrypted.toString('base64'),
        authTag: authTag.toString('base64'),
      };
    } catch {
      throw new InternalServerErrorException('AES-GCM encryption failed');
    }
  }

  decryptAesGcm(
    ciphertext: string,
    authTag: string,
    key: Buffer,
    iv: Buffer,
  ): string {
    try {
      const decipher = crypto.createDecipheriv('aes-256-gcm', key, iv);
      decipher.setAuthTag(Buffer.from(authTag, 'base64'));
      const decrypted = Buffer.concat([
        decipher.update(Buffer.from(ciphertext, 'base64')),
        decipher.final(),
      ]);
      return decrypted.toString('utf-8');
    } catch {
      throw new InternalServerErrorException('AES-GCM decryption failed');
    }
  }

  // ----- RSA KEY MANAGEMENT -----
  loadPublicKey(path: string): crypto.KeyObject {
    try {
      const keyPem = fs.readFileSync(path, 'utf-8');
      return crypto.createPublicKey(keyPem);
    } catch {
      throw new InternalServerErrorException('Failed to load RSA public key');
    }
  }

  loadPrivateKey(path: string): crypto.KeyObject {
    try {
      const keyPem = fs.readFileSync(path, 'utf-8');
      return crypto.createPrivateKey(keyPem);
    } catch {
      throw new InternalServerErrorException('Failed to load RSA private key');
    }
  }

  generateRsaKeyPair(): { publicKey: string; privateKey: string } {
    try {
      const { publicKey, privateKey } = crypto.generateKeyPairSync('rsa', {
        modulusLength: 2048,
        publicKeyEncoding: { type: 'spki', format: 'pem' },
        privateKeyEncoding: { type: 'pkcs8', format: 'pem' },
      });
      return { publicKey, privateKey };
    } catch {
      throw new InternalServerErrorException('RSA key generation failed');
    }
  }

  // ----- HYBRID RSA + AES ENCRYPTION -----
  encryptHybrid(
    data: string,
    publicKeyPath: string,
  ): { encryptedKey: string; ciphertext: string; iv: string } {
    try {
      // Generate random AES key + IV
      const aesKey = this.generateAesKey();
      const iv = this.generateIv();

      // Encrypt data with AES-GCM
      const { ciphertext, authTag } = this.encryptAesGcm(data, aesKey, iv);

      // Encrypt AES key with RSA
      const publicKey = this.loadPublicKey(publicKeyPath);
      const encryptedKey = crypto.publicEncrypt(
        {
          key: publicKey,
          padding: crypto.constants.RSA_PKCS1_OAEP_PADDING,
        },
        aesKey,
      );

      return {
        encryptedKey: encryptedKey.toString('base64'),
        ciphertext,
        iv: iv.toString('base64'),
      };
    } catch {
      throw new InternalServerErrorException('Hybrid encryption failed');
    }
  }

  decryptHybrid(
    encryptedKey: string,
    ciphertext: string,
    iv: string,
    privateKeyPath: string,
  ): string {
    try {
      const privateKey = this.loadPrivateKey(privateKeyPath);

      // Decrypt AES key
      const aesKey = crypto.privateDecrypt(
        {
          key: privateKey,
          padding: crypto.constants.RSA_PKCS1_OAEP_PADDING,
        },
        Buffer.from(encryptedKey, 'base64'),
      );

      // Decrypt data
      return this.decryptAesGcm(
        ciphertext,
        '',
        aesKey,
        Buffer.from(iv, 'base64'),
      );
    } catch {
      throw new InternalServerErrorException('Hybrid decryption failed');
    }
  }
}
