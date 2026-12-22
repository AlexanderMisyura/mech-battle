import type { Mecha } from "../types/mecha";
export function validateMecha(json: unknown): json is Mecha {
  return (
    typeof json === 'object' &&
    json !== null &&
    'id' in json &&
    typeof json.id === 'string' &&
    'name' in json &&
    typeof json.name === 'string'
  );
}

export function validateMechasArray(json: unknown): json is Mecha[] {
  return Array.isArray(json) && json.every((entry) => validateMecha(entry));
}
