# My website

**https://karuna1806.github.io**

It is about what a machine said and what turned out to be true: what I built for AI agents at work, three
projects shown with their real results, and a box that answers questions about me.

It is plain HTML, CSS and JavaScript. There is nothing to install or build, and it has no cookies
or trackers.

## Run it

Open `index.html` in a browser. Everything works from the folder, the sound too. To see it the way it
is online:

    python3 -m http.server 8000

The tests need Node 22 or later:

    node --test "tests/*.test.js"

## What is where

| File | What it does |
|---|---|
| `index.html` | Every word on the page. It can be read without scripts. |
| `css/site.css` | The look, in light, dark and print. |
| `js/rope.js`, `js/board.js` | Cords, plugs, sockets and lamps. |
| `js/names.js` | Decides whether a spelling sounds like my name. |
| `js/ask.js` | The question box. |
| `js/page.js` | What happens when you press something. |
| `data/heard.js` | 64 spellings of my name from two speech models. |
| `data/speech.js` | 85 names, places and dates, and what three speech models wrote for each. |
| `audio/` | The 50 recordings that hold them, each on a clean line and on a phone line. |
| `data/bench.js` | 50 callers and 8 versions of the agent in UK Caller Bench. |
| `data/search.js` | 28 questions and 4 ways of searching in the Personal Knowledge Agent. |
| `data/answers.js`, `data/asked.js` | What the box can say, and the ways people might ask for it. |
| `tools/` | Draws the letters, and makes `data/heard.js` and `data/speech.js`. |

The lamps are lit from the files in `data/`, and the tests check the numbers in the text against
the same files.

## The question box

There is no language model in it. It compares the words of a question with the words of each
answer. Rare words count for more, and a word it doesn't know counts against every answer. It
answers when one answer fits well and clearly better than the next. When two fit about equally, it
asks which was meant. When none fits, it says so.

It was tested with four sets of questions, written from the answers alone, without sight of the
phrases in `data/asked.js`. Each set was scored once, and the mistakes were corrected afterwards,
so each row is a newer version of the box. The first version could not ask back.

Questions that have an answer:

| Set | Questions | Right | Offered the right one | Wrong | Turned down |
|---|---|---|---|---|---|
| 1 | 42 | 29 | | 5 | 8 |
| 2 | 42 | 25 | 9 | 0 | 8 |
| 3 | 56 | 31 | 19 | 3 | 3 |
| 4 | 56 | 29 | 15 | 2 | 10 |

Questions that have none:

| Set | Questions | Refused | Asked what was meant | Answered anyway |
|---|---|---|---|---|
| 1 | 18 | 15 | | 3 |
| 2 | 18 | 14 | 4 | 0 |
| 3 | 24 | 20 | 2 | 2 |
| 4 | 24 | 18 | 4 | 2 |

The fourth set came after the part about work had been rewritten and a project replaced. Most of what
it turned down was about those.

The box has seen all of them now, so they only guard against the same mistakes. A new claim about
it needs new questions.

## What is not mine

The recordings and their sentences are from SLR83 by Google, under CC BY-SA 4.0 (`audio/CREDITS.md`).
The typeface is Hanken Grotesk, under the SIL Open Font License (`fonts/OFL.txt`).
