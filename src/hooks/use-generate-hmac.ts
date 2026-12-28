import { useEffect, useState } from 'react';
import { exportKey, generateKey, signString } from '../utils/hmac';

export function useGenerateHMAC(string: string) {
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [rawKey, setRawKey] = useState<Uint8Array | null>(null);
  const [buffer, setBuffer] = useState<Uint8Array | null>(null);
  const [signature, setSignature] = useState<ArrayBuffer | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function generate() {
      setIsGenerating(true);

      if (!string) {
        if (!cancelled) setIsGenerating(false);
        return;
      }

      try {
        const key = await generateKey();
        const { signature, buffer } = await signString(key, string);
        const rawKey = await exportKey(key);

        if (!cancelled) {
          setRawKey(rawKey);
          setSignature(signature);
          setBuffer(buffer);
        }
      } catch (error) {
        throw new Error(
          `Generation failed:, ${error instanceof Error ? error.message : error}`,
        );
      } finally {
        if (!cancelled) {
          setIsGenerating(false);
        }
      }
    }

    generate();

    return () => {
      cancelled = true;
    };
  }, [string]);

  return {
    isGenerating,
    setIsGenerating,
    rawKey,
    setRawKey,
    buffer,
    setBuffer,
    signature,
    setSignature,
  };
}
