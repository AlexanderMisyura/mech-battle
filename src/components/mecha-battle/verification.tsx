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
      verificationMessage = '';
      break;
  }

  if (!opponentMech || !pilotMech) return;

  return (
    <>
      <div className="text-lg text-gray-300">
        Your choice was <span className="text-gray-400">{pilotMech.name}</span>{' '}
        with ID <span className="text-gray-400">{pilotMechId}</span>
      </div>
      <div className="text-lg text-gray-300">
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
          placeholder="Fill in the ID you want to verify"
          onValueChange={(value) => {
            playSfx('cut');
            setVerificationInput(value);
          }}
        />
      </form>
      {verificationMessage}
      <div className="text-base text-gray-300">
        <p>
          Please, verify the opponent's ID choice to ensure the game was fair.
        </p>
        <p>
          The signature will be reevaluated using the same initial key and the value
          above.
        </p>
        <p>
          Then make sure the original signature and the reevaluated one are the
          same.
        </p>
      </div>
    </>
  );
}
