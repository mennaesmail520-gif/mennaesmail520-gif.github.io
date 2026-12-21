# Grammar, stage by stage

A grammar section for the students in the register, built beside the games and the placement test. Seven stages, from the four-year-old who cannot read a rule to the adult of twenty-five who needs one that holds up. It reads the same record book as the games, so a student's grammar sits beside their games and their placement result.

## Putting it in

Extract this folder into the repository root, so that the site has `/grammar/` beside `/games/` and `/placement/`. Nothing else changes, and nothing here replaces an existing file. Then commit and push as usual.

The page is at **/grammar/** once it is pushed.

## What is in it

| File | What it is |
| --- | --- |
| `index.html` | The section page: the ladder of seven stages, the method, the student bar, the full list of sources. |
| `unit-s1-1.html` | Stage 1, Step 1: *I am, you are, he is*. Ages 4–6. Pictures, a voice, repetition; the rule is in the teacher panel, not on the child's screen. |
| `unit-s7-1.html` | Stage 7, Step 1: *Tense and aspect*. Ages 18–25. Notice, sort, the rule with its sources, where the grammars disagree, the Arabic contrast, diagnosis and practice. |
| `ladder.js` | The spine: every stage and its three steps, the five-move method, and the sources. |
| `s1-1.js`, `s7-1.js` | The content of the two written steps. |
| `engine.js` | Draws the pages from the data above, and writes each finished round into the record book. |
| `grammar.css` | The section's own sheet, on the site's own colours and type. |

## How it records

A round is written into the same record book the games use, under the student's name, through `GMStore.record`. It stays in the browser on the device: nothing is uploaded and nothing is in the repository. A student is chosen once at the top of a unit, and every finished block is saved under that name.

If a student is not chosen, the page still works; nothing is recorded.

## Adding the rest

Every step on the ladder is listed in `ladder.js` with its stage, its course units and its status. To write one, copy `s7-1.js`, change its `stage`, `step` and `blocks`, save it as `s<stage>-<step>.js`, add a page like `unit-s7-1.html` that loads it, and change that step's `status` to `ready` and add its `href`. Nothing else needs touching: the section page and the student bar read the ladder.

## The one thing not in this folder

The link to `/grammar/` from the games page, the placement page and the site's Index menu is not here, because those three files carry the seven-stage update that has not been pushed yet, and a copy of them in this zip would put the older version back. Add one line to each when the stage update is live:

```html
<li><a href="/grammar/"><span class="n">10</span>Grammar, stage by stage</a></li>
```

That line goes in the Index menu, after the Dictionary item, and the number after it moves up by one.

## Sources

Every claim in a unit names the book it rests on, and the section page lists all of them with what each one was used for. Where two reference grammars analyse the same fact differently, both are shown: the twelve-tense table against the two-tense analysis, the perfect as an aspect against the perfect as a secondary tense, and the state verb in the progressive. The Arabic contrast rests on Ryding's reference grammar of Modern Standard Arabic, Holes on the varieties, and the *Learner English* chapter on Arabic speakers.

The teaching method (notice, work it out, name it, use it, keep it) is not decoration: it is the sequence the second-language research supports, and the five sources behind it are named on the section page too.
