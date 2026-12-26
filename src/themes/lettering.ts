// Five-bit rows, with two extra rows for lowercase descenders.
const glyphs: Record<string, number[]> = {
  A:[14,17,17,31,17,17,17], B:[30,17,17,30,17,17,30],
  C:[14,17,16,16,16,17,14], D:[30,17,17,17,17,17,30],
  E:[31,16,16,30,16,16,31], F:[31,16,16,30,16,16,16],
  G:[14,17,16,23,17,17,14], H:[17,17,17,31,17,17,17],
  I:[31,4,4,4,4,4,31], J:[7,2,2,2,2,18,12],
  K:[17,18,20,24,20,18,17], L:[16,16,16,16,16,16,31],
  M:[17,27,21,21,17,17,17], N:[17,17,25,21,19,17,17],
  O:[14,17,17,17,17,17,14], P:[30,17,17,30,16,16,16],
  Q:[14,17,17,17,21,18,13], R:[30,17,17,30,20,18,17],
  S:[15,16,16,14,1,1,30], T:[31,4,4,4,4,4,4],
  U:[17,17,17,17,17,17,14], V:[17,17,17,17,17,10,4],
  W:[17,17,17,21,21,21,10], X:[17,17,10,4,10,17,17],
  Y:[17,17,10,4,4,4,4], Z:[31,1,2,4,8,16,31],
  a:[0,0,14,1,15,17,15], b:[16,16,22,25,17,17,30],
  c:[0,0,14,17,16,17,14], d:[1,1,13,19,17,17,15],
  e:[0,0,14,17,31,16,14], f:[6,9,8,28,8,8,8],
  g:[0,0,15,17,17,17,15,1,14], h:[16,16,22,25,17,17,17],
  i:[4,0,12,4,4,4,14], j:[2,0,6,2,2,2,2,18,12],
  k:[16,16,18,20,24,20,18], l:[12,4,4,4,4,4,14],
  m:[0,0,26,21,21,21,21], n:[0,0,22,25,17,17,17],
  o:[0,0,14,17,17,17,14], p:[0,0,30,17,17,17,30,16,16],
  q:[0,0,15,17,17,17,15,1,1], r:[0,0,22,25,16,16,16],
  s:[0,0,15,16,14,1,30], t:[8,8,30,8,8,9,6],
  u:[0,0,17,17,17,19,13], v:[0,0,17,17,17,10,4],
  w:[0,0,17,17,21,21,10], x:[0,0,17,10,4,10,17],
  y:[0,0,17,17,17,17,15,1,14], z:[0,0,31,2,4,8,31],
  '0':[14,17,19,21,25,17,14], '1':[4,12,4,4,4,4,14],
  '2':[14,17,1,2,4,8,31], '3':[30,1,1,14,1,1,30],
  '4':[2,6,10,18,31,2,2], '5':[31,16,16,30,1,1,30],
  '6':[14,16,16,30,17,17,14], '7':[31,1,2,4,8,8,8],
  '8':[14,17,17,14,17,17,14], '9':[14,17,17,15,1,1,14],
  ':':[0,0,4,0,0,0,4], ',':[0,0,0,0,0,0,4,8],
  '↗':[31,3,5,9,17], '⌄':[0,0,17,10,4],
  '-':[0,0,0,14], '.':[0,0,0,0,0,0,4],
};

export function word(value: string) {
  const columns: number[][] = [];
  for (const char of value) {
    const rows = glyphs[char] ?? glyphs['-'];
    for (let bit = 4; bit >= 0; bit--) {
      const column = rows.map(row => row & (1 << bit));
      if (column.some(Boolean)) columns.push(column);
    }
    columns.push([]);
  }
  columns.pop();
  return columns;
}

export function gridMargin(cols: number) {
  return Math.round(Math.max(cols * .055, Math.min((cols - 145) / 2, cols * .1)));
}
export function lettering(cols: number, copy: string[]) {
  const margin = gridMargin(cols);
  const room = cols - margin * 2;
  const titleScale = Math.max(1, Math.floor(room / 52));
  const dots: number[] = [];
  let y = 0;

  function line(text: string, scale: number, limit: number) {
    let x = 0;
    const words = text.split(' ').map(word);
    // Balance wrapped lines while keeping the minimum line count.
    const linesAt = (width: number) => {
      let used = 0, lines = 1;
      for (const letters of words) {
        if (used && used + letters.length * scale > width) {
          lines++;
          used = 0;
        }
        used += (letters.length + 4) * scale;
      }
      return lines;
    };
    const count = linesAt(limit);
    const longest = Math.max(...words.map(letters => letters.length)) * scale;
    while (count > 1 && limit > longest && linesAt(limit - 1) === count) limit--;
    for (const [i, letters] of words.entries()) {
      const lastPair = i === words.length - 2 && words.length > 2 &&
        (letters.length + 4 + words[i + 1].length) * scale <= limit;
      const required = letters.length + (lastPair ? 4 + words[i + 1].length : 0);
      if (x && x + required * scale > limit) {
        y += scale * 11;
        x = 0;
      }
      for (const col of letters) {
        col.forEach((on, row) => {
          if (!on) return;
          for (let dy = 0; dy < scale; dy++)
            for (let dx = 0; dx < scale; dx++)
              dots.push((y + row * scale + dy) * cols + margin + x + dx);
        });
        x += scale;
      }
      x += 4 * scale;
    }
    y += 7 * scale;
  }

  line(copy[0].toUpperCase(), titleScale, room);
  y += 6;
  line(copy[1].toUpperCase(), 1, room);
  for (const subtitle of copy.slice(2)) {
    y += 5;
    line(subtitle, 1, Math.min(room, 190));
  }
  y += 2; // Lowercase descenders.

  const padding = Math.max(9, Math.round(cols * .055));
  const rows = y + 2 * padding;
  const ink = new Uint8Array(cols * rows);
  for (const index of dots) ink[index + padding * cols] = 1;
  return { rows, ink };
}
