// currently not used. Removed on 01/12/2026

/** `count` random binary sequences of `length` digits each */
export function randomSequences(count: number, length: number): number[][] {
  return Array.from({ length: count }, () => Array.from({ length }, () => (Math.random() < 0.5 ? 0 : 1)));
}

/** The sequence that escapes the list: its nth digit is the flip of the nth digit of the nth sequence */
export function antidiagonal(sequences: number[][]): number[] {
  return sequences.map((sequence, n) => 1 - sequence[n]);
}
