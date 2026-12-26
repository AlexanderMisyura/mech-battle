import { RadioGroup, Radio, RadioIndicator } from '@ui-sdk/react/radio';
import type { Mecha } from '../../types/mecha';
import { playSfx } from '@/components/evangelion/sfx';

type BattleListProps = {
  mechas: Mecha[];
  setPilotMechId: React.Dispatch<React.SetStateAction<string | null>>;
};

export function BattleList({
  mechas,
  setPilotMechId,
}: BattleListProps) {
  return (
    <RadioGroup
      style={{ maxWidth: 'inherit' }}
      onValueChange={(id) => {
        playSfx('select');
        setPilotMechId(id);
      }}
      className="eu-radio-group"
    >
      <div className="eu-table-wrap max-h-[70dvh] overflow-y-auto mt-2">
        <table className="eu-table text-left">
          <thead>
            <tr>
              <th>INDEX</th>
              <th>{/* MECH  */}NAME</th>
              <th>{/* MECH  */}ID</th>
              <th>SELECT</th>
            </tr>
          </thead>
          <tbody>
            {mechas.map((mecha, index) => {
              return (
                <tr key={mecha.id}>
                  <td>{index}</td>
                  <td className='max-w-40 overflow-hidden'>{mecha.name}</td>
                  <td>{mecha.id}</td>
                  <td>
                    <label className="eu-radio-row">
                      <Radio value={mecha.id} className="eu-radio-btn">
                        <RadioIndicator className="eu-radio-dot" />
                      </Radio>
                    </label>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </RadioGroup>
  );
}
