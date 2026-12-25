import { useState } from 'react';
import type { Mecha } from '../../types/mecha';
import {
  EvaTopoMap,
  type EvaTopoMarker,
} from '@/components/evangelion/topo-map';

type BattleMapProps = {
  mechas: Mecha[];
  setPilotMechId: React.Dispatch<React.SetStateAction<string | null>>;
};

const createMarkers = (mechas: Mecha[]): EvaTopoMarker[] =>
  mechas.map((mecha) => ({
    id: mecha.id,
    label: `${mecha.name} - ${mecha.id}`,
    x: Math.random() * 1.4 - 0.7,
    z: Math.random() * 1.4 - 0.7,
  }));

export function BattleMap({ mechas, setPilotMechId }: BattleMapProps) {
  const [markers] = useState(() => createMarkers(mechas));
  return (
    <EvaTopoMap
      surface={{ type: 'custom' }}
      markers={markers}
      onSelectMarker={(id) => setPilotMechId(id)}
      defaultView="top"
      height={'60dvh'}
    />
  );
}
