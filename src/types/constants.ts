export const BASE_URL =
  'https://6b25b142b0d81f3ce2a12c9a.mockapi.io/api/v1/mecha';

export const MECHA_MAX_UNITS = 100;
export const MECHA_MIN_UNITS = 3;

export const INIT_MECHA_QUERY = `?page=1&limit=${MECHA_MIN_UNITS}`;

export const BATTLE_RESULT = {
  WIN: 'WIN',
  LOSS: 'LOSS',
  DRAW: 'DRAW',
} as const;
