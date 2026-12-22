export function calculateEffectiveness(length: number, center: number) {
  const halfLength = Math.floor(length / 2);

  const effectiveIndices = Array.from(
    { length: halfLength },
    (_, i) => (center + 1 + i) % length,
  );
  const vulnerableIndices = Array.from(
    { length: halfLength },
    (_, i) => (center + 1 + halfLength + i) % length,
  );
  return { effectiveIndices, vulnerableIndices };
}
