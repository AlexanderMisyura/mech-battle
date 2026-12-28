import type { Mecha } from '../../types/mecha';
import { bytesToHex } from '../../utils/hmac';

type VerificationProps = {
  opponentMechId: string;
  pilotMechId: string | null;
  mechas: Mecha[];
  rawKey: Uint8Array | null;
};

export function Verification({
  opponentMechId,
  pilotMechId,
  mechas,
  rawKey,
}: VerificationProps) {
  const opponentMech = mechas.find((mecha) => mecha.id === opponentMechId);
  const pilotMech = mechas.find((mecha) => mecha.id === pilotMechId);

  if (!opponentMech || !pilotMech) return;

  return (
    <div className="flex flex-col items-center">
      <div className="text-lg text-gray-300">
        Your choice was{' '}
        <span className="text-gray-400 font-mono">{pilotMech.name}</span> with
        ID <span className="text-gray-400 font-mono">{pilotMechId}</span>
      </div>
      <div className="text-lg text-gray-300 mb-2">
        Your opponent's choice was{' '}
        <span className="text-gray-400 font-mono">{opponentMech.name}</span>{' '}
        with ID{' '}
        <span className="text-gray-400 font-mono">{opponentMechId}</span>
      </div>
      <p className="text-gray-400 font-mono text-xs">KEY (HEX):</p>
      <div className="eu-collapsible mb-2">
        <div className="eu-coll-panel">
          <p className="text-gray-400 text-xs font-mono select-text cursor-auto text-balance break-all">
            {rawKey && bytesToHex(rawKey)}
          </p>
        </div>
      </div>
      <p className="text-gray-400 font-mono text-xs">
        MESSAGE (exact UTF-8 MOVE ID):
      </p>
      <div className="eu-collapsible">
        <div className="eu-coll-panel">
          <p className="text-gray-400 text-xs font-mono select-text cursor-auto text-balance break-all">
            {opponentMechId}
          </p>
        </div>
      </div>
      <div className="text-base font-thin text-gray-300 mt-3 mb-3 leading-4 text-balance">
        <p className="mb-1">
          Use a HMAC-SHA-512 calculator with the values above.
        </p>
        <p className="mb-1">
          Set the key format to hex and use the opponent move ID as a UTF-8
          message.
        </p>
        <p className="mb-1">
          The calculated signature must exactly match the signature shown before
          your choice.
        </p>
      </div>
    </div>
  );
}
