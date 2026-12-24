import { Button } from '@ui-sdk/react/button';
import type { Mecha } from '../../types/mecha';
import { playSfx } from '@/components/evangelion/sfx';

type MapInfoProps = {
  pilotMechId: string | null;
  mechas: Mecha[];
  onConfirm: () => void;
};

export function BattleConfirmFooter({ pilotMechId, mechas, onConfirm }: MapInfoProps) {
  return (
    <div className="col-span-2 grid grid-cols-2 justify-center gap-3 pb-1 pt-1">
      <div className="self-center overflow-hidden">
        <span className="font-mono text-gray-300 text-sm">
          {mechas.find((mecha) => mecha.id === pilotMechId)?.name ??
            'None'}
        </span>
      </div>
      <div>
        <Button
          disabled={!pilotMechId}
          className="eu-btn"
          data-variant="emergency"
          onClick={() => {
            playSfx('click');
            onConfirm();
          }}
        >
          CONFIRM
        </Button>
      </div>
    </div>
  );
}
