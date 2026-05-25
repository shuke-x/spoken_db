import { createCipheriv, createDecipheriv, createHash } from 'crypto';

const AUTH_TAG_LENGTH = 16;

function base64UrlEncode(value: Buffer): string {
  return value
    .toString('base64')
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/g, '');
}

function base64UrlDecode(value: string): Buffer {
  const base64 = value.replace(/-/g, '+').replace(/_/g, '/');
  return Buffer.from(base64.padEnd(Math.ceil(base64.length / 4) * 4, '='), 'base64');
}

function createKey(secret: string, nonce: string): Buffer {
  return createHash('sha256').update(`${secret}:${nonce}`).digest();
}

function createIv(secret: string, nonce: string): Buffer {
  return createHash('sha256').update(`${nonce}:${secret}`).digest().subarray(0, 12);
}

export function encryptPassword(
  password: string,
  nonce: string,
  secret: string,
): string {
  const cipher = createCipheriv('aes-256-gcm', createKey(secret, nonce), createIv(secret, nonce));
  const encrypted = Buffer.concat([
    cipher.update(password, 'utf8'),
    cipher.final(),
  ]);
  const authTag = cipher.getAuthTag();

  return base64UrlEncode(Buffer.concat([encrypted, authTag]));
}

export function decryptPassword(
  encryptedPassword: string,
  nonce: string,
  secret: string,
): string {
  if (encryptedPassword.startsWith('plain:')) {
    return base64UrlDecode(encryptedPassword.slice('plain:'.length)).toString('utf8');
  }

  const payload = base64UrlDecode(encryptedPassword);
  if (payload.length <= AUTH_TAG_LENGTH) {
    throw new Error('Invalid encrypted password payload');
  }

  const encrypted = payload.subarray(0, -AUTH_TAG_LENGTH);
  const authTag = payload.subarray(-AUTH_TAG_LENGTH);
  const decipher = createDecipheriv('aes-256-gcm', createKey(secret, nonce), createIv(secret, nonce));
  decipher.setAuthTag(authTag);

  return Buffer.concat([
    decipher.update(encrypted),
    decipher.final(),
  ]).toString('utf8');
}
