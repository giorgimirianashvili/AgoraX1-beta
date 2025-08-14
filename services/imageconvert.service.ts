import { Injectable } from '@nestjs/common';
import * as path from 'path';
import * as fs from 'fs';
const convert = require('heic-convert');
@Injectable()
export class ImageConvertionService {
  async converToJPG(file: string): Promise<string> {
    const filedata = fs.readFileSync(file);
    const extension0: string = path.extname(file);
    const extension1: string = extension0.split('.')[1];
    if (
      extension1 === 'heic' ||
      extension1 === 'heif' ||
      extension1 === 'HEIC' ||
      extension1 === 'HEIF'
    ) {
      const res0 = await convert({
        buffer: filedata,
        format: 'JPEG',
        quality: 1,
      });
      // const filename0 = file.split('.')[0] + '.JPEG'
      const _ = fs.writeFileSync(file, Buffer.from(res0));
    }
    return 'hi';
  }
}
