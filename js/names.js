/* Is somebody trying to say "Karunanithi Sellamuthu"?

   Spelling is no help: "Carol Nanithi Silamathu" shares few letters with my name and is clearly
   my name. So both are turned into rough sounds, the sounds are lined up one against the other,
   and each swap has a price. Swapping th for t is cheap, because people do it all the time.
   Swapping th for s or f is fairly cheap, because a phone line removes what tells them apart.
   Swapping k for m is not cheap.

   Lining them up also shows which letters stand for which part of the name. The cords on the
   page plug into those. */
(function (root) {
  "use strict";

  const PARTS = [
    { id: "karuna", sounds: "karuna" },
    { id: "nithi", sounds: "niTi" }, // T = th
    { id: "sella", sounds: "sela" },
    { id: "muthu", sounds: "muTu" },
  ];
  const TARGET = PARTS.flatMap((p, part) => [...p.sounds].map((sound) => ({ sound, part })));

  // Letters to sounds, longest first. S = sh, C = ch, T = th.
  const SPELLINGS = [
    ["tch", "C"], ["sch", "S"], ["th", "T"], ["dh", "T"], ["sh", "S"], ["ch", "C"], ["ph", "f"],
    ["kh", "k"], ["gh", "g"], ["bh", "b"], ["ck", "k"], ["qu", "kv"], ["ee", "i"], ["ea", "i"],
    ["ie", "i"], ["ey", "i"], ["oo", "u"], ["ou", "u"], ["ue", "u"], ["aa", "a"], ["ah", "a"],
    ["ai", "e"], ["ay", "e"], ["ei", "e"], ["au", "o"], ["aw", "o"], ["x", "ks"], ["q", "k"],
    ["w", "v"], ["y", "i"], ["2", "tu"],
  ];
  const VOWELS = "aeiou";

  /** "Selamu" becomes [{ sound: "s", at: 0 }, ...], so every sound knows the letter it came from. */
  function sounds(text) {
    const s = text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    const out = [];
    for (let i = 0; i < s.length; ) {
      const rule = SPELLINGS.find(([letters]) => s.startsWith(letters, i));
      let heard = rule ? rule[1] : s[i];
      if (!rule && heard === "c") heard = "eiy".includes(s[i + 1] || "-") ? "s" : "k";
      if (/^[a-zA-Z]+$/.test(heard)) {
        for (const sound of heard) {
          const last = out[out.length - 1];
          if (!last || last.sound !== sound) out.push({ sound, at: i });
        }
      }
      i += rule ? rule[0].length : 1;
    }
    return out;
  }

  const NEAR = [["ie", 0.25], ["ae", 0.3], ["ao", 0.3], ["ou", 0.3], ["au", 0.35], ["ai", 0.5]];
  const MUDDLED = [
    ["Ttd", 0.15], ["Tszf", 0.35], ["TvS", 0.45], ["tdsz", 0.5], ["sSCjz", 0.35], ["vfbp", 0.4],
    ["kg", 0.3], ["lr", 0.45], ["nm", 0.35],
  ];

  function swap(a, b) {
    if (a === b) return 0;
    const va = VOWELS.includes(a), vb = VOWELS.includes(b);
    if (va !== vb) return 1.4;
    for (const [group, price] of va ? NEAR : MUDDLED) {
      if (group.includes(a) && group.includes(b)) return price;
    }
    return va ? 0.6 : 1.1;
  }
  const miss = (sound) => (VOWELS.includes(sound) ? 0.4 : sound === "h" ? 0.2 : 0.9);
  const FULL = PARTS.map((p) => [...p.sounds].reduce((sum, s) => sum + miss(s), 0));

  /** Line the text up with the name. Every part gets a score from 0 to 1 and its own letters. */
  function match(text) {
    const heard = sounds(text);
    const n = heard.length, m = TARGET.length;
    const cost = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
    for (let i = 1; i <= n; i++) cost[i][0] = cost[i - 1][0] + miss(heard[i - 1].sound);
    for (let j = 1; j <= m; j++) cost[0][j] = cost[0][j - 1] + miss(TARGET[j - 1].sound);
    for (let i = 1; i <= n; i++) {
      for (let j = 1; j <= m; j++) {
        cost[i][j] = Math.min(
          cost[i - 1][j - 1] + swap(heard[i - 1].sound, TARGET[j - 1].sound),
          cost[i - 1][j] + miss(heard[i - 1].sound),
          cost[i][j - 1] + miss(TARGET[j - 1].sound),
        );
      }
    }

    // Walk back through the table to see what was lined up with what.
    const price = PARTS.map(() => 0);
    const first = PARTS.map(() => null);
    const last = PARTS.map(() => null);
    const same = (a, b) => Math.abs(a - b) < 1e-9;
    let i = n, j = m;
    while (i > 0 || j > 0) {
      const part = TARGET[Math.max(0, j - 1)].part;
      if (i && j && same(cost[i][j], cost[i - 1][j - 1] + swap(heard[i - 1].sound, TARGET[j - 1].sound))) {
        price[part] += swap(heard[i - 1].sound, TARGET[j - 1].sound);
        first[part] = heard[i - 1].at;
        if (last[part] === null) last[part] = i < n ? heard[i].at : text.length;
        i--; j--;
      } else if (i && same(cost[i][j], cost[i - 1][j] + miss(heard[i - 1].sound))) {
        price[part] += miss(heard[i - 1].sound);
        i--;
      } else {
        price[part] += miss(TARGET[j - 1].sound);
        j--;
      }
    }

    const parts = PARTS.map((p, k) => ({
      id: p.id,
      score: Math.max(0, 1 - price[k] / FULL[k]),
      found: false,
      from: first[k],
      to: last[k],
    }));
    for (const p of parts) p.found = p.from !== null && p.score >= 0.5;
    const plugged = parts.filter((p) => p.found);
    plugged.forEach((p, k) => {
      const next = parts[parts.indexOf(p) + 1];
      if (next && next.found) p.to = next.from;
      if (k === 0 && p === parts[0]) p.from = 0;
    });

    const score = Math.max(0, 1 - cost[n][m] / FULL.reduce((a, b) => a + b));
    let verdict = "no";
    if (plugged.length === 4 && score >= 0.62) verdict = "yes";
    else if (parts[0].found && score >= 0.18) verdict = "maybe";
    else if (plugged.length >= 2 && score >= 0.42) verdict = "maybe";
    return { text, score, verdict, parts, exact: text.trim().toLowerCase().replace(/\s+/g, " ") === "karunanithi sellamuthu" };
  }

  const api = { match, sounds };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.Names = api;
})(typeof self !== "undefined" ? self : this);
