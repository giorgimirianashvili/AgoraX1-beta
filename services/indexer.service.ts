import { Injectable } from '@nestjs/common';
import { AxiosRequestConfig, AxiosResponse } from 'axios';
import axios from 'axios';
@Injectable()
export class Indexer {
  async index(data: any): Promise<Response | Error> {
    try {
      const config: AxiosRequestConfig = {
        method: 'POST',
        url: 'http://192.168.0.102:8080/sync',
        data: data,
      };
      const res0 = await axios(config);
      return res0.data;
    } catch (error) {
      return error;
    }
  }
}
