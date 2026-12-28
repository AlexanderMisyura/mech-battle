import type { Mecha } from '../types/mecha';

export function random(min: number, max: number): number {
  const range = max - min + 1;
  const limit = Math.floor(0x100000000 / range) * range;
  const randomValue = new Uint32Array(1);

  do {
    crypto.getRandomValues(randomValue);
  } while (randomValue[0] >= limit);

  return min + (randomValue[0] % range);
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

export async function exportKey(key: CryptoKey) {
  const rawKey = await crypto.subtle.exportKey('raw', key);
  return new Uint8Array(rawKey);
}

export function bytesToHex(bytes: Uint8Array) {
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join(
    '',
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
