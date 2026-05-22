export enum API0ENUM {
  all_ok = 'ALL OK',
  err = 'ERROR',
}

export class API0 {
  message: API0ENUM | undefined;
  error: string | null | undefined;
  data: string | null | undefined;
}
