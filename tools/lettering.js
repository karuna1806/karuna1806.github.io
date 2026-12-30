/* The name, drawn as cable.

   Every letter is one or more centre lines on a small grid: baseline 0, small letters 100 tall,
   tall letters 205. Nothing here is a font. The lines are drawn with a thick round stroke, so a
   letter and the cord that hangs from it look like one piece.

   tools/draw.js uses this to write the finished drawing into index.html. */
"use strict";

const LEAN = 0.16; // forward slope, as in handwriting

// Each letter is given where it starts and answers with its strokes and where the next begins.
// "M" lines are absolute inside the letter. Strokes marked "over" are drawn on top, so a loop
// crosses itself the way a real cable does.
// "hang" says where a cord carries on from a letter, and in which direction.
const LETTERS = {
  K: { wide: 128, strokes: ["M30,-214 L30,0", "M116,-204 C100,-160 72,-118 34,-96 C62,-100 74,-78 82,-48 C89,-18 98,0 113,0 C124,0 131,-18 138,-42"], hang: [30, 0, 0, 1] },
  S: { wide: 118, strokes: ["M108,-166 C102,-194 82,-208 59,-208 C31,-208 12,-190 12,-161 C12,-130 38,-119 63,-107 C92,-93 111,-80 111,-50 C111,-18 90,0 60,0 C36,0 17,8 12,32"], hang: [12, 32, -5, 24] },
  a: { wide: 130, strokes: ["M84,-60 C82,-86 68,-101 47,-101 C24,-101 10,-80 10,-50 C10,-20 24,1 47,1 C68,1 82,-16 84,-42", "M84,-100 L84,-30 C84,-10 92,0 103,0 C115,0 123,-20 130,-42"] },
  e: { wide: 92, strokes: ["M2,-44 C30,-42 74,-48 75,-72 C75,-90 62,-101 45,-101 C22,-101 8,-80 8,-50 C8,-20 24,1 48,1 C68,1 82,-16 92,-42"] },
  h: { wide: 146, strokes: ["M0,-42 C22,-66 58,-120 58,-168 C58,-194 48,-206 38,-206 C28,-206 24,-192 24,-172 L24,0", "M24,-52 C30,-82 46,-100 64,-100 C82,-100 88,-88 88,-70 L88,-30 C88,-10 96,0 107,0 C119,0 127,-20 134,-42"] , adv: 134},
  i: { wide: 66, strokes: ["M0,-42 C8,-54 15,-76 20,-100 L20,-30 C20,-10 28,0 39,0 C51,0 59,-20 66,-42"], dot: [20, -146] },
  l: { wide: 74, strokes: ["M0,-42 C24,-66 60,-120 60,-168 C60,-194 50,-206 40,-206 C30,-206 26,-192 26,-172 L26,-30 C26,-10 34,0 45,0 C57,0 66,-20 74,-42"] },
  m: { wide: 180, strokes: ["M30,-116 L30,0", "M30,-52 C35,-82 48,-100 62,-100 C77,-100 82,-88 82,-70 L82,0", "M82,-52 C87,-82 100,-100 114,-100 C129,-100 134,-88 134,-70 L134,-30 C134,-10 142,0 153,0 C165,0 173,-20 180,-42"], hang: [30, 0, 0, 1] },
  N: { wide: 140, strokes: ["M30,-116 L30,0", "M30,-52 C36,-82 52,-100 70,-100 C88,-100 94,-88 94,-70 L94,-30 C94,-10 102,0 113,0 C125,0 133,-20 140,-42"], hang: [30, 0, 0, 1] },
  o: { wide: 104, strokes: ["M50,-101 C24,-101 8,-80 8,-50 C8,-20 22,1 45,1 C68,1 83,-20 83,-50 C83,-78 70,-96 52,-101 C58,-84 78,-74 108,-78"], hang: [108, -78, 30, -4] },
  n: { wide: 146, strokes: ["M0,-42 C8,-60 14,-100 26,-100 C34,-100 36,-90 36,-78 L36,0", "M36,-52 C42,-82 58,-100 76,-100 C94,-100 100,-88 100,-70 L100,-30 C100,-10 108,0 119,0 C131,0 139,-20 146,-42"] },
  r: { wide: 84, strokes: ["M0,-42 C8,-54 15,-76 20,-100 L20,0", "M20,-50 C25,-80 38,-100 54,-100 C62,-100 67,-96 70,-88"] },
  t: { wide: 70, strokes: ["M0,-42 C10,-58 18,-90 22,-168 L22,-30 C22,-10 30,0 41,0 C53,0 62,-20 70,-42"], bar: [-6, 62, -104] },
  u: { wide: 128, strokes: ["M0,-42 C8,-54 15,-76 20,-100 L20,-36 C20,-12 32,1 48,1 C66,1 80,-14 82,-40", "M82,-100 L82,-30 C82,-10 90,0 101,0 C113,0 121,-20 128,-42"] },
  v: { wide: 128, strokes: ["M20,-100 L20,-36 C20,-12 32,1 48,1 C66,1 80,-14 82,-40", "M82,-100 L82,-30 C82,-10 90,0 101,0 C113,0 121,-20 128,-42"] }, // the "u" that follows "r"
};

// The four parts of the name, in the order they are said. "v" and "N" are the special forms above.
const NAME = [
  [{ id: "karuna", letters: "Karvna" }, { id: "nithi", letters: "Nithi" }],
  [{ id: "sella", letters: "Sella" }, { id: "muthu", letters: "muthu" }],
];
const HELLO = [[{ id: "hello", letters: "hello" }]];

const round = (n) => Math.round(n * 10) / 10;
const lean = (x, y, dx) => [round(x + dx - LEAN * y), round(y)];

function place(d, dx) {
  return d.replace(/(-?[\d.]+),(-?[\d.]+)/g, (_, x, y) => lean(+x, +y, dx).join(","));
}

/** Words as centre lines: [{ width, parts: [{ id, strokes, dots, hang }] }, ...] */
function build(words) {
  return words.map((parts) => {
    const word = { width: 0, parts: [] };
    for (const { id, letters } of parts) {
      const out = { id, strokes: [], dots: [], hang: null };
      for (const c of letters) {
        const letter = LETTERS[c];
        for (const d of letter.strokes) out.strokes.push(place(d, word.width));
        if (letter.bar) {
          const [a, b, y] = letter.bar;
          out.strokes.push(place(`M${a},${y} L${b},${y}`, word.width));
        }
        if (letter.dot) out.dots.push(lean(...letter.dot, word.width));
        if (letter.hang) {
          const [x, y, dx, dy] = letter.hang;
          out.hang = [...lean(x, y, word.width), round(dx - LEAN * dy), dy];
        }
        word.width += letter.adv || letter.wide;
      }
      word.parts.push(out);
    }
    return word;
  });
}

module.exports = { build, NAME, HELLO, LEAN };
