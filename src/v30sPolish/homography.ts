/**
 * Exact 4-point projective homography solver -> CSS `matrix3d(...)`.
 * Maps source rectangle (0,0)-(w,0)-(0,h)-(w,h) pixel-for-pixel onto any
 * arbitrary perspective quad (tl, tr, bl, br) in parent container coordinates.
 */
export interface Pt2 {
  x: number;
  y: number;
}

function solve8x8(A: number[][], b: number[]): number[] {
  const n = 8;
  const M = A.map((row, i) => [...row, b[i]]);
  for (let col = 0; col < n; col++) {
    let pivot = col;
    for (let r = col + 1; r < n; r++) {
      if (Math.abs(M[r][col]) > Math.abs(M[pivot][col])) pivot = r;
    }
    [M[col], M[pivot]] = [M[pivot], M[col]];
    const div = M[col][col];
    for (let j = col; j <= n; j++) M[col][j] /= div;
    for (let r = 0; r < n; r++) {
      if (r !== col) {
        const f = M[r][col];
        for (let j = col; j <= n; j++) M[r][j] -= f * M[col][j];
      }
    }
  }
  return M.map((row) => row[n]);
}

export function quadMatrix3d(
  srcW: number,
  srcH: number,
  tl: Pt2,
  tr: Pt2,
  bl: Pt2,
  br: Pt2,
): string {
  const src: Pt2[] = [
    { x: 0, y: 0 },
    { x: srcW, y: 0 },
    { x: 0, y: srcH },
    { x: srcW, y: srcH },
  ];
  const dst: Pt2[] = [tl, tr, bl, br];

  const A: number[][] = [];
  const b: number[] = [];
  for (let i = 0; i < 4; i++) {
    const { x, y } = src[i];
    const { x: u, y: v } = dst[i];
    A.push([x, y, 1, 0, 0, 0, -u * x, -u * y]);
    b.push(u);
    A.push([0, 0, 0, x, y, 1, -v * x, -v * y]);
    b.push(v);
  }
  const [h11, h12, h13, h21, h22, h23, h31, h32] = solve8x8(A, b);

  // CSS matrix3d is column-major 4x4:
  // [h11, h21, 0, h31,  h12, h22, 0, h32,  0, 0, 1, 0,  h13, h23, 0, 1]
  const vals = [
    h11, h21, 0, h31,
    h12, h22, 0, h32,
    0, 0, 1, 0,
    h13, h23, 0, 1,
  ].map((n) => (Math.abs(n) < 1e-10 ? '0' : n.toFixed(9)));

  return `matrix3d(${vals.join(',')})`;
}
