/* The question box. There is no language model here, only word matching:

   1. Both the question and the answers are cut down to word stems, without the small words.
   2. A word that few answers share says more than a word that many share, so it counts for more.
      A word that no answer has counts most of all, and it counts against every answer.
   3. An answer has to cover enough of the question, and fit it clearly better than the next one.
      If two fit about equally well, the box asks what was meant. If none fits, or if the question
      is about something that the page leaves out, it says so. */
(function (root) {
  "use strict";

  const SMALL = new Set(("a an the is are was were be been being am do does did doing done have has had having i me my mine you your yours yourself u ur he his him karuna it its " +
    "that this these those there here of to in on at for from with by as and or but if so than then too very just any some ever can could would should will shall may might must " +
    "please tell about give us we our more much get got let also really actually kind sort type thing things something anything hi hello hey thanks thank ok okay know knows " +
    "use used using what wat wats which how s re ve m ll d t dont im youre whats one ones other into out up all not no yes like now currently today " +
    "stuff approach deal handle handled handling difference suit open go goes going went make makes making made take takes come see want wants need needs looking " +
    "involve involved familiar comfortable knowledge sir mate pls plz etc quick quickly question ask answer answers wondering wonder curious interested happy able well " +
    "even ever still yet already though although however instead else maybe perhaps quite rather pretty such same different various certain sure each every per whole lot lots bit " +
    "ordinary normal normally usual usually regular generally basically exactly honestly someone somebody anyone anybody everyone guys guy folks moment recently lately " +
    "think thinks thought guess suppose feel seem seems see kinda gonna wanna gotta let lets proper properly particular particularly possible possibly must talking speaking through").split(" "));

  // On a phone the apostrophe often goes missing: "youve", "doesnt". And "can't" is "can" to the box.
  const BARE = [
    [/\b(i|you|we|they)ve\b/g, "$1've"], [/\b(you|they)re\b/g, "$1're"], [/\b(what|that|how|where|who|it)s\b(?! ?app)/g, "$1's"],
    [/\b(do|does|did|is|are|was|were|has|have|had|ca|wo|could|would|should)nt\b/g, "$1n't"], [/\bcan't\b/g, "can"], [/\bwon't\b/g, "will"],
  ];

  // Different ways of writing the same thing.
  const SAME = [
    [/\br (u|you)\b/g, "are you"], [/\bu r\b/g, "you are"],
    [/\bwhats ?app\b/g, "whatsapp"], [/\bci ?\/? ?cd\b/g, "cicd"], [/\bfull ?-?stack\b/g, "fullstack"], [/\bback ?-?end\b/g, "backend"],
    [/\bfront ?-?end\b/g, "frontend"], [/\bopen ?-?sourced?\b/g, "opensource"], [/\bscikit ?-?learn\b|\bsklearn\b/g, "scikitlearn"],
    [/\bspring ?boot\b/g, "springboot"], [/\bmachine learning\b|\bml\b/g, "machinelearning"], [/\bllms?\b|\blarge language models?\b|\blanguage models?\b/g, "llm"],
    [/\bpostgres(ql)?\b|\bpostgre\b/g, "postgresql"], [/\bhand(ing|ed)?[ -]?(over|off)\b/g, "handover"], [/\breal[ -]?time\b/g, "realtime"],
    [/\bmasters?( degree)?\b|\bmsc\b|\bm\.sc\b/g, "msc"], [/\bspeech[ -]to[ -]text\b/g, "stt"], [/\btext[ -]to[ -]speech\b/g, "tts"], [/\bre-?rank(er|ing|ed)?\b/g, "rerank"],
    [/\bgit ?hub\b/g, "github"], [/\bgit ?lab\b/g, "gitlab"], [/\blinked ?in\b/g, "linkedin"], [/\be-?mail\b/g, "email"], [/\bk8s\b/g, "kubernetes"], [/\bself[ -]host(ed|ing)?\b/g, "selfhost"],
    [/\bsurger(y|ies)\b/g, "practice"], [/\bside[ -]projects?\b/g, "sideproject"], [/\bfine[ -]?tun(e|ed|ing)\b/g, "finetune"], [/\bon[ -]?site\b/g, "onsite"], [/\bbachelor'?s?\b/g, "bachelor"], [/\bpeople\b|\bpersons?\b|\bhumans?\b/g, "person"],
    [/\bcompanies\b/g, "company"], [/\bjavascript\b|\bjs\b/g, "javascript"], [/\bjob titles?\b/g, "jobtitle"],
    [/\b(does|do|did) ?(not|n't) (actually |really )?know\b/g, "dontknow"], [/\bgolang\b|\b(know|use|used|write|in|with) go\b(?! (to|back|for|on|and|with|into))/g, "golang"],
    [/\bcore ?cognitics\b/g, "corecognitics"], [/\b(uk )?caller ?bench\b/g, "callerbench"], [/\b(personal )?knowledge (agent|assistant)\b/g, "knowledgeagent"],
    [/\bhow did (you|he|karuna) (get|land|find|secure)(?= (the|your|this|that|an?|his)( \w+)? (job|role|internship|position|offer)\b)/g, "gothired"],
    [/\bwrong (person|patient|caller|name)s?\b/g, "wrongperson"], [/\bright (person|patient|caller)s?\b/g, "rightperson"],
    [/\bprogramm?ing languages?\b|\bcoding languages?\b/g, "codinglanguage"], [/\blanguages? (do|can|did) (you|he) (code|program|write)( in)?\b/g, "codinglanguage"],
    [/\bspeech recogni[sz]\w+\b|\btranscri\w+\b|\basr\b/g, "stt"], [/\bnotice peri?o?i?d\b/g, "noticeperiod"], [/\bsuccess rates?\b/g, "successrate"],
    [/\b(free|spare|own) time\b|\b(outside|after) (of )?work\b/g, "freetime"], [/\bcheck[ -]?ups?\b/g, "checkup"], [/\bthird[ -]party\b/g, "thirdparty"],
    [/\bare (you|u) (\w+ )?(looking for|after|seeking|searching for|hoping for)\b|\b(do|would|did) (you|u) (\w+ )?(want|like|love|prefer)\b|\bwould suit you\b/g, "youwant"],
    [/\bwhere (do|does|are|is) (you|he|karuna) (currently |now )?(work|working|employed)\b|\bwho (do|does) (you|he|karuna) (currently |now )?work for\b/g, "currentjob"],
    [/\b(where|who) (have|has|had|did) (you|he|karuna) (ever |previously )?work(ed)?\b( for| at)?/g, "whereworked"], [/\b5 years\b/g, "five years"],
    [/\bexp\b/g, "experience"], [/\byrs?\b/g, "years"], [/\bappts?\b/g, "appointment"], [/\bdevs?\b/g, "developer"], [/\bgen(erative)? ?ai\b/g, "genai"], [/\bresum[eé]s?\b/g, "cv"],
    [/\bcustomers?\b|\bclients?\b/g, "client"], [/\bchat ?bots?\b|\bbots?\b|\brobots?\b/g, "bot"], [/\bboss(es)?\b|\bmanagers?\b/g, "manager"], [/\bfirm\b|\bemployer\b|\borgani[sz]ation\b/g, "company"],
    [/\bwhat (did|do|does) (you|he|karuna) use ([\w ]+?) for\b/g, "$3 usedfor"], [/\bdentally\b/g, "dentallypms"], [/\bhs ?one\b|\bhenry schein( one)?\b/g, "hsone"], [/\bclinics?\b/g, "clinic"], [/\bseperate/g, "separate"], [/\bacurate/g, "accurate"],
    [/\bdata ?bases?\b/g, "database"], [/\bweb ?(site|page)s?\b|\b(this|the) (site|page)\b/g, "website"], [/\bwfh\b|\bwork(ing)? from home\b|\bremotely\b/g, "remote"], [/\bqa\b/g, "quality"], [/\buni\b/g, "university"], [/\bdbs?\b/g, "database"], [/\bsalar(y|ies)\b|\bwages?\b/g, "salary"], [/\bfavou?rite\b/g, "favourite"],
  ];

  const stem = (w) => {
    if (w.length < 5 || /\d/.test(w)) return w.length > 3 && /[^s]s$/.test(w) ? w.slice(0, -1) : w;
    w = w.replace(/(abilit(y|ies)|ibilit(y|ies)|able|ible|ably)$/, "") || w;
    const cut = w.replace(/(isations?|izations?|ations?|ating|ated|ators?|ates?)$/, "").replace(/ies$/, "y");
    if (cut !== w && cut.length >= 4) return cut.replace(/[ey]$/, "");
    const short = w.replace(/(ments?|ness|ings?|ers?|ed|es|ly|s)$/, "");
    const base = short.length >= 3 ? short : w;
    return base.replace(/([bdgmnprt])\1$/, "$1").replace(/[ey]$/, "") || w;
  };

  /** A question as plain lower-case words, with the spellings above made equal. */
  const plain = (text) => {
    let t = ` ${text.toLowerCase().replace(/[’‘`]/g, "'")} `;
    for (const [from, to] of [...BARE, ...SAME]) t = t.replace(from, to);
    return t.replace(/'(s|re|ve|m|ll|d)\b/g, "").replace(/n't\b/g, "").replace(/[^a-z0-9%+#]+/g, " ").trim();
  };
  const words = (text) => [...new Set(plain(text).split(" ").filter((w) => w && !SMALL.has(w)).map(stem))];

  /** Two letters next to each other the wrong way round, as in "mnay". */
  const swapped = (a, b) => {
    if (a.length !== b.length || a.length < 4 || a[0] !== b[0]) return false;
    const i = [...a].findIndex((c, k) => c !== b[k]);
    return i > 0 && a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2);
  };

  /** Off by one letter, for words long enough that this is a slip of the finger. */
  const slip = (a, b) => {
    if (swapped(a, b)) return true;
    if (Math.max(a.length, b.length) < 6 || Math.min(a.length, b.length) < 5 || Math.abs(a.length - b.length) > 1 || a[0] !== b[0]) return false;
    let i = 0, j = 0, off = 0;
    while (i < a.length && j < b.length) {
      if (a[i] === b[j]) { i++; j++; continue; }
      if (++off > 1) return false;
      if (a.length === b.length && a[i] === b[j + 1] && a[i + 1] === b[j]) { i += 2; j += 2; }
      else if (a.length > b.length) i++;
      else if (a.length < b.length) j++;
      else { i++; j++; }
    }
    return off + (a.length - i) + (b.length - j) <= 1;
  };

  // Chosen by hiding one of the phrases in data/asked.js at a time and asking it as a question.
  const ENOUGH = 0.6; // it answers if the best one scores this much,
  const LEAD = 0.08; // and is this far ahead of the next.
  const NEARLY = 0.34; // Otherwise it asks what was meant, if something scores this much.
  const PLAIN = 2; // The same words as a known question are enough, unless they are as plain as "work".
  const cache = new WeakMap();

  function index(answers) {
    if (cache.has(answers)) return cache.get(answers);
    const list = answers.map((a) => {
      const asked = a.ask.map((p) => ({ plain: plain(p), words: words(p) }));
      const weight = new Map(); // how much each word says about this answer, from 0 to 1
      if (!a.tool && !a.none) for (const w of words(a.say)) weight.set(w, 0.45);
      const times = new Map();
      for (const p of asked) for (const w of p.words) times.set(w, (times.get(w) || 0) + 1);
      for (const [w, k] of times) weight.set(w, 0.7 + (0.3 * k) / (k + 1));
      return { a, asked, has: weight };
    });
    // Twenty tools share the words "skills" and "experience". That must not make the words worth less.
    const spread = new Map();
    for (const x of list) if (!x.a.tool && !x.a.exact) for (const w of x.has.keys()) spread.set(w, (spread.get(w) || 0) + 1);
    for (const x of list) if (x.a.tool) for (const w of x.has.keys()) if (!spread.has(w)) spread.set(w, 1);
    const n = list.length;
    const weight = (w) => Math.log((n + 1) / ((spread.get(w) || 0) + 0.6));
    const made = { list, spread, weight };
    cache.set(answers, made);
    return made;
  }

  /** How alike two sets of words are: 0 for nothing in common, 1 for the same words. */
  const alike = (a, b, weight) => {
    const sum = (list) => list.reduce((s, w) => s + weight(w), 0);
    const all = sum(a) + sum(b);
    return all ? (2 * sum(a.filter((w) => b.includes(w)))) / all : 0;
  };

  /** Every answer with how well it fits the question, the best one first. */
  function rank(question, answers) {
    const { list, spread, weight } = index(answers);
    const asked = plain(question), all = asked.split(" ");
    const after = asked.replace(/^(hi|hiya|hello|hey|dear|good (morning|afternoon|evening))( there)?( karuna)? (?=\w)/, ""); // "Hi Karuna, thanks for this!"
    const isAsking = /\?|\b(what|which|who|why|when|where|how|show|tell|explain)\b/.test(question.toLowerCase()) || /\b(thanks|thank you|cheers|but|and|so) (do|does|did|can|could|is|are|have|has)\b/.test(after);
    const known = [...spread.keys()];
    const q = words(question).map((w) => (spread.has(w) ? w : known.find((k) => slip(w, k)) || w));
    const total = q.reduce((sum, w) => sum + weight(w), 0);
    const scored = list.map((x, i) => {
      let score = 0;
      if (asked && x.asked.some((p) => p.plain === asked || p.plain === after)) score = 1.2;
      else if (x.a.opens && !isAsking && x.a.opens.test(after)) score = 1.2;
      else if (x.a.exact) score = 0;
      else if (q.length) {
        const cover = q.reduce((sum, w) => sum + weight(w) * (x.has.get(w) || 0), 0) / total;
        const near = Math.max(0, ...x.asked.map((p) => alike(q, p.words, weight)));
        score = near > 0.999 && total >= PLAIN ? 1.1 : 0.8 * cover + 0.2 * near;
      } else if (asked) {
        // "So what do you do then?" is made of small words only, so here they have to count. They
        // are in every question, though, so half of them in common means nothing.
        const near = Math.max(0, ...x.asked.map((p) => alike(all, p.plain.split(" "), () => 1)));
        score = near > 0.6 ? near - 0.1 : 0;
      }
      return { answer: x.a, score, i };
    });
    // If two fit equally well, a question about one tool gets the short answer about that tool.
    return scored.sort((a, b) => b.score - a.score || !!b.answer.tool - !!a.answer.tool || a.i - b.i);
  }
  const best = (question, answers) => rank(question, answers)[0] || null;

  /** The part that asks: "I read a lot about X. Do you do Y? Just curious." is about Y. Then the end
      of that part, for "I see X, but do you do Y?" One word on its own is too little to go by. */
  const parts = (question) => {
    const sentences = question.match(/[^.?!;]+[.?!;]*/g) || [];
    const asking = sentences.filter((p) => p.includes("?")).pop() || sentences.pop() || "";
    const end = asking.split(/[,:]+|\bbut\b/i).filter((p) => words(p).length).pop() || "";
    return [...new Set([asking.trim(), end.trim()])].filter((p) => p && p !== question.trim() && words(p).length > 1);
  };

  /** The best one, if it fits well and clearly better than the rest. */
  const sure = ([top, next]) => (top && top.score >= ENOUGH && (!next || top.score - next.score >= LEAD) ? top.answer : null);

  /** { answer } if it is sure. { near } with up to three to choose from if it is not. */
  function reply(question, answers) {
    const tries = [question, ...parts(question)].map((p) => rank(p, answers));
    for (const ranked of tries) {
      const answer = sure(ranked);
      if (answer) return { answer: answer.none ? null : answer, near: [] };
    }
    const found = new Map();
    for (const r of tries.flat()) if (r.score > (found.get(r.answer) || 0)) found.set(r.answer, r.score);
    const top = Math.max(0, ...found.values());
    const near = [...found].filter(([a, score]) => !a.none && score >= NEARLY && score >= top * 0.7).sort((a, b) => b[1] - a[1]);
    return { answer: null, near: near.slice(0, 3).map(([a]) => a) };
  }
  const find = (question, answers) => reply(question, answers).answer;

  const Ask = { reply, find, best, words };
  if (typeof module !== "undefined" && module.exports) module.exports = Ask;
  else root.Ask = Ask;
})(typeof self !== "undefined" ? self : this);
