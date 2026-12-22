import { useRef } from 'react';
import type { Mecha } from '../types/mecha';
import { validateMechasArray } from '../utils/validate';
import { BASE_URL } from '../types/constants';
import { random } from '../utils/hmac';

type UseMechaAddPairProps = {
  mechas: Mecha[];
  setMechas: React.Dispatch<React.SetStateAction<Mecha[]>>;
  setIsLoading: React.Dispatch<React.SetStateAction<boolean>>;
  setError: React.Dispatch<React.SetStateAction<string>>;
};

export function useMechaAddPair({
  mechas,
  setMechas,
  setIsLoading,
  setError,
}: UseMechaAddPairProps) {

  const controllerRef = useRef<AbortController | null>(null);

  const addMechaPair = async () => {
    controllerRef.current?.abort();
    controllerRef.current = new AbortController();

    setIsLoading(true);

    let idPair: [number, number];
    do {
      idPair = [random(1, 100), random(1, 100)];
    } while (
      idPair[0] === idPair[1] ||
      idPair.some((id) =>
        mechas.map((mecha) => mecha.id).includes(id.toString()),
      )
    );

    try {
      const responses = await Promise.all(
        idPair.map((id) =>
          fetch(`${BASE_URL}/${id}`, {
            signal: controllerRef.current?.signal,
          }),
        ),
      );

      for (const response of responses) {
        if (!response.ok) {
          throw new Error(`${response.status} HTTP status code`);
        }
      }

      const mechaPair = await Promise.all(
        responses.map((response) => response.json()),
      );
      if (!validateMechasArray(mechaPair)) {
        throw new Error('Data error');
      }

      setError('');
      setMechas([...mechas, ...mechaPair]);
    } catch (error) {
      if (error instanceof Error && error.name === 'AbortError') {
        return;
      }
      setError(error instanceof Error ? error.message : 'Unknown error');
    } finally {
      // await new Promise((resolve) => setTimeout(resolve, 2000));
      if (!controllerRef.current.signal.aborted) {
        setIsLoading(false);
      }
    }
  };

  return { addMechaPair };
}
