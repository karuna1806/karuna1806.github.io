/* What moves on the page. Everything can be read without it. */
(function () {
  "use strict";

  const $ = (id) => document.getElementById(id);
  const el = (tag, cls, text) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined) node.textContent = text;
    return node;
  };
  const count = (list, test) => list.reduce((n, x, i) => n + (test(x, i) ? 1 : 0), 0);

  /** Where a cord carries on from a drawn letter, in pixels inside the host. */
  function tail(strand, host) {
    const svg = strand.ownerSVGElement, view = svg.viewBox.baseVal;
    const box = svg.getBoundingClientRect(), home = host.getBoundingClientRect();
    const scale = box.width / view.width;
    const [x, y, dx, dy] = strand.dataset.hang.split(",").map(Number);
    const long = Math.hypot(dx, dy);
    return { x: box.left - home.left + (x - view.x) * scale, y: box.top - home.top + (y - view.y) * scale, leaves: { x: dx / long, y: dy / long } };
  }
  /** How thick the cord of a drawn word is, in pixels. */
  function thickness(host) {
    const word = host.querySelector(".word");
    return (word.getBoundingClientRect().width / word.viewBox.baseVal.width) * parseFloat(getComputedStyle(host).getPropertyValue("--w"));
  }
  const row = (width, c) => {
    const n = Math.floor(width / (c * 4.7));
    return Array.from({ length: n }, (_, i) => ((i + 0.5) * width) / n);
  };

  /** A row of buttons where one is chosen. Arrow keys move between them, as in any radio group. */
  function choice(group, onpick) {
    const buttons = [...group.querySelectorAll('[role="radio"]')];
    const pick = (i, focus) => {
      buttons.forEach((b, k) => {
        b.setAttribute("aria-checked", k === i);
        b.tabIndex = k === i ? 0 : -1;
      });
      if (focus) buttons[i].focus();
      onpick(i, buttons);
    };
    buttons.forEach((b, i) => {
      b.addEventListener("click", () => pick(i));
      b.addEventListener("keydown", (e) => {
        const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
        if (!step) return;
        e.preventDefault();
        pick((i + step + buttons.length) % buttons.length, true);
      });
    });
    pick(buttons.findIndex((b) => b.getAttribute("aria-checked") === "true"));
    return pick;
  }

  function lamps(box, n) {
    while (box.children.length > n) box.lastChild.remove();
    while (box.children.length < n) box.append(el("i", "lamp"));
    return [...box.children];
  }
  /** Change lamps one after another, so that the eye can follow. */
  function set(list, state) {
    list.forEach((lamp, i) => {
      lamp.style.setProperty("--wait", `${Math.min(i * 7, 420)}ms`);
      lamp.className = `lamp ${state(i)}`.trim();
    });
  }

  /* ---------- the name at the top ---------- */

  function exchange() {
    const host = $("exchange"), heard = $("heard"), verdict = $("verdict"), who = $("who");
    const input = $("spell"), pause = $("pause"), say = $("say"), by = $("voice");
    const from = { "en-GB": "a British", "en-IE": "an Irish", "en-AU": "an Australian", "en-ZA": "a South African", "en-US": "an American", "en-IN": "an Indian" };

    const strands = [...host.querySelectorAll(".word .cord")];
    const board = new Board(host, {
      thick: () => thickness(host),
      sockets: row,
      cords: strands.map((strand) => ({ id: strand.classList[1], end: () => tail(strand, host) })),
    });

    /** Write the words, colour the parts that match, and send each cord to its part. */
    function show(text, says) {
      const m = Names.match(text);
      heard.replaceChildren();
      if (!text.trim()) heard.append(el("span", "nothing", "nothing at all"));
      const spans = [];
      let at = 0;
      // If it is somebody else’s name, one part that happens to fit means nothing.
      for (const p of m.verdict === "no" ? [] : m.parts.filter((p) => p.found)) {
        if (p.from > at) heard.append(text.slice(at, p.from));
        const part = text.slice(p.from, p.to), word = part.trimEnd();
        const span = el("span", `p ${p.id}`, word);
        heard.append(span, part.slice(word.length));
        spans.push([p.id, span]);
        at = p.to;
      }
      if (at < text.length) heard.append(text.slice(at));
      heard.style.fontSize = "";
      const wide = heard.scrollWidth / heard.clientWidth;
      if (wide > 1) heard.style.fontSize = `${Math.floor(parseFloat(getComputedStyle(heard).fontSize) / wide)}px`;
      verdict.textContent = says(m);
      current = { m, spans };
      if (arrived) connect();
    }

    let current = null, arrived = false;
    /** Which socket each part belongs in: the nearest one above it that is still free. */
    function wanted() {
      const home = host.getBoundingClientRect(), taken = [], goes = {};
      for (const [id, span] of current.spans) {
        const box = span.getBoundingClientRect();
        const i = board.nearest(box.left - home.left + box.width / 2, taken);
        for (let k = 0; k <= i; k++) taken.push(k); // the next part has to go further right
        goes[id] = i < 0 ? null : i;
      }
      return goes;
    }
    function connect(gap = 70) {
      if (!current || !board.box) return;
      const goes = wanted();
      host.classList.remove("through");
      board.cords.forEach((cord, k) => {
        cord.onclick = () => host.classList.toggle("through", current.m.verdict === "yes" && board.cords.every((c) => !c.moves.length));
        cord.go(goes[cord.id] ?? null, k * gap);
      });
      if (stillness.matches) host.classList.toggle("through", current.m.verdict === "yes");
    }
    /** Put the cords straight where they belong, without the journey. */
    function place() {
      const goes = wanted();
      for (const cord of board.cords) {
        board.light(cord.socket, false);
        cord.socket = goes[cord.id] ?? null;
        cord.reset();
        board.light(cord.socket, true);
      }
      host.classList.toggle("through", current.m.verdict === "yes");
    }
    host.addEventListener("measured", () => { if (current && arrived) place(); });

    // The answers people should see first, then all the others.
    const first = ["Carol Nanithi Silamathu", "Karen", "Kiru Nanufi Sillamazu", "Karina Nisi, Samiru", "", "Keru Nanati Slamifu", "Karen Anna Visalamazu", "Karu Nanithi Silama 2", "Karina Nithi, Selamiro", "Karuna Nisi-Shalomusu"];
    const seen = new Set(), queue = [];
    for (const text of [...first, ...HEARD.map((h) => h.text)]) {
      if (!seen.has(text)) queue.push(HEARD.find((h) => h.text === text));
      seen.add(text);
    }
    let turn = 0;
    const said = (m) => m.verdict === "yes" ? "All four parts still sound right. A careful agent would read it back before booking."
      : m.verdict === "maybe" ? "Only part of it sounds right. The agent should ask again."
      : "It wrote nothing. The agent should ask again.";
    function next() {
      turn = (turn + 1) % queue.length;
      by.textContent = "";
      tell(queue[turn]);
    }
    function tell(h) {
      who.textContent = `What ${h.model} heard from ${from[h.voice]} voice on a ${h.line === "phone" ? "phone line" : "clean line"}`;
      show(h.text, said);
    }

    /* Three parts of the page can stop the show: the button, the visitor typing, and scrolling away. */
    let playing = !stillness.matches, visible = true, timer = 0;
    const keep = () => {
      clearInterval(timer);
      verdict.setAttribute("aria-live", playing ? "off" : "polite");
      pause.textContent = playing ? "Stop changing" : "Keep changing";
      if (playing && visible && !document.hidden) timer = setInterval(next, 5200);
    };
    const stop = () => { playing = false; keep(); };
    pause.addEventListener("click", () => { playing = !playing; if (playing) next(); keep(); });
    $("next").addEventListener("click", () => { stop(); next(); });
    document.addEventListener("visibilitychange", keep);
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; keep(); }).observe($("heard"));

    /* My name, said by a voice that is already on the visitor’s own device. Voices that would send
       it to a server are left out, and without any voice there is no button. */
    const speech = window.speechSynthesis;
    const PLAIN = ["Daniel", "Moira", "Karen", "Tessa", "Samantha", "Rishi"]; // the rest of a Mac’s voices are half of them jokes
    const voices = () => speech.getVoices().filter((v) => v.localService && /^en/i.test(v.lang));
    const pick = (accent) => {
      const all = voices(), spoken = (v) => v.lang.replace("_", "-");
      const good = (list) => list.find((v) => PLAIN.some((n) => v.name.startsWith(n))) || list.find((v) => v.default) || list[0];
      return good(all.filter((v) => spoken(v) === accent)) || good(all.filter((v) => spoken(v) === "en-GB")) || good(all);
    };
    let words = null; // kept here, or some browsers forget it halfway through
    say.addEventListener("click", () => {
      stop();
      const voice = pick(queue[turn].voice), accent = voice && from[voice.lang.replace("_", "-")];
      if (!voice) { by.textContent = "This device has no English voice."; return; }
      words = new SpeechSynthesisUtterance("Karunanithi Sellamuthu");
      Object.assign(words, { voice, lang: voice.lang, rate: 0.85 });
      words.onend = () => { by.textContent = `That was ${accent ? `${accent} voice` : "a voice"} on your own device.`; };
      words.onerror = (e) => { if (e.error !== "canceled" && e.error !== "interrupted") by.textContent = "Your device would not say it."; };
      by.textContent = "";
      speech.cancel();
      speech.speak(words);
    });
    if (speech) {
      const look = () => { say.hidden = !voices().length; };
      look();
      if (speech.addEventListener) speech.addEventListener("voiceschanged", look);
    }

    const typed = (m) => {
      if (m.exact) return "Every letter right. None of the 64 managed that.";
      if (m.verdict === "yes") return "All four parts sound right, so you would get through to me.";
      if (m.verdict === "maybe") return "Part of it sounds like me. I would ask you to say it again.";
      return "That sounds like somebody else. I would ask, and not guess.";
    };
    let wait = 0;
    const read = () => {
      if (!input.value.trim()) return;
      stop();
      by.textContent = "";
      who.textContent = "What you typed";
      show(input.value.trim(), typed);
    };
    input.addEventListener("focus", stop);
    input.addEventListener("input", () => { clearTimeout(wait); wait = setTimeout(read, 180); });
    $("try").addEventListener("submit", (e) => { e.preventDefault(); clearTimeout(wait); read(); });

    $("controls").hidden = false;
    $("try").hidden = false;
    // On arrival the cords hang loose, and then plug themselves in one after another.
    show(queue[0].text, said);
    document.fonts.ready.then(() => {
      setTimeout(() => {
        arrived = true;
        if (stillness.matches) place();
        else connect(190);
        keep();
      }, stillness.matches ? 0 : 450);
    });
  }

  /* ---------- the wrong model ---------- */

  function swap() {
    const host = $("patch"), box = $("swap-lamps"), says = $("swap-says");
    const labels = host.querySelectorAll(".models span");
    const board = new Board(host, {
      thick: () => (host.clientWidth < 460 ? 7 : 9),
      sockets: (width) => [1 / 8, 3 / 8, 5 / 8, 7 / 8].map((t) => t * width),
      cords: [{ id: "sella", at: 0.25 }, { id: "karuna", at: 0.75 }].map(({ id, at }) => ({
        id,
        end: () => ({ x: host.clientWidth * at, y: host.querySelector(".drop").offsetTop, leaves: { x: 0, y: 1 } }),
      })),
    });
    const [phone, whatsapp] = board.cords;
    const settle = () => {
      for (const [cord, i] of [[phone, 0], [whatsapp, goes]]) { cord.socket = i; cord.reset(); board.light(i, true); }
    };
    /* Which of the 16 tests watch each part of the story: one for the name of a model, nine for
       LiteLLM and six for what happens when a model fails. */
    const TESTS = [
      "a model’s name is sent just as it was typed",
      "LiteLLM is only used when it has both an address and a key", "LiteLLM answers with its own default when no model is named",
      "a quick model answers without thinking first", "a second quick model does the same", "and a third",
      "a model that has to think is left alone", "a second one is left alone too", "another company’s model is left alone", "and so is one from a third company",
      "when a model fails the default answers, and the next message tries the model again", "when the default fails as well, nobody hides it",
      "on another service, that service’s own default steps in", "all of this works without LiteLLM too",
      "the name of a voice model in a chat is swapped without a fuss", "a default that fails is not asked the same thing twice",
    ];
    const STATES = [
      { goes: 1, lit: () => false, label: "16 dark lamps, one for each test I wrote later.",
        says: ["We had set one model, and another one answered.", "The settings still showed the first one, and nothing said otherwise."] },
      { goes: 2, lit: () => true, label: "16 lamps, all lit, one for each test that went out with the change.",
        says: ["Booked, once on each of two models.", "It was the same test conversation that had failed for days."] },
      { goes: 1, out: 2, lit: (k) => k > 9, label: "16 lamps, 6 of them lit, for the tests of what happens when a model fails.",
        says: ["The default model answers the same turn.", "The patient still gets a reply, and the log says what happened. Six of the tests watch this."] },
      { goes: 3, lit: (k) => k > 0 && k < 10, label: "16 lamps, 9 of them lit, for the tests of LiteLLM.",
        says: ["Any model, by its name.", "The same fallback holds behind it. Nine of the tests watch this."] },
    ];
    const all = lamps(box, TESTS.length);
    let goes = 1, ready = false, state = STATES[0];
    const tell = () => says.replaceChildren(el("b", "", state.says[0]), ` ${state.says[1]}`);
    host.addEventListener("measured", () => { if (ready) settle(); });
    choice($("swap").querySelector(".keys"), (i) => {
      state = STATES[i];
      goes = state.goes;
      if (ready) whatsapp.go(goes);
      labels.forEach((l, k) => l.classList.toggle("out", k === state.out));
      board.sockets.forEach((g, k) => g.classList.toggle("out", k === state.out));
      set(all, (k) => (state.lit(k) ? "on" : ""));
      box.setAttribute("aria-label", state.label);
      tell();
    });
    look(all, (k) => ["This test checks", `that ${TESTS[k]}.`], says, tell);
    settle();
    ready = true;
  }

  /* ---------- the reports ---------- */

  function flaps() {
    const all = [...document.querySelectorAll(".flap")], button = $("drop-all");
    const down = (f) => f.getAttribute("aria-pressed") === "true";
    const put = (f, on) => {
      f.setAttribute("aria-pressed", on);
      button.textContent = all.every(down) ? "Put them back" : "Drop them all";
    };
    all.forEach((f) => f.addEventListener("click", () => put(f, !down(f))));
    button.addEventListener("click", () => {
      const on = !all.every(down);
      all.filter((f) => down(f) !== on).forEach((f, i) => setTimeout(put, stillness.matches ? 0 : i * 130, f, on));
    });
    button.hidden = false;
    // The first one falls by itself, so that nobody has to guess that they move.
    const watch = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      watch.disconnect();
      setTimeout(() => { if (!all.some(down)) put(all[0], true); }, stillness.matches ? 0 : 700);
    }, { threshold: 0.9 });
    watch.observe(all[0]);
  }

  /* ---------- the practice systems ---------- */

  function systems() {
    const host = $("plugs"), kinds = [...$("kinds").children];
    const board = new Board(host, {
      thick: () => (host.clientWidth < 460 ? 7 : 9),
      sockets: (width) => [1 / 6, 3 / 6, 5 / 6].map((t) => t * width),
      cords: [{ id: "karuna", end: () => ({ x: host.clientWidth / 2, y: host.querySelector(".drop").offsetTop, leaves: { x: 0, y: 1 } }) }],
    });
    const [cord] = board.cords;
    let goes = 0, ready = false;
    const settle = () => { cord.socket = goes; cord.reset(); board.light(goes, true); };
    host.addEventListener("measured", () => { if (ready) settle(); });
    choice(host.querySelector(".ports"), (i) => {
      goes = i;
      kinds.forEach((k, n) => k.classList.toggle("shown", n === i));
      if (ready) cord.go(i);
    });
    settle();
    ready = true;
  }

  /* ---------- British English ---------- */

  function speech() {
    const says = $("speech-says"), { models, clips, details } = SPEECH;
    const LINES = ["clean", "phone"];
    const all = details.map((d) => {
      const lamp = el("button", "lamp");
      lamp.type = "button";
      $(`lamps-${d.kind}`).append(lamp);
      return lamp;
    });
    // It opens on a mistake that says it all: Southwark, written as Sudbury.
    let model = 0, line = 1, on = details.findIndex((d) => d.want === "Southwark"), started = false;
    const mark = (k) => +details[k].marks[model][line];
    const wrote = (k) => details[k].wrote[`${model}${line}`];

    /* One player for all of them. The two copies of a recording are cut at the same moment, so
       changing the line in the middle carries on from the same word. */
    const player = new Audio(), run = el("i");
    player.preload = "none";
    const file = () => `audio/${clips[details[on].clip][0]}-${LINES[line]}.mp3`;
    function play(at = 0) {
      player.src = file();
      if (at) player.addEventListener("loadedmetadata", () => { player.currentTime = at; }, { once: true });
      player.play().catch((e) => { if (e.name !== "AbortError") says.append(el("p", "", "The recording did not load.")); });
    }
    const track = () => {
      run.style.scale = `${player.duration ? player.currentTime / player.duration : 0} 1`;
      if (!player.paused) requestAnimationFrame(track);
    };
    const sounding = (yes) => () => {
      all.forEach((lamp, k) => lamp.classList.toggle("playing", yes && k === on));
      track();
    };
    player.addEventListener("play", sounding(true));
    player.addEventListener("pause", sounding(false));
    player.addEventListener("ended", sounding(false));

    const where = () => (line ? "On the phone line" : "On the clean line");
    function tell() {
      const n = [0, 1, 2].map((m) => count(details, (_, k) => mark(k) === m));
      $("n-right").textContent = `${n[0]} right`;
      $("n-near").textContent = `${n[1]} spelled another way`;
      $("n-wrong").textContent = `${n[2]} misheard`;
      const { want, clip } = details[on], said = clips[clip][1], at = said.indexOf(want);
      const read = el("p", "read"), result = el("p", "result"), bar = el("p", "bar-of-sound");
      read.append("“", said.slice(0, at), el("b", "", want), said.slice(at + want.length), "”");
      if (mark(on)) result.append(`${where()} ${models[model]} wrote `, el("b", mark(on) === 2 ? "misheard" : "near", wrote(on)), ".");
      else result.append(`${where()} ${models[model]} got it right.`);
      bar.append(run);
      says.replaceChildren(read, result, bar);
    }
    function show() {
      set(all, (k) => ["on", "near", "wrong"][mark(k)] + (k === on ? " seen" : ""));
      all.forEach((lamp, k) => {
        lamp.tabIndex = k === on ? 0 : -1;
        lamp.setAttribute("aria-label", `${details[k].want}, ${mark(k) ? `written as ${wrote(k)}` : "right"}`);
      });
      tell();
    }
    function hear(k) {
      on = k;
      started = true;
      show();
      play();
    }
    all.forEach((lamp, k) => lamp.addEventListener("click", () => hear(k)));
    $("speech-lamps").addEventListener("keydown", (e) => {
      const k = all.indexOf(e.target);
      if (k < 0 || !/^Arrow/.test(e.key)) return;
      e.preventDefault();
      let to = k + ({ ArrowRight: 1, ArrowLeft: -1 }[e.key] || 0);
      if (to === k) {
        // the nearest lamp in the next row, up or down
        const here = all[k].getBoundingClientRect(), way = e.key === "ArrowDown" ? 1 : -1;
        const far = all.map((l, i) => { const b = l.getBoundingClientRect(); return [(b.top - here.top) * way, Math.abs(b.left - here.left), i]; }).filter((x) => x[0] > 4);
        if (!far.length) return;
        const row = Math.min(...far.map((x) => x[0]));
        to = far.filter((x) => x[0] < row + 4).sort((a, b) => a[1] - b[1])[0][2];
      }
      if (!all[to]) return;
      all[k].tabIndex = -1;
      all[to].tabIndex = 0;
      all[to].focus();
    });
    $("play-wrong").addEventListener("click", () => {
      const wrong = all.map((_, k) => k).filter((k) => mark(k) === 2);
      hear(!started && mark(on) === 2 ? on : wrong.find((k) => k > on) ?? wrong[0]);
    });
    const change = (doing) => {
      const at = player.paused ? 0 : player.currentTime;
      doing();
      show();
      if (at) play(at);
    };
    choice($("pick-model"), (i) => { model = i; show(); });
    choice($("pick-line"), (i) => { if (i !== line) change(() => { line = i; }); });
  }

  /* ---------- the caller bench ---------- */

  function callers() {
    const box = $("caller-lamps"), says = $("caller-says"), all = lamps(box, 50);
    const WORDS = ["", " nobody", " wrong"];
    const TELL = [
      ["38 wrong people booked.", "The other 12 callers got nothing."],
      ["Still 38 wrong people booked.", "The misheard name already fits the wrong person, so sound is no help."],
      ["30 right, 20 wrong.", "Thirty calls are fixed. Twelve got worse, because the birthday was misheard."],
      ["No wrong bookings.", "But 20 callers hang up with nothing."],
      ["38 right.", "After “no, not Nia” the only one left is Mia. The other 12 still get nothing."],
      ["All 50 right.", "Any two of the three details are enough."],
      ["All 50 right.", "This rule is for a real language model, which had copied a postcode wrongly."],
      ["All 50 right.", "This one too. The model had told a caller “you’re booked in” when nothing was."],
    ];
    let version = 0;
    const tell = () => says.replaceChildren(el("b", "", TELL[version][0]), ` ${TELL[version][1]}`);
    choice($("rules"), (i, buttons) => {
      version = i;
      const row = BENCH.outcomes[i];
      buttons.forEach((b, k) => b.parentNode.classList.toggle("in", k <= i));
      set(all, (k) => ["on", "", "wrong"][row[k]]);
      const n = [0, 1, 2].map((o) => count([...row], (x) => +x === o));
      box.setAttribute("aria-label", `50 lamps, one for each caller. Version ${i + 1}: ${n[0]} right, ${n[2]} wrong person, ${n[1]} nobody.`);
      tell();
    });
    look(all, (k) => {
      const [name, twin] = BENCH.callers[k], got = +BENCH.outcomes[version][k];
      return [`${name} rang.`, got === 0 ? "The right person is in the diary." : got === 1 ? "Nobody was booked." : `The agent booked ${name === twin ? "somebody else with the same name" : twin}.`];
    }, says, tell);
  }

  /* ---------- the search ---------- */

  function recall() {
    const box = $("recall-lamps"), says = $("recall-says"), all = lamps(box, 28);
    const nth = (n) => n + (n % 100 > 10 && n % 100 < 14 ? "th" : { 1: "st", 2: "nd", 3: "rd" }[n % 10] || "th");
    let way = 0;
    const numbers = () => {
      const row = SEARCH.places[way];
      return [count(row, (p) => p === 1), count(row, (p) => p <= 5)];
    };
    const tell = () => {
      const [first, five] = numbers();
      says.replaceChildren(el("b", "", `First for ${first} of 28.`), five === 28 ? " In the top five for all of them." : ` In the top five for ${five}.`);
    };
    choice($("ways"), (i, buttons) => {
      way = i;
      buttons.forEach((b, k) => b.parentNode.classList.toggle("in", k <= i));
      set(all, (k) => (SEARCH.places[i][k] === 1 ? "on" : SEARCH.places[i][k] <= 5 ? "near" : ""));
      const [first, five] = numbers();
      box.setAttribute("aria-label", `28 lamps, one for each question. ${first} have the right passage first, and ${five} have it in the top five.`);
      tell();
    });
    look(all, (k) => [`“${SEARCH.questions[k]}”`, `The right passage came ${nth(SEARCH.places[way][k])}.`], says, tell);
  }

  /** Point at a lamp, or tap it, to read about that one. */
  function look(all, about, says, back) {
    const box = all[0].parentNode;
    let on = null;
    const show = (e) => {
      const lamp = e.target.closest(".lamp");
      if (!lamp || lamp === on) return;
      leave(false);
      on = lamp;
      on.classList.add("seen");
      const [who, what] = about(all.indexOf(lamp));
      says.replaceChildren(el("b", "", who), ` ${what}`);
    };
    const leave = (tell = true) => {
      if (on) on.classList.remove("seen");
      on = null;
      if (tell) back();
    };
    box.addEventListener("pointerover", (e) => { if (e.pointerType === "mouse") show(e); });
    box.addEventListener("click", show);
    box.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse") leave(); });
  }

  /* ---------- the question box ---------- */

  function ask() {
    const form = $("ask-form"), input = $("question"), out = $("answer");
    const link = (text, href) => { const a = el("a", "", text); a.href = href; return a; };
    const button = (text, press) => {
      const li = el("li"), b = el("button", "", text);
      b.type = "button";
      b.addEventListener("click", press);
      li.append(b);
      return li;
    };
    const write = "mailto:karunanithisellamuthu@gmail.com";

    const show = (hit, near = []) => {
      const card = el("div", hit ? "found" : "none"), line = el("p", "from");
      if (hit) {
        card.append(el("p", "", hit.say));
        if (hit.at) {
          const place = link(hit.from, `#${hit.at}`);
          place.addEventListener("click", () => mark(hit.at));
          line.append("From ", place, " on this page.");
        }
      } else if (near.length) {
        card.append(el("p", "", near.length > 1 ? "I’m not sure what you meant, so I won’t guess. Is it one of these?" : "I’m not sure what you meant, so I won’t guess. Is it this?"));
        const list = el("ul", "tries");
        for (const a of near) list.append(button(a.q, () => { input.value = a.q; show(a).focus({ preventScroll: true }); }));
        card.append(list);
        line.append("If not, ", link("ask me directly", write), ".");
      } else {
        card.append(el("p", "", "I haven’t written an answer to that one, so I won’t guess. Ask me directly and I will tell you."));
        line.append(link("karunanithisellamuthu@gmail.com", write));
      }
      if (line.childNodes.length) card.append(line);
      card.tabIndex = -1;
      out.replaceChildren(card);
      return card;
    };
    const answer = () => {
      const q = input.value.trim();
      if (!q) { input.focus(); return; }
      const { answer: hit, near } = Ask.reply(q, ANSWERS);
      show(hit, near);
    };
    form.addEventListener("submit", (e) => { e.preventDefault(); answer(); });
    for (const q of ["What did you do with LiteLLM?", "Which practice systems have you worked with?", "How do you test an agent?", "What salary do you want?"])
      $("tries").append(button(q, () => { input.value = q; answer(); }));
    $("ask").hidden = false;
  }

  /* ---------- hello ---------- */

  function hello() {
    const host = $("hello"), mail = $("mail"), strand = host.querySelector(".word .cord");
    const board = new Board(host, { thick: () => thickness(host), sockets: row, cords: [{ id: "hello", end: () => tail(strand, host), free: 11 }] });
    const [cord] = board.cords;
    const spot = () => {
      const box = mail.getBoundingClientRect(), home = host.getBoundingClientRect();
      return board.nearest(box.left - home.left + Math.min(box.width, board.box.width) / 2);
    };
    const connect = () => { if (cord.socket === null) cord.go(spot()); };
    host.addEventListener("measured", () => {
      if (cord.socket === null) return;
      cord.socket = spot();
      cord.reset();
      board.light(cord.socket, true);
    });
    // It hangs loose until somebody reaches for the address. A finger cannot hover, so there it
    // goes in as soon as it is on the screen.
    mail.addEventListener("pointerenter", connect);
    mail.addEventListener("focus", connect);
    if (matchMedia("(hover: none)").matches)
      new IntersectionObserver(([e]) => { if (e.isIntersecting) setTimeout(connect, 500); }, { threshold: 1 }).observe(mail);

    const copy = $("copy"), label = copy.textContent;
    copy.addEventListener("click", async () => {
      try { await navigator.clipboard.writeText(mail.textContent); copy.textContent = "Copied"; connect(); }
      catch { copy.textContent = "Please copy it by hand"; }
      setTimeout(() => { copy.textContent = label; }, 2500);
    });
    if (navigator.clipboard) $("copy-place").hidden = false;
  }

  function mark(id) {
    for (const m of document.querySelectorAll(".marked")) m.classList.remove("marked");
    const target = $(id);
    if (!target) return;
    target.classList.add("marked");
    setTimeout(() => target.classList.remove("marked"), 6000);
  }

  for (const start of [exchange, swap, flaps, systems, speech, callers, recall, ask, hello]) {
    try { start(); } catch (e) { console.error(start.name, e); }
  }
})();
