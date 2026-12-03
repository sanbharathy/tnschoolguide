# AI handoff: TN School Guide (shared brief for Claude, Grok and ChatGPT)

Read this first. Any assistant (Claude, Grok, ChatGPT) can pick up the work from here,
so the owner can use whichever platform has free credits that day.

## Start here: standing instructions for the next assistant (written by Claude, 3 Dec 2026)

Before doing anything: read this whole file, then `README.md`. Follow "Owner's rules" below without
exception. Ask the owner before spending money, pushing, or changing anything a visitor can see.

### State at handover
- Live site is up to date with the repo. Nothing is waiting to be published.
- A test run of the notes tool on Physics unit 2 (Kinematics, PDF pages 50 to 113 of Physics Vol I,
  Tamil medium) was in progress on the owner's Mac. If it finished, the result is in
  `pipeline/drafts/11/ta/physics/02-kinematics.md` with `02-kinematics.review.md` beside it.
  If those files are missing, the run did not finish: start it again (pages already read are saved
  and are not paid for twice).
- Known weakness of the reader model (`deepseek/deepseek-v4.1-flash`): on some pages it returns
  nothing. The tool then uses `readerFallback` from `pipeline/models.json` for that page and lists
  those pages in the review file.
- Writer (`qwen/qwen4-max`) and checker (`z-ai/glm-5.4`) have NOT been judged yet.

### Next steps, in this order
1. Judge the Kinematics draft. Compare it with the published notes in
   `content/11/ta/physics/02-kinematics.md` and with the textbook pages. Report to the owner in
   plain words: wrong numbers or formulas, wrong Tamil terms, missing sections, any non-Tamil script
   that leaked in, how many problems the checker found and whether they were real.
2. Decide with the owner: are the cheap models good enough? If the writer is weak, change only the
   writer in `pipeline/models.json` and run the same chapter again. Change one thing at a time.
3. Only after a draft passes: do the four missing chapters (Maths 12, Botany 15, Zoology 13,
   Zoology practicals; page numbers are in `data/pending-chapters.json`). One chapter at a time.
4. Each draft is read by a person against the textbook, then moved by hand from `pipeline/drafts/`
   to `content/`, and the chapter is removed from `data/pending-chapters.json`. Then `npm run build`.
   Publishing (push to `main`) needs the owner's word each time.
5. Other classes come after that, and only on the owner's decision.

### If you can run commands on the owner's Mac
```
node pipeline/ui.mjs                      # control room at http://127.0.0.1:4180 (live log, spend, drafts)
node pipeline/notes-tool.mjs models       # models and prices
node pipeline/notes-tool.mjs chapter --pdf <file> --from N --to N --class 11 --medium ta \
     --subject physics --number 2 --slug kinematics --max-usd 2
```
The key is in `.env.local` (never print it, never commit it). Each chapter stops itself at 2 US dollars.

### If you only have a chat window
You cannot run the tool. Do steps 1 and 2 from files the owner uploads (the draft, the review file,
the published chapter, textbook pages), or draft a chapter yourself in "Chapter format" below.

### Questions only the owner can answer (ask, do not assume)
- Is the team of six paid from donations or voluntary? The donation page says donations partly pay for their work.
- Why does the UPI payee name differ from the trust's name? One honest sentence is needed on `/donate/`.
- Tamil spelling of the trust's name; the trust's registration details, if any.
- Contact email for the site (still empty in `site.config.ts`).
- The About page still calls the site a prototype.

### How to report to the owner
He is not a programmer. Short, plain sentences. Say what you did, what you checked, what you did
not check. Never say something works unless you saw it work. End by adding one line to the
Brainstorm log at the bottom of this file.

## What this is
- Free study notes for Tamil Nadu State Board students (government schools), based only on
  the official government textbooks. No ads, free for everyone. Run as a new charity trust.
- Prototype: Class 11, Tamil medium, five subjects (Physics, Chemistry, Maths, Botany, Zoology).
- Code: Next.js static site. Public repo: https://github.com/sanbharathy/tnschoolguide
- Live site: https://tnschoolguide.com (GitHub Pages; a push to `main` publishes it).
- How to run, folders, adding chapters, notes tool: see `README.md`.

## Owner's rules (must follow)
1. No push to `main`, deploy, hosting or domain change without the owner's explicit OK
   (a push to `main` goes live).
