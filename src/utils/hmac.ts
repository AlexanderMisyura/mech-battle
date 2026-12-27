import type { Mecha } from '../types/mecha';

export function random(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function getRandomMechaId(mechas: Mecha[]): string {
  const index = random(0, mechas.length - 1);
  return mechas[index].id;
}

export async function signString(key: CryptoKey, value: string) {
  let encoded = getStringEncoding(value);
  const signature = await crypto.subtle.sign('HMAC', key, encoded);

  const buffer = new Uint8Array(signature, 0, signature.byteLength);
  return { signature, buffer };
}

export async function verifyString(
  key: CryptoKey,
  string: string,
  signature: ArrayBuffer,
) {
  let encoded = getStringEncoding(string);
  return await window.crypto.subtle.verify(
    'HMAC',
    key,
    signature,
    encoded,
  );
}

export async function generateKey() {
  return crypto.subtle.generateKey(
    {
      name: 'HMAC',
      hash: { name: 'SHA-512' },
    },
    true,
    ['sign', 'verify'],
  );
}

function getStringEncoding(string: string) {
  const encoder = new TextEncoder();
  return encoder.encode(string);
}
