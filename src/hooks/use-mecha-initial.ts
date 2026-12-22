import { useRef, useState, useEffect } from 'react';
import type { Mecha } from '../types/mecha';
import { validateMechasArray } from '../utils/validate';
import { BASE_URL, INIT_MECHA_QUERY } from '../types/constants';

export function useMechaInitial() {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const [mechas, setMechas] = useState<Mecha[]>([]);

  const controllerRef = useRef<AbortController | null>(null);

  useEffect(() => {
    let aborted = false;
    const fetchMechas = async () => {
      controllerRef.current?.abort();
      controllerRef.current = new AbortController();

      setIsLoading(true);

      try {
        const response = await fetch(`${BASE_URL}${INIT_MECHA_QUERY}`, {
          signal: controllerRef.current.signal,
        });

        if (!response.ok) {
          throw new Error(`${response.status} HTTP status code`);
        }

        const mechas = await response.json();
        if (!validateMechasArray(mechas)) {
          throw new Error('Data error');
        }

        if (!aborted) {
          setError('');
          setMechas(mechas);
        }
      } catch (error) {
        if (error instanceof Error && error.name === 'AbortError') {
          return;
        }
        if (!aborted) {
          setError(error instanceof Error ? error.message : 'Unknown error');
        }
      } finally {
        // await new Promise((resolve) => setTimeout(resolve, 2000));
        if (!aborted) {
          setIsLoading(false);
        }
      }
    };

    fetchMechas();
    return () => {
      controllerRef.current?.abort();
      aborted = true;
    };
  }, []);

  return { isLoading, setIsLoading, error, setError, mechas, setMechas };
}
