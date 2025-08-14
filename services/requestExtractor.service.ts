// WARNING: The program is incorrectly configured, might cause errors!
import { Injectable } from '@nestjs/common';
import { Request } from 'express';
@Injectable()
export class Extractor {
  private toExtract: string = 'body';
  extractDataFromTheBody(request: Request) {
    const extract0 = request.body;
    const toextract0 = this.toExtract;
    const extract1 = extract0.toextract0;
    return extract1;
  }
}
