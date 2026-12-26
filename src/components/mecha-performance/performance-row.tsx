import { Input } from '@ui-sdk/react/input';
import { Checkbox, CheckboxIndicator } from '@ui-sdk/react/checkbox';
import { playSfx } from '@/components/evangelion/sfx';
import { useSortable } from '@dnd-kit/react/sortable';
import type { Mecha } from '../../types/mecha';

type PerformanceRowProps = {
  mecha: Mecha;
  index: number;
  setMechas: React.Dispatch<React.SetStateAction<Mecha[]>>;
  selected: string[];
  setSelected: React.Dispatch<React.SetStateAction<string[]>>;
  className?: string;
  onMouseEnter: (e: React.MouseEvent<HTMLTableRowElement, MouseEvent>) => void
};

export function PerformanceRow({
  mecha,
  index,
  setMechas,
  selected,
  setSelected,
  className,
  onMouseEnter,
}: PerformanceRowProps) {
  const { ref } = useSortable({ id: mecha.id, index });

  return (
    <tr
      onMouseEnter={onMouseEnter}
      className={className}
      ref={ref}
    >
      <td>{index}</td>
      <td>
        <Input
          placeholder=/* "ENTER ACCESS CODE..." */"ENTER MOVE NAME..."
          className="eu-input"
          value={mecha.name}
          required={true}
          onValueChange={(value) => {
            playSfx('cut');
            setMechas((mechas) =>
              mechas.map((m) =>
                m.id === mecha.id ? { id: m.id, name: value } : m,
              ),
            );
          }}
        />
      </td>
      <td>{mecha.id}</td>
      <td>
        <label className="eu-check-row">
          <Checkbox
            checked={selected.includes(mecha.id)}
            className="eu-check-box"
            onCheckedChange={() => {
              playSfx('select');
              if (selected.includes(mecha.id)) {
                setSelected((mechas) => mechas.filter((m) => m !== mecha.id));
                return;
              }
              setSelected([...selected, mecha.id]);
            }}
          >
            <CheckboxIndicator className="eu-check-ind">■</CheckboxIndicator>
          </Checkbox>
        </label>
      </td>
    </tr>
  );
}
