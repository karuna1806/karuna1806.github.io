/* Do the words on the page agree with the data behind it, and do its links lead somewhere? */
const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");
const root = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const text = html.replace(/<script[\s\S]*?<\/script>|<svg[\s\S]*?<\/svg>/g, " ").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
const BENCH = require("../data/bench.js");
const SEARCH = require("../data/search.js");
const SPEECH = require("../data/speech.js");
const ANSWERS = require("../data/answers.js");
const says = (t) => assert.ok(text.includes(t), `the page should say: ${t}`);

test("every id is used once and every link inside the page has a target", () => {
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  assert.deepEqual(ids.filter((id, i) => ids.indexOf(id) !== i), []);
  for (const [, id] of html.matchAll(/href="#([^"]+)"/g)) if (!/^[abh]\d+$/.test(id)) assert.ok(ids.includes(id), id);
  for (const [, id] of html.matchAll(/aria-labelledby="([^"]+)"/g)) assert.ok(ids.includes(id), id);
  for (const a of ANSWERS) if (!a.none && !["hello", "thanks"].includes(a.id)) assert.ok(ids.includes(a.at), `${a.id} points to ${a.at}`);
});

test("every file that the page asks for exists", () => {
  for (const [, file] of html.matchAll(/(?:src|href)="((?:css|js|data|img|fonts|audio)\/[^"]+)"/g)) assert.ok(fs.existsSync(path.join(root, file)), file);
});

test("the numbers about UK Caller Bench come from its results", () => {
  const n = BENCH.outcomes.map((row) => [0, 1, 2].map((o) => [...row].filter((x) => +x === o).length));
  assert.deepEqual(n[0], [0, 12, 38]);
  assert.deepEqual(n[7], [50, 0, 0]);
  says("38 wrong people booked. The other 12 callers got nothing.");
  // the birthday rule: calls that went right, and calls that went from nobody to the wrong person
  const [before, after] = [BENCH.outcomes[1], BENCH.outcomes[2]];
  const fixed = [...after].filter((x, i) => x === "0" && before[i] !== "0").length;
  const broke = [...after].filter((x, i) => x === "2" && before[i] === "1").length;
  assert.deepEqual([fixed, broke], [30, 12]);
  says("Checking the birthday fixed 30 calls and broke 12");
});

test("the numbers about the search come from its results", () => {
  const n = SEARCH.places.map((row) => [row.filter((p) => p === 1).length, row.filter((p) => p <= 5).length]);
  assert.deepEqual(n, [[18, 26], [17, 27], [23, 28], [19, 24]]);
  assert.equal(SEARCH.questions.length, 28);
  says("First for 23 of 28. In the top five for all of them.");
});

test("the numbers about British English come from its results", () => {
  const n = [0, 1, 2].map((model) => [0, 1].map((line) => [0, 1, 2].map((mark) => SPEECH.details.filter((d) => +d.marks[model][line] === mark).length)));
  assert.deepEqual(SPEECH.models, ["Gemma 4", "Whisper", "Apple Speech"]);
  assert.deepEqual(n, [[[73, 2, 10], [69, 4, 12]], [[73, 10, 2], [72, 10, 3]], [[68, 11, 6], [65, 13, 7]]]);
  says("69 right 4 spelled another way 12 misheard"); // as it opens: Gemma 4 on the phone line
  says("On the clean line Whisper and Gemma both got 73 right");
  says("My phone line cost each model between one and four of the 85");
  assert.deepEqual(n.map(([clean, phone]) => clean[0] - phone[0]), [4, 1, 3]);
  const kinds = ["name", "place", "date"].map((k) => SPEECH.details.filter((d) => d.kind === k).length);
  assert.deepEqual(kinds, [12, 60, 13]);
  says("12 names"); says("60 places"); says("13 dates");
});

test("every lamp has its recordings, its sentence and what the model wrote", () => {
  for (const d of SPEECH.details) {
    const [file, said] = SPEECH.clips[d.clip];
    assert.ok(said.includes(d.want), `${said}: ${d.want}`);
    for (const line of ["clean", "phone"]) assert.ok(fs.statSync(path.join(root, "audio", `${file}-${line}.mp3`)).size > 5000, file);
    d.marks.forEach((m, model) => [...m].forEach((mark, line) => assert.equal(mark !== "0", !!(d.wrote && d.wrote[`${model}${line}`]), `${d.want} ${model}${line}`)));
  }
});

test("each of the three projects links to its public code", () => {
  const code = { "british-english": "uk-caller-bench", "caller-bench": "uk-caller-bench", "knowledge-agent": "personal-knowledge-agent" };
  for (const [id, repository] of Object.entries(code)) {
    const project = html.slice(html.indexOf(`<article class="project" id="${id}">`), html.indexOf("</article>", html.indexOf(`<article class="project" id="${id}">`)));
    assert.ok(project.includes(`<a class="go" href="https://github.com/karuna1806/${repository}">`), id);
  }
  assert.equal(html.split('<article class="project"').length - 1, 3);
  assert.doesNotMatch(text + ANSWERS.map((a) => a.say).join(" "), /private repository|code is private/);
});

test("every lamp in the list of what I built says the same as its words", () => {
  const list = html.slice(html.indexOf('<ul class="built">'), html.indexOf("</ul>", html.indexOf('<ul class="built">')));
  const states = { on: "Live", half: "Partly live", "": "Built, not live" };
  const items = [...list.matchAll(/<li id="[\w-]+"><i class="lamp ?(\w*)"><\/i><b>[^<]+<\/b><span class="said">\. ([^<]+)\.<\/span><p>[^<]+<\/p><\/li>/g)];
  assert.equal(items.length, 10);
  assert.equal(items.length, list.split("<li").length - 1);
  for (const [, lamp, words] of items) assert.equal(words, states[lamp]);
});

test("the page and the box give no dates of work and point at nobody", () => {
  for (const words of [text, ...ANSWERS.filter((a) => a.say).map((a) => a.say)]) {
    assert.doesNotMatch(words, /\b\d{1,2}\/\d{1,2}\b/);
    assert.doesNotMatch(words, /colleague|belongs to|somebody else’s|lines of (code|instructions)/i);
  }
});

test("every tool that the question box confirms is in the list on the page", () => {
  const list = text.slice(text.indexOf("What I work with"));
  for (const a of ANSWERS.filter((a) => a.tool)) assert.ok(list.toLowerCase().includes(a.tool.toLowerCase()), a.tool);
});
