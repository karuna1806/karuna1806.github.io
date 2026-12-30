"""Makes data/speech.js and fills audio/ from the results of my British English recognition test.

    python3 tools/speech.py <folder of uk-caller-bench>

Each of the 85 names, places and dates is marked for three speech models on two kinds of line."""

import json
import re
import shutil
import sys
from collections import Counter
from pathlib import Path

bench = Path(sys.argv[1])
here = Path(__file__).resolve().parent.parent
MODELS = {"gemma4-audio": "Gemma 4", "whisper-turbo": "Whisper", "apple-speech": "Apple Speech"}
LINES = ("clean", "phone")
MARK = {"right": 0, "same_sound": 1, "wrong": 2}


def lines_of(path):
    return [json.loads(line) for line in path.read_text().splitlines() if line]


def plain(word):
    return "".join(c for c in word.lower() if c.isalnum())


def as_written(answer, part):
    """The marks ignore capitals and commas. Show the words the way the model wrote them."""
    shown, want = answer.split(), "".join(plain(w) for w in part.split())
    for start in range(len(shown)):
        for end in range(start + 1, len(shown) + 1):
            if want and "".join(plain(w) for w in shown[start:end]) == want:
                return " ".join(shown[start:end]).strip('.,;:!?"“”')
    # A date is marked by its day and month, so look for the words around that month.
    month = re.search(r"[A-Z][a-z]+", part)
    near = month and re.search(rf"{month[0]}(?: the)? \d+\w*(?:,? \d+\w*)*", answer)
    return near[0] if near else part


said, found = {}, {}
for m, model in enumerate(MODELS):
    run = bench / "runs" / f"pilot-midlands-female-{model}"
    heard = {}
    for p in lines_of(run / "predictions.jsonl"):
        said[p["clip_id"]] = p["said"]
        heard[p["clip_id"], p["condition"]] = p["heard"]
    seen = Counter()
    for d in lines_of(run / "details.jsonl"):
        key = (d["clip_id"], d["type"], d["expected"])
        seen[key, d["condition"]] += 1
        row = found.setdefault((*key, seen[key, d["condition"]]), {})
        wrote = "" if d["mark"] == "right" else as_written(heard[d["clip_id"], d["condition"]], d["heard_as"])
        row[m, LINES.index(d["condition"])] = (MARK[d["mark"]], wrote)

clips = list(dict.fromkeys(clip for clip, *_ in found))
order = {"name": 0, "place": 1, "date": 2}
details = []
for (clip, kind, want, _), row in sorted(found.items(), key=lambda f: order[f[0][1]]):
    marks = ["".join(str(row[m, line][0]) for line in range(2)) for m in range(3)]
    wrote = {f"{m}{line}": row[m, line][1] for m in range(3) for line in range(2) if row[m, line][1]}
    details.append({"kind": kind, "want": want, "clip": clips.index(clip), "marks": marks, **({"wrote": wrote} if wrote else {})})

(here / "audio").mkdir(exist_ok=True)
for clip in clips:
    for line in LINES:
        shutil.copyfile(bench / "site" / "audio" / f"{clip}-{line}.mp3", here / "audio" / f"{clip}-{line}.mp3")

rows = ",\n    ".join(json.dumps(d, ensure_ascii=False) for d in details)
said_rows = ",\n    ".join(json.dumps([clip, said[clip]], ensure_ascii=False) for clip in clips)
(here / "data" / "speech.js").write_text(f"""/* 85 names, places and dates in 50 recordings, and what three speech models wrote for each.
   Made by tools/speech.py from the results of my test. Recordings and sentences: SLR83 by Google,
   CC BY-SA 4.0. See audio/CREDITS.md.

   clips:   the file in audio/ and the sentence that was read out.
   details: marks[model] is two digits, one for the clean line and one for the phone line.
            0 right, 1 another spelling of the same sound, 2 misheard.
            wrote["{{model}}{{line}}"] is what came back, if it was not right. */
(function (root) {{
  const SPEECH = {{
  models: {json.dumps(list(MODELS.values()))},
  clips: [
    {said_rows}
  ],
  details: [
    {rows}
  ],
  }};
  if (typeof module !== "undefined" && module.exports) module.exports = SPEECH;
  else root.SPEECH = SPEECH;
}})(typeof self !== "undefined" ? self : this);
""")
for m, name in enumerate(MODELS.values()):
    for line in range(2):
        n = Counter(d["marks"][m][line] for d in details)
        print(f"{name:13} {LINES[line]:6} right {n['0']}, same sound {n['1']}, misheard {n['2']}")
print(len(details), "details in", len(clips), "clips")
