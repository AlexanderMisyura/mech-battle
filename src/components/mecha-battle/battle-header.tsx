import type { PropsWithChildren } from 'react';
import { Signature } from './signature';

interface BattleHeaderProps extends PropsWithChildren {
  signature: ArrayBuffer;
  buffer: Uint8Array;
  reEvaluatedSign: ArrayBuffer | null;
  reEvaluatedBuff: Uint8Array | null;
}

export function BattleHeader({
  signature,
  buffer,
  reEvaluatedSign,
  reEvaluatedBuff,
}: BattleHeaderProps) {
  return (
    <div className="max-h-[max(50dvh,384px)] overflow-y-auto flex flex-col">
      <p className="text-xs text-gray-400 font-mono text-balance">
        Your opponent's choice has been signed with an HMAC key. Signature:
      </p>
      <p className="text-xs text-gray-400 font-mono mb-2">
        {signature &&
          `${buffer?.slice(0, 5)}...[${signature.byteLength} bytes total]`}
      </p>
      <Signature title="FULL SIGNATURE" buffer={buffer} />
      {reEvaluatedSign && reEvaluatedBuff && (
        <>
          <p className="text-xs text-gray-400 font-mono text-balance">
            The reevaluated signature from the input value and initial HMAC key:
          </p>
          <p className="text-xs text-gray-400 font-mono mb-2">
            {reEvaluatedSign &&
              `${reEvaluatedBuff?.slice(0, 5)}...[${reEvaluatedSign.byteLength} bytes total]`}
          </p>
          <Signature
            title="FULL REEVALUATED SIGNATURE"
            buffer={reEvaluatedBuff}
            defaultOpen={true}
          />
        </>
      )}
    </div>
  );
}
