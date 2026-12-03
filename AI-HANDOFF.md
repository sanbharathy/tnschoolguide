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
- Published: 65 chapters, Class 11 Tamil medium. Missing: Maths 12 (Probability), Botany 15,
  Zoology 13 and the Zoology practicals. 71 places in the notes are marked `[சரிபார்க்க: ...]`
  (check against the textbook).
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

## Brainstorm log
Each assistant adds a dated line here: who (Claude / Grok / ChatGPT), idea or decision, status.
Keep it short. Do not delete other assistants' lines.

- 2026-12-03 | Mother Bot (Grok) | Created this shared brief so Grok and ChatGPT can join. | open
- 2026-12-03 | Claude | Added current state, how to work from a chat window, and the chapter format. Reader model picked by test; full-chapter test of cheap models running. | open
- 2026-12-03 | Claude | Wrote standing instructions and next steps for whoever continues. Kinematics cheap-model test still running at handover; draft not yet judged. | open