2. Content only from official TN government textbooks. Never copy brainkart.com or other
   private sites. Never put textbook PDFs or page images into the repo.
3. Keep costs low. No big textbook-reading jobs without the owner's go-ahead. Bulk note
   writing is meant to run on cheap OpenRouter models (`pipeline/notes-tool.mjs`).
4. Keep this site unconnected to tamilaiprompt.com.
5. Never commit `.env.local` or any API key. Commits use the GitHub noreply address.
6. The owner is not a programmer: short, plain replies.

## Where things stand (3 Dec 2026)
- Published: 68 chapters, Class 11 Tamil medium. Only Botany 15 remains unpublished.
  Maths 12, Zoology 13 and Zoology practicals went live with the owner-approved check notice
  in commit 7ff201e. The notes currently contain 101 `[சரிபார்க்க: ...]` marks.
  Those three newly published chapters still need a person to check them against the textbook.
- Site features: tap-to-show answers, word-card game from each chapter's glossary, mark-as-done
  with progress kept in the student's own browser, search, light/dark, text size.
- Donations: UPI QR on `/donate/`. The payee name shown by UPI apps differs from the trust's name
  and the page does not yet explain why. Whether the team of six is paid or voluntary is not settled.
- Notes tool: reader model chosen after a 3-page test (`pipeline/models.json`). Writer and checker
  models are not yet proven on Tamil; the first full-chapter test is Physics unit 2 (Kinematics),
  to be compared with the notes already in `content/`.

