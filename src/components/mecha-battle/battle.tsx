import { useState } from 'react';
import type { Mecha } from '../../types/mecha';
import { getRandomMechaId } from '../../utils/hmac';
import { playSfx } from '@/components/evangelion/sfx';
import { DialogClose } from '@ui-sdk/react/dialog';
import { useGenerateHMAC } from '../../hooks/use-generate-hmac';
// import { BattleMap } from './battle-map';
import { BattleList } from './battle-list';
import { getBattleResult } from '../../utils/calculate-effectiveness';
import { BattleConfirmFooter } from './battle-confirm-footer';
import { cn } from 'cn';
import { BattleTitle } from './battle-title';
import { Verification } from './verification';
import { BattleHeader } from './battle-header';

type BattlePhaseProps = {
  mechas: Mecha[];
  isWebGLSupported: boolean;
  setIsBattleOpen: React.Dispatch<React.SetStateAction<boolean>>;
};

export function Battle({
  mechas,
  isWebGLSupported,
  setIsBattleOpen,
}: BattlePhaseProps) {
  const [opponentMechId] = useState<string>(() => getRandomMechaId(mechas));
  const [pilotMechId, setPilotMechId] = useState<string | null>(null);
  const { isGenerating, rawKey, buffer, signature } =
    useGenerateHMAC(opponentMechId);
  const [result, setResult] = useState<string | null>(null);

  const confirmResult = () => {
    if (!pilotMechId) return;

    const battleResult = getBattleResult({
      pilotMechId,
      opponentMechId,
      mechas,
    });

    setResult(battleResult);
  };

  if (isGenerating) {
    return <div className="text-center py-8">{/* INITIALIZING... */}LOADING...</div>;
  }

  return (
    <>
      <BattleTitle result={result} />
      {signature && buffer && (
        <BattleHeader buffer={buffer} />
      )}
      <div>
        {!result && (
          <div className="text-lg">
            {/* SELECT YOUR MECH ON THE {isWebGLSupported ? 'MAP' : 'LIST'} */}
            SELECT YOUR MOVE ON THE LIST
          </div>
        )}
      </div>
      {/* {isWebGLSupported && !result && (
        <BattleMap mechas={mechas} setPilotMechId={setPilotMechId} />
      )} */}
      {!isWebGLSupported && !result && (
        <BattleList mechas={mechas} setPilotMechId={setPilotMechId} />
      )}
      {result && (
        <Verification
          opponentMechId={opponentMechId}
          pilotMechId={pilotMechId}
          mechas={mechas}
          rawKey={rawKey}
        />
      )}
      <div
        className={cn(
          'gap-2 pt-2',
          result ? 'flex justify-center' : 'grid grid-cols-3',
        )}
      >
        <div className="content-center">
          <DialogClose
            className="eu-btn pointer-events-auto"
            onClick={() => {
              setIsBattleOpen(false);
              playSfx('click');
            }}
          >
            CLOSE
          </DialogClose>
        </div>
        {!result && (
          <BattleConfirmFooter
            mechas={mechas}
            onConfirm={confirmResult}
            pilotMechId={pilotMechId}
          />
        )}
      </div>
    </>
  );
}
