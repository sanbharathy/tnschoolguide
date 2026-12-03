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