## Working from ChatGPT or Grok
What you can read: the public repo and the live site (links above). What you cannot do: push,
deploy, or run `pipeline/notes-tool.mjs` (it runs on the owner's Mac with his OpenRouter key).
Useful work from a chat window:
- Brainstorm and decide: which classes next, donation wording, how the team checks drafts.
- Review a published chapter against the official textbook PDF (https://www.tntextbooks.in/)
  and list errors as: chapter, section, what the notes say, what the textbook says.
- Draft a missing chapter when the owner uploads the textbook pages. Follow "Chapter format" below.
  Hand the draft back as one Markdown file; the owner saves it under `pipeline/drafts/` and a person
  checks it before it goes live.
- Check Tamil wording of the site's buttons and pages.
End every session by giving the owner one dated line for the Brainstorm log at the bottom.

## Chapter format (the site depends on these exact headings)
File: `content/<class>/<medium>/<subject>/NN-english-slug.md`, for example `content/11/ta/physics/02-kinematics.md`.
1. `# அலகு N: <Tamil title> (<English title>)`, then one line naming the book and
   `PDF பக்கங்கள் <first> முதல் <last> வரை`.
2. `## கற்றல் நோக்கங்கள்`: 4 to 8 bullets.
3. `## பாடப்பொருள்`: the body, under the textbook's own section numbers as `###` headings. Every
   definition, law, formula (with symbols and units), derivation as numbered steps, tables as
   Markdown tables, each important figure described in words.
4. `## தீர்க்கப்பட்ட எடுத்துக்காட்டுகள்`: worked examples, each ending `**விடை: ...**`.
5. `## பயிற்சி வினாக்கள்`: exercise questions; answers as `**விடை: ...**` (the site hides these
   until the student taps).
6. `## நினைவில் கொள்க`: key points and formulas.
7. `## கலைச்சொற்கள்`: a table with exactly three columns, Tamil term | English | meaning
   (the word-card game is built from it).
Language: Tamil in the textbook's own terms, English term in brackets at first use. Own words, not
copied passages. Never change a number, unit, name or formula. Anything unsure is marked
`[சரிபார்க்க: what is unsure]`, never guessed. Full brief: `pipeline/NOTES-BRIEF.md`.

## Done so far (git log)
- Donation page: student story first, team and AI tool costs explained, UPI QR code + pay button.
- Notes tool: reader / writer / checker models via OpenRouter, stops at USD 2 per chapter.
  Drafts go to `pipeline/drafts/`; a person checks each draft before it goes into `content/`.

## Open ideas (from the owner, 3 Dec 2026)
- Whether to go beyond Class 11 to Classes 1-12; processing must stay cheap (Chinese models
  via OpenRouter rather than Claude).
- Donation page must stay transparent, logical and story-led; place it where users see it often.
- English medium later under `/en/...`, existing addresses must not change.
- Later phases (owner, 3 Dec 2026): look at https://huggingface.co/datasets/Hemanth-thunder/ocr-data-tnpsc (9,217 short Tamil text rows, 4.4 MB, 30+ Tamil-medium school books and some TNPSC material, "presumed public domain"). Licence and accuracy unchecked; not used yet.

## Lessons learned and tools (added 3 Dec 2026 by Grok; for every assistant)
- Kinematics test (Physics unit 2, cheap models): cost $0.11 for 64 pages; all numbers and formulas matched `content/`. The checker's one complaint was false (the reader misread a page), so a checker flag is a hint to verify, never a fact.
- Typical faults of the cheap writer: look-alike Malayalam letters stuck onto Tamil words (கீழ + ുള്ള instead of கீழுள்ள, also வரையுள்ள); வேக்டர் instead of the book's வெக்டர்; நெறுக்கம் instead of நெடுக்கம்; a stray Latin letter inside a Tamil word (vளைகோடு); far fewer worked examples than the book (6 of 41); extra end sections the site does not use; text about twice as long as the published chapter.
- After every draft run a character check: count characters outside the Tamil block (U+0B80 to U+0BFF), Latin and normal symbols. Any Malayalam, Devanagari, Chinese or Cyrillic letter is a fault. Also search for the three typos above.
- Spelling reference: the textbook first. The published chapters in `content/` are a second reference (person-checked). Web study sites copy the book, so use them only to confirm a spelling and never copy their text.
- Tamil dictionary (checking only): https://github.com/rprabhu/TamilDictionary. Offline JSON, headword to meaning; `json/alpha.json` maps a first letter to its file. The content belongs to Tamil Virtual University and permission is not yet obtained, so never copy it into the site or repo. It lacks most science terms, so "not found" does not mean wrong.
- Tamil OCR (optional free reader): https://github.com/gnana70/tamil_ocr, `pip install ocr_tamil`. It is built for short text in photos, not full pages (no paragraph, reading-order or skew handling). Try it only on cropped lines and compare against the current reader first.
- Fix drafts in `pipeline/drafts/` only, keep a backup, and never edit `content/` until a person has checked the draft against the textbook.

## Textbook text copies (added 3 Dec 2026 by Grok; for Claude to evaluate)
Question from the owner: is there ready-made text of the books so we need not read every PDF page? Answer: yes, with limits.
- Official source: https://www.tntextbooks.in/p/11th-books.html has an EPUB (real text, no OCR) for most Class 11 Tamil-medium books. The older Zoology file has no EPUB; Bio Zoology does. Other classes: same site, class pages.
- Convenience copy: Hugging Face dataset `Joemn/TamilNadu-State-board-books-2025-Tamil-and-english-versions` (folder `11th-standard/Tamil/`, one `.md` and `.structured.json` per book, Classes 1-12, about 887 MB in all). Third party, 2024 edition, licence not checked. Never put it in the repo or the site.
- Downloaded on the owner's Mac, outside the repo: `~/Desktop/SPORTMARK/textbook-text/11-ta/` (9 files: Physics, Chemistry, Maths Vol 1-2, Bio Botany, Botany Vol 1, Bio Zoology; about 16 MB). Spot-check pages rendered in `textbook-text/_check/`.
- Test result (13 random pages, all subjects): 13 of 13 passages found with the same overall content; the old Zoology and Botany PDFs match the 2024 text on the pages sampled. The text has Tamil sentences right, but:
  - formulas become English words ("T equal to m two into a"), decimals become "3 புள்ளி 17", subscripts garbled;
  - small Tamil typos and broken words (about 1 to 8 per page);
  - 3 of 12 pages had a real content slip: Chemistry Vol I book p178 (P2 = 1 atm instead of 2 atm), Maths Vol I book p180 (minus sign dropped, cos C = -1/2 became 1/2), Botany Vol I book p212 (xylem written where the book says sieve tubes);
  - units sometimes spelled out, some headings missing, figures and flowcharts become image captions, tables keep rows and numbers but headers may be transliterated.
- The owner said list marks (i)/(1) are fine.
- Conclusion: usable as the wording and spelling source (the Kinematics words வெக்டர், நெடுக்கம், வளைகோடு, கிடைத்தளப் பாதை all match the book there). Numbers, signs, formulas and technical terms must still be read from the page image. Suggested plan: add the text as a second input next to the page images in `pipeline/notes-tool.mjs`; the checker compares draft against both. Not built yet; needs the owner's OK.
- Open questions for Claude: is a text-plus-image reader worth the change? Should the pending-chapter page ranges be found from the text headings (cheaper than reading pages)? Is the licence of the dataset acceptable, or should we convert the official EPUBs ourselves?

### Update: all classes 1 to 12 already downloaded (added 3 Dec 2026 by Grok)
The text copies are no longer only Class 11. The whole Hugging Face set is on the owner's Mac (outside the repo, never commit it):
- `~/Desktop/SPORTMARK/textbook-text/all/<N>th-standard/Tamil/` and `.../English/`: 312 `.md` files, Classes 1 to 12, Tamil and English medium, about 209 MB. Download finished 3 Dec 15:25 IST, 312 of 312 ok, 0 failed (`_check/download.log`).
- Books per class (Tamil / English): 1st 8/8, 2nd 9/9, 3rd 9/8, 4th 12/12, 5th 12/11, 6th 11/11, 7th 11/12, 8th 4/4, 9th 4/4, 10th 5/4, 11th 37/33, 12th 38/36. Classes 8 to 10 have few files (one book per subject); check against tntextbooks.in that nothing is missing before using them.
- Cleaned copies: `~/Desktop/SPORTMARK/textbook-text/clean/all/` (same tree) and `clean/11-ta/`. Rule-based fixes only, originals untouched: joined split Tamil words, removed stray Hindi/Malayalam/Kannada letters, collapsed doubled English words, fixed confirmed typo pairs. 3,998 fixes in 186 of 312 files; formulas and numbers not changed. Full list: `clean/CHANGELOG.md`.
- Use the `clean/` copies as the wording and spelling input for every class. The limits above still hold: numbers, signs, formulas and technical terms must be read from the page image (official PDF on tntextbooks.in), and the dataset licence is still unchecked.

## Plan: scale to all classes with AI drafts and volunteer checks (owner's decision, 3 Dec 2026)
The owner wants to go beyond Class 11 and cover Classes 1 to 12 with what we already have, and to use volunteers (freelancers) for the human check.
Idea in short:
1. Start from the existing text of the books, already downloaded for Classes 1 to 12 (cleaned copies in `~/Desktop/SPORTMARK/textbook-text/clean/all/`, see "Update: all classes 1 to 12"; official EPUBs on tntextbooks.in are the safe source, the Hugging Face copy is a convenience) and the page images for formulas, numbers and tables.
2. The cheap Chinese models already set up in `pipeline/models.json` (reader, writer, checker) write the notes in the exact chapter format. Run the character check and the spelling scan after every draft.
3. Run the AI test as a second look: the checker compares the draft against the book text, and its flags are hints only.
4. Volunteers read each draft side by side with the textbook and fix or approve it. A chapter moves to `content/` only after a volunteer approves it.
5. Then publish class by class, always with the owner's OK.
Suggestions for the next assistant to evaluate (not decided):
- Mark every chapter with a visible status such as "AI draft, awaiting volunteer check" or "checked by a volunteer", so students know what they are reading.
- Give volunteers a simple checklist and a short list of the usual faults (formulas, signs, numbers, technical terms, spelling), plus the draft and the book page side by side. Keep the process simple for non-technical people.
- Keep costs low: batch mode, saved answers and the cap of 2 USD per chapter already exist in `pipeline/notes-tool.mjs`.
- Work in this order: finish the four pending Class 11 chapters, then the rest of Class 11, then other classes by owner priority. English medium later under `/en/...`; existing addresses must not change.
- Official textbooks only; no private study-site text; never commit `.env.local` or any key; keep it separate from tamilaiprompt.com.

### Ready-made prompt for the next assistant (copy and paste)
> You are continuing the TN School Guide project (tnschoolguide.com), a free, ad-free study site for Tamil Nadu government school students (Classes 1-12, Samacheer Kalvi textbooks). First read AI-HANDOFF.md in https://github.com/sanbharathy/tnschoolguide fully, then README.md. We now have text copies of the official books for all Classes 1 to 12, Tamil and English medium, with a cleaned copy (see "Textbook text copies" and "Update: all classes 1 to 12") and a notes tool that uses cheap Chinese models via OpenRouter. The owner's plan is: make AI drafts of the notes for all classes from the book text and page images, run the AI checker and the character and spelling scans, then let volunteers check each chapter side by side with the textbook before it goes to `content/`. Please: (1) judge this plan and tell me in short plain sentences what you would change; (2) propose the simplest volunteer workflow and a status label for unchecked chapters; (3) propose the order of classes and the expected cost per class; (4) list what you need from the owner. Follow the Owner's rules strictly: never push or deploy without his explicit OK (a push to main goes live), official textbooks only, keep costs low, never commit keys. Do not change anything yet; report first, then wait for his OK. Afterwards add one dated line to the brainstorm log.

## Current work: Tamil drafts for Classes 11, 12 and 10 (owner authorised, 3 Dec 2026)
- The owner explicitly asked the configured Chinese models to continue drafting and checking
  Classes 11, 12 and 10, using Grok's existing cleaned extracts, and authorised efficient model use.
- `pipeline/text-notes.py` prepares drafts directly from `../textbook-text/clean/all/`.
  Inventory: 79 Tamil source-book files across the three classes, after choosing the 2025
  Class 10 Tamil edition over its older duplicate. This is not a claim of complete syllabus coverage.
- DeepSeek maps chapter boundaries; GLM independently checks the plan; Qwen writes the notes;
  local checks enforce headings, glossary, script and known-spelling rules; GLM checks all six
  sections against the extract, with end-of-book answers available as a separate reference.
- Existing published notes and existing drafts are preserved. New notes stay in `pipeline/drafts/`.
  Model responses, raw text references, source hashes, plans and actual cost ledger stay in ignored
  `pipeline/.work/text-notes/`. Resume instructions are in `README.md`.
- Text-source checking is not official PDF-image verification. Unknown page ranges and corrupted
  formulas must stay visibly marked. Volunteers use `pipeline/VOLUNTEER-CHECKLIST.md` before any
  new chapter moves to `content/`. No publication or push without the owner's explicit OK.
- Pilots saved for Class 10 Maths, Class 11 Accountancy and Class 12 Physics Volume I.
  Three class batches ran separately with `--workers 1 --keep-going`: the owner explicitly said
  not to stop other work for an individual failed check. Held jobs are recorded in
  `pipeline/.work/text-notes/held-jobs.jsonl`; valid independent jobs continue.
  No job is considered volunteer-approved. Do not claim every class or book is finished.
  All paid batches were subsequently stopped after an OpenRouter HTTP 402 Payment Required response.
  Saved drafts and responses remain available; three interrupted requests have unconfirmed cost.
  The ignored `pipeline/.work/text-notes/payment-required.json` guard blocks new paid calls until
  available credit/key limits and unknown requests are reviewed. Do not silently restart or retry.

## Current work: playable quizzes (owner authorised, 3 Dec 2026)
- New local `/play/` area covers 126 class/subject slots across Classes 1–12. Includes optional
  timed quizzes, hints, explanations, missed-question practice, matching and progressive examples.
- Five public-source Class 11 banks contain 504 glossary questions and 31 existing worked
  examples. Existing chapter notes, donation page and site configuration remain unchanged.
- Qwen writes original starter concept banks from existing textbook extracts; GLM checks answers
  and explanations. Invalid or unsupported questions are excluded; failed banks stay held while
  independent subjects continue. `pipeline/quiz-tool.py` writes drafts, never publishes.
- Snapshot at payment block: 64 AI-checked draft banks, 760 original questions; all subject slots
  have sources, but generation is incomplete. Class-by-class status: `pipeline/QUIZ-COVERAGE.md`.
- `QUIZ_PREVIEW=1` enables visibly marked AI drafts locally only. Normal builds exclude them.
  Volunteer textbook verification and the owner's push approval are still required.
- `pipeline/check-quizzes.py` checks source hashes, exact supporting quotes, question integrity
  and rejected-question exclusion; refreshes `pipeline/QUIZ-COVERAGE.md`. This is not PDF verification.
- Six missing Class 11–12 subject sources were sampled from official PDFs outside the repo;
  these are starter excerpts, not full-book coverage. Languages and vocational subjects are included.
- Brainkart menu and sample branches were inspected for activity ideas. Its terms prohibit bulk
  crawling; no private questions or explanations were copied. References: `pipeline/QUIZ-REFERENCES.md`.
- Production build passed (208 Next.js pages). Browser tests passed for 207 exported index routes,
  all internal links, scoring, matching, steps, timer, chapter selection, keyboard use, optional
  storage and four screen widths. Enlarged text/dark mode initially overflowed at 360px; fixed
  and rechecked successfully. Class selection survives reload/return links. No push or deployment.

## Brainstorm log
Each assistant adds a dated line here: who (Claude / Grok / ChatGPT), idea or decision, status.
Keep it short. Do not delete other assistants' lines.

- 2026-12-03 | Mother Bot (Grok) | Created this shared brief so Grok and ChatGPT can join. | open
- 2026-12-03 | Claude | Added current state, how to work from a chat window, and the chapter format. Reader model picked by test; full-chapter test of cheap models running. | open
- 2026-12-03 | Claude | Wrote standing instructions and next steps for whoever continues. Kinematics cheap-model test still running at handover; draft not yet judged. | open
- 2026-12-03 | Grok | Kinematics draft judged: format OK; numbers match published notes; checker's one complaint is false (book says கிடைத்தளப் பாதை); Malayalam letters leaked into கீழுள்ள (7 times); typos வேக்டர்/நெறுக்கம்/vளைகோடு; file is long (not a repeat dump); no fallback pages; cost $0.11. Do not rerun yet: fix leaks and typos, then a person checks against the book. | open
- 2026-12-03 | Grok | Fixed the Malayalam letters and typos in the Kinematics draft file (backup in /tmp on the Mac); confirmed வெக்டர் and நெடுக்கம் on web pages built from the book; added "Lessons learned and tools" above; draft still needs a person to read it against the textbook, and it lacks 2 MCQs and most worked examples. | open
- 2026-12-03 | Grok | Drafted the four missing chapters with the notes tool (total about $3.60): Maths 12 (PDF 248-289, $0.71), Botany 15 ($1.70, but range 328-383 was too wide: chapter ends at 355, rest is plant-name list, glossary and botany practicals; rerun 328-355), Zoology 13 (278-307, $0.78), Zoology practicals (325-343, $0.41). Fixed only script leaks and title/range lines in the drafts. Maths draft has 6 of 29 examples and no MCQ answers (they are on PDF p300). All four need a person check. | open
- 2026-12-03 | Grok | Found and downloaded text copies of the Class 11 Tamil books (see "Textbook text copies"); checked 13 random pages: content matches, but formulas, some numbers/signs and spelling need the page image. Plan proposed, nothing changed in the tool. Claude to evaluate. | open
- 2026-12-03 | ChatGPT (Codex) | Published Maths 12, Zoology 13 and Zoology practicals with check notices (7ff201e); Botany 15 skipped by owner. Draft checks, npm ci, build (81 pages accepted by owner), output and Maths browser checks passed; all three live pages returned 200 after two minutes. Textbook accuracy not checked. | done
- 2026-12-03 | Grok | Wrote the scale-up plan (all classes, AI drafts, volunteer checks) and a ready prompt for the next assistant. Claude/ChatGPT to evaluate. | open
- 2026-12-03 | Grok | Updated the handoff: text of all Classes 1-12 (312 books, Tamil and English) is already downloaded and cleaned on the owner's Mac; plan and ready prompt now point to it. Classes 8-10 look thin, to verify. | open
- 2026-12-03 | ChatGPT (Codex) | Started Chinese-model drafting and source/format checks for Classes 11, 12 and 10 from existing cleaned Tamil extracts; pilot drafts saved, class batches continuing with failed jobs held for review. Existing published notes preserved; no push. | in progress
- 2026-12-03 | ChatGPT (Codex) | Inspected Brainkart Tamil quiz references for Classes 10–12 and found official DGE 2026 papers; saved links and activity ideas in pipeline/QUIZ-REFERENCES.md. No private question bank copied; notes batches continue with failed jobs held. | open
- 2026-12-03 | ChatGPT (Codex) | Built local playable quizzes, matching and progressive examples; audited exported routes and game controls. Original all-subject starter banks are being AI-checked in drafts, with volunteer review required; no push. | in progress
- 2026-12-03 | ChatGPT (Codex) | Saved 64 AI-checked quiz drafts (760 questions); stopped paid note/quiz batches after OpenRouter HTTP 402 and added a payment guard. Local build, routes, links and game/phone checks pass; remaining generation and volunteer review are pending. | blocked on provider credit/limits

- 2026-12-03 | ChatGPT (Codex) | Owner approved pushing the playable study area. Production build and route/game checks pass; only the five existing-note quiz banks are enabled publicly. AI drafts remain excluded pending volunteer review; paid generation is blocked by OpenRouter HTTP 402. | release approved
