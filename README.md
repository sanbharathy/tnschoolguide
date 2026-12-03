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
