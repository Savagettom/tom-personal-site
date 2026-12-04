// Digits drawn as a 5×7 dot matrix.
// Only the characters the site needs: 0-9 : . - and space.

const GLYPHS = {
  0: ["01110", "10001", "10011", "10101", "11001", "10001", "01110"],
  1: ["00100", "01100", "00100", "00100", "00100", "00100", "01110"],
  2: ["01110", "10001", "00001", "00010", "00100", "01000", "11111"],
  3: ["11110", "00001", "00001", "01110", "00001", "00001", "11110"],
  4: ["00010", "00110", "01010", "10010", "11111", "00010", "00010"],
  5: ["11111", "10000", "11110", "00001", "00001", "10001", "01110"],
  6: ["00110", "01000", "10000", "11110", "10001", "10001", "01110"],
  7: ["11111", "00001", "00010", "00100", "01000", "01000", "01000"],
  8: ["01110", "10001", "10001", "01110", "10001", "10001", "01110"],
  9: ["01110", "10001", "10001", "01111", "00001", "00010", "01100"],
  ":": ["0", "0", "1", "0", "1", "0", "0"],
  ".": ["0", "0", "0", "0", "0", "0", "1"],
  "-": ["000", "000", "000", "111", "000", "000", "000"],
  " ": ["00", "00", "00", "00", "00", "00", "00"],
};

export default function DotText({ text, pitch = 2.5, lit = false, className = "" }) {
  const on = [];
  const off = [];
  let x = 0;
  for (const ch of String(text)) {
    const glyph = GLYPHS[ch] || GLYPHS[" "];
    const width = glyph[0].length;
    for (let row = 0; row < 7; row++) {
      for (let col = 0; col < width; col++) {
        (glyph[row][col] === "1" ? on : off).push([x + col, row]);
      }
    }
    x += width + 1;
  }
  const w = Math.max(x - 1, 1) * pitch;
  const h = 7 * pitch;
  const r = pitch * 0.44;
  const at = (n) => n * pitch + pitch / 2;

  return (
    <svg
      className={`dot-text ${className}`}
      width={w}
      height={h}
      viewBox={`0 0 ${w} ${h}`}
      role="img"
      aria-label={String(text)}
      fill="currentColor"
    >
      {lit &&
        off.map(([cx, cy]) => (
          <circle key={`o${cx}-${cy}`} cx={at(cx)} cy={at(cy)} r={r} opacity="0.14" />
        ))}
      {on.map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} cx={at(cx)} cy={at(cy)} r={r} />
      ))}
    </svg>
  );
}
