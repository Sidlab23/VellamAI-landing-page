"use client";

import { useState } from "react";

const FACES = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

/**
 * Interactive 3D combination lock (styles in globals.css, `cl-` classes).
 * Each dial is a 10-faced cylinder; clicking spins it forward one digit. Spin
 * counts only ever increase so the wheel always rolls the same direction —
 * the digit shown is `spins % 10`. Rotating the cylinder +36° brings the face
 * mounted at -36° (digit 1) to the front, so front digit === spin count mod 10.
 */
export function CombinationLock({ initial = [1, 2, 8] }: { initial?: number[] }) {
  const [spins, setSpins] = useState(initial);

  const spin = (i: number) =>
    setSpins((prev) => prev.map((v, j) => (j === i ? v + 1 : v)));

  return (
    <div className="cl-lock">
      {spins.map((s, i) => (
        <button
          key={i}
          type="button"
          onClick={() => spin(i)}
          aria-label={`Spin dial ${i + 1}, showing ${s % 10}`}
          className="cl-dial"
        >
          <span
            className="cl-nonagon"
            style={{ transform: `rotateX(${s * 36}deg)` }}
          >
            {FACES.map((n) => (
              <span key={n} className={`cl-face cl-face-${n}`}>
                {n}
              </span>
            ))}
          </span>
        </button>
      ))}
    </div>
  );
}
