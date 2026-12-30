/* Does the question box give the right answer, ask when it is not sure, and stay quiet when it
   has nothing to say? */
const test = require("node:test");
const assert = require("node:assert");
const Ask = require("../js/ask.js");
const ANSWERS = require("../data/answers.js");
const UNSEEN = require("./unseen.js");

const score = (questions) => {
  const n = { right: 0, offered: 0, wrong: 0, missed: 0, refused: 0, asked: 0, leaked: 0 };
  for (const { q, ok } of questions) {
    const { answer, near } = Ask.reply(q, ANSWERS);
    if (!ok.length) n[answer ? "leaked" : near.length ? "asked" : "refused"]++;
    else if (answer) n[ok.includes(answer.id) ? "right" : "wrong"]++;
    else n[near.some((a) => ok.includes(a.id)) ? "offered" : "missed"]++;
  }
  return n;
};
const holds = (questions, right, refused) => {
  const n = score(questions), seen = JSON.stringify(n);
  assert.deepEqual([n.wrong, n.missed, n.leaked], [0, 0, 0], seen);
  assert.ok(n.right >= right && n.refused >= refused, seen);
};

test("the practice questions", () => holds(require("./questions.js"), 86, 24));
test("the first set of unseen questions, now seen", () => holds(UNSEEN.a, 40, 15));
test("the second set", () => holds(UNSEEN.b, 37, 14));
test("the third set", () => holds(UNSEEN.c, 40, 20));
test("the fourth set", () => holds(UNSEEN.d, 54, 20));

test("nonsense and silence get no answer", () => {
  for (const q of ["", "   ", "?", "asdf qwer", "the of and", "💬"]) {
    const { answer, near } = Ask.reply(q, ANSWERS);
    assert.equal(answer, null, q);
    assert.equal(near.length, 0, q);
  }
});

test("every answer has a clean question that leads back to it", () => {
  for (const a of ANSWERS) if (a.q) assert.equal(Ask.find(a.q, ANSWERS)?.id, a.id, a.q);
});
