import { Input } from '@ui-sdk/react/input';
import type { Mecha, VerificationState } from '../../types/mecha';
import { playSfx } from '@/components/evangelion/sfx';

type VerificationProps = {
  opponentMechId: string;
  pilotMechId: string | null;
  mechas: Mecha[];
  input: string;
  verification: VerificationState;
  setVerificationInput: React.Dispatch<React.SetStateAction<string>>;
  verify: () => Promise<void>;
};

export function Verification({
  opponentMechId,
  pilotMechId,
  mechas,
  input,
  verification,
  setVerificationInput,
  verify,
}: VerificationProps) {
  const opponentMech = mechas.find((mecha) => mecha.id === opponentMechId);
  const pilotMech = mechas.find((mecha) => mecha.id === pilotMechId);

  let verificationMessage;

  switch (verification) {
    case 'valid':
      verificationMessage = <div className="text-green-500">VALID</div>;
      break;
    case 'invalid':
      verificationMessage = <div className="text-red-500">INVALID</div>;
      break;
    default:
      verificationMessage = (
        <div>
          Please, verify opponent's ID choice to ensure the game was fair.
        </div>
      );
      break;
  }

  if (!opponentMech || !pilotMech) return;

  return (
    <>
      <div className="text-lg">
        Your choice was <span className="text-gray-400">{pilotMech.name}</span>{' '}
        with ID <span className="text-gray-400">{pilotMechId}</span>
      </div>
      <div className="text-lg">
        Your opponent's choice was{' '}
        <span className="text-gray-400">{opponentMech.name}</span> with ID{' '}
        <span className="text-gray-400">{opponentMechId}</span>
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          verify();
        }}
      >
        <Input
          className="eu-input mb-2 mt-1 max-w-lg"
          value={input}
          onValueChange={(value) => {
            playSfx('cut');
            setVerificationInput(value);
          }}
        />
      </form>
      {verificationMessage}
    </>
  );
}
