export class KeysDTO {
  id: string;
  hash: string;
  key: Buffer;
  iv: Buffer;
  authTag0: Buffer;
  authTag1: Buffer | null;
  autTag2: Buffer | null;
  authTag3: Buffer | null;
  authTag4: Buffer | null;
  authTag5: Buffer | null;
  authTag6: Buffer | null;
  authTag7: Buffer | null;
  authTag8: Buffer | null;
  authTag9: Buffer | null;
  authTag10: Buffer | null;
}
