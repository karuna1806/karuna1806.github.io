/* Does the matching at the top of the page let my name through, and nobody else's? */
const test = require("node:test");
const assert = require("node:assert");
const Names = require("../js/names.js");
const HEARD = require("../data/heard.js");
const BENCH = require("../data/bench.js");

const count = (texts) => {
  const n = { yes: 0, maybe: 0, no: 0 };
  for (const t of texts) n[Names.match(t).verdict]++;
  return n;
};

test("none of the 64 answers has every letter right", () => {
  assert.equal(HEARD.length, 64);
  assert.equal(HEARD.filter((h) => Names.match(h.text).exact).length, 0);
});

test("most of the 64 still get through, and only silence is refused", () => {
  const n = count(HEARD.map((h) => h.text));
  assert.deepEqual(n, { yes: 52, maybe: 9, no: 3 });
  assert.ok(HEARD.filter((h) => Names.match(h.text).verdict === "no").every((h) => h.text === ""));
});

test("none of the 100 British names from UK Caller Bench is taken for mine", () => {
  const n = count(BENCH.callers.flat());
  assert.equal(n.yes, 0);
  assert.ok(n.maybe <= 5, `${n.maybe} would be asked again`);
});

test("common spellings get through, and the right one is recognised", () => {
  for (const t of ["Karunanithi Sellamuthu", "karunanithi sellamuthu", "KARUNANITHI  SELLAMUTHU"]) assert.ok(Names.match(t).exact, t);
  for (const t of ["Karunanidhi Sellamuthu", "Karunanithy Chellamuthu", "Carunanithi Selamutu", "Karuna Nithi Sella Muthu"]) assert.equal(Names.match(t).verdict, "yes", t);
});
