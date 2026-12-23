import type { Mecha } from '../types/mecha';
import { BATTLE_RESULT } from '../types/constants';

export function calculateEffectiveness(length: number, center: number) {
  const halfLength = Math.floor(length / 2);

  const effectiveIndices = Array.from(
    { length: halfLength },
    (_, i) => (center + 1 + i) % length,
  );
  const vulnerableIndices = Array.from(
    { length: halfLength },
    (_, i) => (center + 1 + halfLength + i) % length,
  );
  return { effectiveIndices, vulnerableIndices };
}

type CalcWinnerParams = {
  pilotMechId: string;
  opponentMechId: string;
  mechas: Mecha[];
};

export function getBattleResult({
  pilotMechId,
  opponentMechId,
  mechas,
}: CalcWinnerParams) {
  const pilotIndex = mechas.findIndex((mecha) => mecha.id === pilotMechId);
  const opponentIndex = mechas.findIndex(
    (mecha) => mecha.id === opponentMechId,
  );

  const { effectiveIndices, vulnerableIndices } = calculateEffectiveness(
    mechas.length,
    pilotIndex,
  );

  if (effectiveIndices.includes(opponentIndex)) return BATTLE_RESULT.WIN;
  if (vulnerableIndices.includes(opponentIndex)) return BATTLE_RESULT.LOSS;
  return BATTLE_RESULT.DRAW;
}
