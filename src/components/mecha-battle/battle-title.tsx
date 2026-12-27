import { DialogTitle } from '@ui-sdk/react/dialog';
import { BATTLE_RESULT } from '../../constants';
import { cn } from 'cn';

export function BattleTitle({ result }: { result: string | null }) {
  let title: string;
  let className: string;

  switch (result) {
    case BATTLE_RESULT.WIN:
      title = 'CONGRATULATIONS, YOU WIN!';
      className = 'text-green-500';
      break;
    case BATTLE_RESULT.LOSS:
      title = 'TOO BAD, YOU LOSE!';
      className = 'text-red-500';
      break;
    case BATTLE_RESULT.DRAW:
      title = "IT'S A DRAW";
      className = 'text-yellow-500';
      break;

    default:
      title = /* 'SIMULATION STARTED' */ '';
      className = '';
      break;
  }

  return (
    <DialogTitle className={cn('eu-sm-title-jp mb-2 text-2xl wrap-break-word', className)}>
      {title}
    </DialogTitle>
  );
}
