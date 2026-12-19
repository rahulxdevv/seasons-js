/**
 * Hash an arbitrary string or number into an unsigned 32-bit integer seed.
 */
export function hashSeed(input: number | string | undefined): number {
  if (typeof input === "number" && Number.isFinite(input)) {
    return (input >>> 0) || 0x9e3779b9;
  }
  const str = String(input ?? 42);
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0) || 0x9e3779b9;
}

/**
 * Deterministic Mulberry32 PRNG returning floats in `[0, 1)`.
 */
export function createSeededRandom(seed: number | string): () => number {
  let state = hashSeed(seed);
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Derive a sub-seed from a base seed and a salt label so independent
 * decorations stay deterministic without consuming each other's stream.
 */
export function deriveSeed(baseSeed: number | string, salt: string | number): number {
  return hashSeed(`${hashSeed(baseSeed)}:${salt}`);
}
