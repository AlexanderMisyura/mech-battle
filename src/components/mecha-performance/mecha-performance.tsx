import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from '@ui-sdk/react/dialog';
import { Button } from '@ui-sdk/react/button';
import type { Mecha } from '../../types/mecha';
import { PerformanceRow } from './performance-row';
import { playSfx } from '@/components/evangelion/sfx';
import { useMechaAddPair } from '../../hooks/use-mecha-add-pair';
import { MECHA_MAX_UNITS, MECHA_MIN_UNITS } from '../../constants';
import { useState } from 'react';
import { calculateEffectiveness } from '../../utils/calculate-effectiveness';
import { DragDropProvider } from '@dnd-kit/react';
import { isSortable } from '@dnd-kit/react/sortable';

type PerformanceProps = {
  mechas: Mecha[];
  setMechas: React.Dispatch<React.SetStateAction<Mecha[]>>;
  setIsLoading: React.Dispatch<React.SetStateAction<boolean>>;
  setError: React.Dispatch<React.SetStateAction<string>>;
  isLoading: boolean;
  error: string;
};

export function MechaPerformance({
  mechas,
  setMechas,
  setIsLoading,
  setError,
  isLoading,
}: PerformanceProps) {
  const { addMechaPair } = useMechaAddPair({
    mechas,
    setMechas,
    setIsLoading,
    setError,
  });
  const [selected, setSelected] = useState<string[]>([]);
  const [hovered, setHovered] = useState<number | null>(null);
  const { effectiveIndices, vulnerableIndices } = calculateEffectiveness(
    mechas.length,
    hovered ?? 0,
  );

  return (
    <Dialog dismissible={mechas.every((m) => m.name !== '')}>
      <DialogTrigger
        data-variant="nominal"
        disabled={isLoading}
        className="eu-btn pointer-events-auto eu"
        onClick={() => playSfx('click')}
      >
        {/* REALLOCATE  */}MOVES
      </DialogTrigger>
      <DialogBackdrop className="eu-dialog-backdrop" />
      <DialogContent className="eu-dialog pointer-events-auto p-4">
        <DialogTitle className="eu-sm-title-jp mb-2 text-2xl">
          MOVES PERFORMANCE
        </DialogTitle>
        <div className="eu-table-wrap max-h-[70dvh] overflow-y-auto">
          <table className="eu-table text-left">
            <thead>
              <tr>
                <th>INDEX</th>
                <th>{/* MECH  */}NAME</th>
                <th>{/* MECH  */}ID</th>
                <th>SELECT</th>
              </tr>
            </thead>
            <tbody>
              <DragDropProvider
                onDragEnd={(event) => {
                  if (event.canceled) return;

                  const { source } = event.operation;

                  if (isSortable(source)) {
                    const { initialIndex, index } = source;

                    if (initialIndex !== index) {
                      setMechas((mechas) => {
                        const newItems = [...mechas];
                        const [removed] = newItems.splice(initialIndex, 1);
                        newItems.splice(index, 0, removed);
                        return newItems;
                      });
                    }
                  }
                }}
              >
                {mechas.map((mecha, index) => {
                  const isInEffective = effectiveIndices.includes(index);
                  const isInVulnerable = vulnerableIndices.includes(index);
                  return (
                    <PerformanceRow
                      className={
                        isInEffective
                          ? 'bg-green-950'
                          : isInVulnerable
                            ? 'bg-red-950'
                            : ''
                      }
                      key={mecha.id}
                      mecha={mecha}
                      index={index}
                      setMechas={setMechas}
                      selected={selected}
                      setSelected={setSelected}
                      onMouseEnter={() => setHovered(index)}
                    />
                  );
                })}
              </DragDropProvider>
            </tbody>
          </table>
        </div>
        <div className="flex justify-center gap-2 pt-2">
          <DialogClose
            title={
              mechas.some((m) => m.name === '')
                // ? 'Connected mechs are required to have a name'
                ? 'Moves are required to have a name'
                : ''
            }
            disabled={mechas.some((m) => m.name === '')}
            className="eu-btn pointer-events-auto"
            onClick={() => playSfx('click')}
          >
            CLOSE
          </DialogClose>
          <Button
            title={
              mechas.length >= MECHA_MAX_UNITS
                // ? 'Neural connections maximum reached'
                ? 'Moves maximum reached'
                : ''
            }
            disabled={isLoading || mechas.length >= MECHA_MAX_UNITS}
            className="eu-btn pointer-events-auto"
            data-variant="emergency"
            onClick={() => {
              playSfx('click');
              addMechaPair();
            }}
          >
            {/* LINK PAIR */}
            ADD 2 MOVES
          </Button>
          <Button
            title={
              mechas.length - selected.length < MECHA_MIN_UNITS
                // ? '3 is the minimum number of linked mechs'
                ? '3 is the minimum number of moves'
                : selected.length % 2 !== 0
                  // ? 'The number of mechs to be unlinked must be a multiple of two'
                  ? 'The number of moves to be removed must be a multiple of two'
                  : ''
            }
            disabled={
              isLoading ||
              selected.length === 0 ||
              mechas.length - selected.length < MECHA_MIN_UNITS ||
              selected.length % 2 !== 0
            }
            className="eu-btn pointer-events-auto"
            data-variant="emergency"
            onClick={() => {
              playSfx('click');
              setMechas((mechas) =>
                mechas.filter((m) => !selected.includes(m.id)),
              );
              setSelected([]);
            }}
          >
            {/* UNLINK SELECTED */}
            REMOVE SELECTED
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
