/* Draws the name and the word "hello" as cords and writes them into index.html, between the
   comments that mark their places. Run it again after changing a letter:

     node tools/draw.js
*/
"use strict";
const fs = require("fs");
const path = require("path");
const { build, NAME, HELLO } = require("./lettering.js");

const TOP = -232, BOTTOM = 44, LEFT = -4, RIGHT = 26;

/** Length of a path made of M, L and C with absolute points. Good to a fraction of a unit. */
function length(d) {
  const n = d.match(/-?[\d.]+/g).map(Number);
  const kinds = [];
  for (const [, kind, body] of d.matchAll(/([MLC])([^MLC]*)/g)) {
    const pairs = body.match(/-?[\d.]+/g).length / 2;
    if (kind === "C") for (let i = 0; i < pairs / 3; i++) kinds.push("C");
    else kinds.push(kind);
  }
  let i = 0, x = 0, y = 0, total = 0;
  for (const kind of kinds) {
    if (kind === "M") { x = n[i++]; y = n[i++]; continue; }
    if (kind === "L") {
      const a = n[i++], b = n[i++];
      total += Math.hypot(a - x, b - y); x = a; y = b;
      continue;
    }
    const [x1, y1, x2, y2, x3, y3] = n.slice(i, (i += 6));
    let px = x, py = y;
    for (let s = 1; s <= 24; s++) {
      const t = s / 24, u = 1 - t;
      const qx = u * u * u * x + 3 * u * u * t * x1 + 3 * u * t * t * x2 + t * t * t * x3;
      const qy = u * u * u * y + 3 * u * u * t * y1 + 3 * u * t * t * y2 + t * t * t * y3;
      total += Math.hypot(qx - px, qy - py); px = qx; py = qy;
    }
    x = x3; y = y3;
  }
  return total;
}

/** One word as an SVG. The gap line keeps strands apart where they cross, but not where they join. */
function draw(word, key) {
  const w = Math.round(word.width + RIGHT - LEFT);
  let defs = "", shade = "", body = "", n = 0;
  for (const part of word.parts) {
    const [x, y, dx, dy] = part.hang;
    shade += `<g class="shade">`;
    body += `<g class="cord ${part.id}" data-hang="${x},${y},${dx},${dy}">`;
    for (const d of part.strokes) {
      const id = key + n++;
      const len = length(d), trim = Math.min(34, len * 0.3);
      defs += `<path id="${id}" d="${d}"/>`;
      shade += `<use href="#${id}"/>`;
      body += `<use href="#${id}" class="gap" stroke-dasharray="0 ${trim.toFixed(0)} ${(len - 2 * trim).toFixed(0)} 999"/>`;
      for (const layer of ["edge", "core", "weave", "shine"]) body += `<use href="#${id}" class="${layer}"/>`;
    }
    for (const [cx, cy] of part.dots) body += `<g class="dot"><circle cx="${cx}" cy="${cy}" r="30" class="glow"/><circle cx="${cx}" cy="${cy}" r="13.5" class="ring"/><circle cx="${cx}" cy="${cy}" r="10" class="cap"/></g>`;
    shade += "</g>";
    body += "</g>";
  }
  return `<svg class="word" viewBox="${LEFT} ${TOP} ${w} ${BOTTOM - TOP}" style="--units:${w}" aria-hidden="true" focusable="false"><defs>${defs}</defs>${shade}${body}</svg>`;
}

const page = path.join(__dirname, "..", "index.html");
let html = fs.readFileSync(page, "utf8");
const put = (name, drawing) => {
  const spot = new RegExp(`(<!-- draw:${name} -->)[\\s\\S]*?(<!-- /draw:${name} -->)`);
  if (!spot.test(html)) throw new Error(`index.html has no place for ${name}`);
  html = html.replace(spot, (_, a, b) => a + drawing + b);
};
const [first, second] = build(NAME);
put("name", draw(first, "a") + draw(second, "b"));
put("hello", draw(build(HELLO)[0], "h"));
fs.writeFileSync(page, html);
console.log("drawn", first.width, second.width);
