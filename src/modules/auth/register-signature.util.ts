import { createHash, timingSafeEqual } from 'crypto';

export interface AuthSignaturePayload {
  email: string;
  password: string;
  nickname?: string;
  nonce: string;
}

export function createAuthSignature(
  payload: AuthSignaturePayload,
  secret: string,
): string {
  const raw = [
    payload.email,
    payload.password,
    payload.nickname ?? '',
    payload.nonce,
    secret,
  ].join(':');

  return createHash('md5').update(raw).digest('hex');
}

export function isSameSignature(input: string, expected: string): boolean {
  const inputBuffer = Buffer.from(input.toLowerCase(), 'hex');
  const expectedBuffer = Buffer.from(expected, 'hex');
  return (
    inputBuffer.length === expectedBuffer.length &&
    timingSafeEqual(inputBuffer, expectedBuffer)
  );
}
