import type { PropsWithChildren } from 'react';
import { bytesToHex } from '../../utils/hmac';

interface BattleHeaderProps extends PropsWithChildren {
  buffer: Uint8Array;
}

export function BattleHeader({
  buffer,
}: BattleHeaderProps) {
  return (
    <div className="max-h-[max(50dvh,384px)] overflow-y-auto flex flex-col items-center">
      <p className="text-xs text-gray-400 font-mono text-balance">
        Your opponent's choice has been signed with an HMAC key. Signature:
      </p>
      <div className="eu-collapsible">
        <div className="eu-coll-panel border-t-0!">
          <div className="text-gray-400 text-xs font-mono select-text cursor-auto text-balance wrap-break-word">
            {buffer && bytesToHex(buffer)}
          </div>
        </div>
      </div>
    </div>
  );
}
