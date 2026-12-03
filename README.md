# TN School Guide

Free study notes for Tamil Nadu State Board students, based only on the official
government textbooks. Prototype: Class 11, Tamil medium, five subjects.
Not an official government site. Not deployed anywhere yet.

## Run it

```bash
npm install
npm run build        # writes the whole site as plain files to out/
python3 -m http.server 4173 --directory out   # then open http://localhost:4173
```

`npm run dev` also works while editing.

## Where things are

| What | Where |
|---|---|
| Site name, tagline, contact address | `site.config.ts` |
| Classes, subjects, which book each chapter belongs to | `lib/catalog.ts` |
| Chapter notes (Markdown) | `content/<class>/<medium>/<subject>/NN-<slug>.md` |
| Chapters not written yet ("coming soon") | `data/pending-chapters.json` |
| Official textbook list (all classes, all mediums) | `data/tn-books.json` |
| Fixes for wrong links in the official list | `LINK_FIXES` in `lib/books.ts` |

## Adding a chapter

Drop a note file into the subject folder, named `NN-slug.md`. First line
`# அலகு N: Tamil title (English title)`, then a line naming the volume and
`PDF பக்கங்கள் 50–113`. It appears on the next build; a matching entry in
`data/pending-chapters.json` is ignored automatically.

`[சரிபார்க்க: ...]` in a note is shown as a yellow "check this in the textbook" marker.

## URLs

`/11/` class, `/11/physics/` subject, `/11/physics/kinematics/` chapter.
Tamil medium has no prefix; English medium is meant to live under `/en/...` later,
so existing addresses never change.

## Notes tool (low-cost models through OpenRouter)

`pipeline/notes-tool.mjs` makes a draft of one chapter from a textbook PDF. Three models share the work
(names in `pipeline/models.json`): a reader types out each page picture, a writer turns that into notes in the
site's format, a checker lists where the notes disagree with the page text.

1. Put the key in a file named `.env.local` in the project folder (this file is never uploaded):
   `OPENROUTER_API_KEY=...`
2. See the models and prices: `node pipeline/notes-tool.mjs models`
3. Compare how well each reader handles Tamil, on a few pages:
   `node pipeline/notes-tool.mjs compare --pdf <file> --pages 60,61,75`
4. Make one chapter (stops by itself at 2 US dollars unless `--max-usd` says otherwise):
   `node pipeline/notes-tool.mjs chapter --pdf <file> --from 50 --to 113 --class 11 --medium ta --subject physics --number 2 --slug kinematics`

Drafts and their review lists go to `pipeline/drafts/`. Nothing reaches the site until a person has read the
draft against the textbook and moved the file into `content/`. Needs a Mac (page pictures are made with the
system's own PDF reader) and Node.

To watch and steer the tool in a browser instead of typing commands: `node pipeline/ui.mjs`, then open
http://127.0.0.1:4180. It shows the live log and money spent, puts each textbook page beside what every reader
model typed, starts chapter jobs, and lists drafts with their review lists. It runs only on this computer.

## Drafts from the existing cleaned extracts (Classes 10–12)

`pipeline/text-notes.py` uses the existing external files under
`../textbook-text/clean/all/`. It never copies textbook extracts into this repository or publishes notes.
Tamil medium is first; English-medium extracts remain available for a later run.

```bash
# Inventory only: no model calls or charges.
python3 pipeline/text-notes.py --classes 11 12 10 --inventory
# First run one new chapter and review its output before a large batch.
python3 pipeline/text-notes.py --classes 10 --book Mathematics --max-chapters 1
# Continue all available Tamil books in the requested class order.
python3 pipeline/text-notes.py --classes 11 12 10 --workers 2 --keep-going
```

DeepSeek finds chapter boundaries; GLM checks them against the contents and boundary context.
Qwen writes the notes; local checks enforce the six headings, glossary shape, script and LaTeX rules.
GLM then checks all six sections against the source text, including available end-of-book answers.
Existing published chapters and existing drafts are preserved. By default a failed check stops the run.
With `--keep-going`, the failed chapter/book is recorded in `held-jobs.jsonl` for review and
independent jobs continue. This never marks a failed job as passed or publishes it.
Saved successful responses and plans are reused on the next run.

Plans, raw responses and the spending ledger remain in ignored `pipeline/.work/text-notes/`.
New notes and `.review.md` reports go to `pipeline/drafts/<class>/ta/<subject>/`.
`--max-usd 2` is the default limit per planning/drafting job; calls reserve a conservative
cost estimate before sending, and actual charges are recorded in `spend.jsonl`.

These are **unchecked AI drafts**. Source line numbers are not PDF page numbers. A volunteer
must verify chapter boundaries, formulas, signs, units, names, diagrams, coverage and exercise answers
against the official textbook, then record their name/date and corrections in the review report.
Never call a draft checked just because the AI checker passed. No draft moves into `content/`
without that review; publishing still requires the owner's permission.

## Playable practice

`/play/` lists Classes 1–12 and 126 available class/subject combinations, including languages
and vocational subjects. Five Class 11 banks currently derive vocabulary questions and matching
games from the existing published notes. Existing worked examples can be revealed one step at
a time. Quiz rounds shuffle answers, show hints and explanations, offer an optional timer and
remember personal bests and missed questions in the browser. No account is required.

`python3 pipeline/prepare-quizzes.py` rebuilds the catalog and banks from existing notes and
external textbook inventories. It does not copy private study-site material. Brainkart was
inspected for activity ideas only; its terms prohibit bulk crawling. Reference and official
question-paper links are in `pipeline/QUIZ-REFERENCES.md`.

```bash
# Original starter questions from external textbook extracts; paid Chinese-model calls.
python3 pipeline/quiz-tool.py --classes 11 12 10
# Check saved answers, source hashes, supporting quotes and publication status; no model calls.
python3 pipeline/check-quizzes.py
# Local preview includes AI-checked drafts, visibly marked as awaiting volunteer review.
QUIZ_PREVIEW=1 npm run dev -- --hostname 127.0.0.1 --port 4181
# Normal production builds exclude AI drafts.
npm run build
# Serve the export in another terminal, then exercise all routes and the games.
python3 -m http.server 4174 --bind 127.0.0.1 --directory out
node pipeline/test-play.mjs
```

The browser test needs Playwright and Chromium installed (or supplied through `NODE_PATH`).
Quiz drafts are in `pipeline/quiz-drafts/`; private exact-text evidence and model reports remain
in ignored `pipeline/.work/quiz-reviews/`. Each draft is a small starter bank, not complete syllabus
coverage. Questions that fail source or answer checks are excluded; a bank with fewer than five
accepted questions is held. Other subjects continue. `pipeline/QUIZ-COVERAGE.md` records progress.

A volunteer must compare each draft with the official textbook and record name, date, edition,
corrections and decision in its review file. After approval, change its status to `approved` and
place it in `data/quizzes/<class>-<subject>.json`. Preserve the existing vocabulary questions and
examples when combining banks. Never set `QUIZ_PREVIEW=1` in production. Ask the owner before push.

Generation stopped on 3 December 2026 after OpenRouter returned HTTP 402 Payment Required.
Completed drafts and cached responses are preserved. The payment guard in
`pipeline/.work/text-notes/payment-required.json` prevents new paid calls. After credit or key
limits are restored, review the guard and unknown-cost requests before removing it and resuming.
Do not blindly retry unknown-cost calls. `check-quizzes.py --refresh-links` can update draft
book labels and term/volume links without changing questions or answers or making model calls.
