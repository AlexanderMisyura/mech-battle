import {
  EvaSystemMap,
  type EvaSystemMapData,
  type SystemMapStatus,
} from '@/components/evangelion/system-map';
import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from '@ui-sdk/react/dialog';
import type { Mecha } from '../types/mecha';
import { playSfx } from '@/components/evangelion/sfx';
import { useState } from 'react';
import { calculateEffectiveness } from '../utils/calculate-effectiveness';

type MechaSystemMapProps = {
  mechas: Mecha[];
  isLoading: boolean;
};

const statuses: Record<SystemMapStatus, SystemMapStatus> = {
  ok: 'ok',
  warn: 'warn',
  fail: 'fail',
  offline: 'offline',
  idle: 'idle',
} as const;
const weights = {
  1: 1,
  2: 2,
} as const;

export function MechaGraph({ mechas, isLoading }: MechaSystemMapProps) {
  const [centerIndex, setSelectCenterIndex] = useState(0);
  const safeCenterIndex = mechas.length - 1 < centerIndex ? 0 : centerIndex;
  const { effectiveIndices, vulnerableIndices } = calculateEffectiveness(
    mechas.length,
    safeCenterIndex,
  );

  const nodes: EvaSystemMapData['nodes'] = [
    {
      id: `center-${safeCenterIndex}`,
      label: mechas[safeCenterIndex].name,
      value: `ID - ${mechas[safeCenterIndex].id}`,
      code: mechas[safeCenterIndex].id,
    },
    ...effectiveIndices.map((idx) => ({
      id: `effective-${idx}`,
      label: mechas[idx].name,
      group: 'effective',
      status: statuses.ok,
      value: mechas[idx].id,
    })),
    ...vulnerableIndices.map((idx) => ({
      id: `vulnerable-${idx}`,
      label: mechas[idx].name,
      group: 'vulnerable',
      status: statuses.warn,
      value: mechas[idx].id,
    })),
  ];

  const links: EvaSystemMapData['links'] = [
    ...effectiveIndices.map((idx) => ({
      from: `center-${safeCenterIndex}`,
      to: `effective-${idx}`,
      weight: weights[1],
      status: statuses.ok,
    })),
    ...vulnerableIndices.map((idx) => ({
      from: `center-${safeCenterIndex}`,
      to: `vulnerable-${idx}`,
      weight: weights[1],
      status: statuses.idle,
    })),
  ];

  const groups: EvaSystemMapData['groups'] = [
    { id: 'effective', label: 'EFFECTIVE AGAINST' },
    { id: 'vulnerable', label: 'VULNERABLE TO' },
  ];

  const system: EvaSystemMapData = {
    center: `center-${safeCenterIndex}`,
    nodes,
    links,
    groups,
    layout: 'clusters',
    plate: {
      lines: [
        `${mechas.length} UNITS`,
        `test subject: ${mechas[safeCenterIndex].name}`,
      ],
    },
  };

  return (
    <Dialog>
      <DialogTrigger
        data-variant="nominal"
        className="eu-btn pointer-events-auto"
        onClick={() => playSfx('click')}
        disabled={isLoading || mechas.length <= 0}
      >
        {/* REVIEW  */}EFFICIENCY GRAPH
      </DialogTrigger>
      <DialogBackdrop className="eu-dialog-backdrop" />
      <DialogContent className="eu-dialog pointer-events-auto p-4 w-full! max-w-4xl">
        <DialogTitle className="eu-sm-title-jp mb-2 text-2xl">
          EFFICIENCY GRAPH
        </DialogTitle>
        <EvaSystemMap
          {...system}
          onSelect={(node) => {
            if (!node) return;
            const num = parseInt(node.id.split('-')[1]);
            setSelectCenterIndex(num);
          }}
          defaultSelected={`center-${safeCenterIndex}`}
        />
        <div className="flex justify-center gap-2 pt-2">
          <DialogClose
            className="eu-btn pointer-events-auto"
            onClick={() => playSfx('click')}
          >
            CLOSE
          </DialogClose>
        </div>
      </DialogContent>
    </Dialog>
  );
}
