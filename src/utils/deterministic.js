export function createSeededRandom(seed) {
  const value = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return value - Math.floor(value);
}

export function seededRange(seed, min, max) {
  return min + createSeededRandom(seed) * (max - min);
}

export function seededSign(seed) {
  return createSeededRandom(seed) > 0.5 ? 1 : -1;
}
