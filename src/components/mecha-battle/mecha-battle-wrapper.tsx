import { useState } from 'react';
import type { Mecha } from '../../types/mecha';
import {
  Dialog,
  DialogBackdrop,
  DialogContent,
  DialogTrigger,
} from '@ui-sdk/react/dialog';
import { playSfx } from '@/components/evangelion/sfx';
import { Battle } from './battle';
import { cn } from 'cn';

type MechaBattleProps = {
  mechas: Mecha[];
  isWebGLSupported: boolean;
};

export function MechaBattleWrapper({
  mechas,
  isWebGLSupported,
}: MechaBattleProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger
        data-variant="emergency"
        className="eu-btn pointer-events-auto"
        onClick={() => {
          setIsOpen(true);
          playSfx('click');
        }}
      >
        {/* START (SCAN THE ENVIRONMENT) */}
        START
      </DialogTrigger>
      <DialogBackdrop className="eu-dialog-backdrop" />
      <DialogContent
        className={cn(
          'eu-dialog pointer-events-auto p-4 max-w-fit w-full! flex flex-col',
          isWebGLSupported && 'max-w-4xl',
        )}
      >
        {isOpen && (
          <Battle
            mechas={mechas}
            isWebGLSupported={isWebGLSupported}
            setIsBattleOpen={setIsOpen}
          />
        )}
      </DialogContent>
    </Dialog>
  );
}
