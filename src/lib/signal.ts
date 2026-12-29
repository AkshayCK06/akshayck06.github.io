// Cover art for posts: a waveform generated from the post's slug.
// The same slug always gives the same signal, so covers and LinkedIn images match.
function random(seed: string) {
  let h = 2166136261;
  for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => {
    h = (h + 0x6d2b79f5) | 0;
    let t = Math.imul(h ^ (h >>> 15), 1 | h);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** SVG path data for a stack of related waves, back to front. */
export function signalPaths(seed: string, width: number, height: number, lines = 9): string[] {
  const r = random(seed);
  const f1 = 1.5 + r() * 2.5;
  const f2 = 5 + r() * 7;
  const p1 = r() * Math.PI * 2;
  const p2 = r() * Math.PI * 2;
  const peak = 0.3 + r() * 0.4;
  const spread = 0.16 + r() * 0.12;
  const mix = 0.25 + r() * 0.35;
  const drift = 0.12 + r() * 0.2;

  return Array.from({ length: lines }, (_, i) => {
    const amp = height * 0.42 * (0.25 + (0.75 * (i + 1)) / lines);
    let d = '';
    for (let s = 0; s <= 120; s++) {
      const x = s / 120;
      const envelope = 0.12 + 0.88 * Math.exp(-((x - peak) ** 2) / (2 * spread ** 2));
      const wave =
        (1 - mix) * Math.sin(x * f1 * Math.PI * 2 + p1 + i * drift) + mix * Math.sin(x * f2 * Math.PI * 2 + p2 - i * drift);
      d += `${s ? 'L' : 'M'}${(x * width).toFixed(1)} ${(height / 2 + wave * envelope * amp).toFixed(1)}`;
    }
    return d;
  });
}
