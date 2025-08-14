import { Injectable } from '@nestjs/common';
@Injectable()
export class BufferMod {
  NormalCombination(...buffers: string[]): string {
    const bufferized = buffers.map((str) => Buffer.from(str));
    const res0 = Buffer.concat(bufferized);
    return res0.toString('base64');
  }
}
