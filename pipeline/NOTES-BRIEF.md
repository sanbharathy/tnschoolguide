# Brief: chapter notes from Tamil Nadu 11th standard Tamil-medium textbooks

## Goal
The owner wants Claude "skills", one per subject (Physics, Chemistry, Maths, Botany, Zoology), that hold what the
Tamil Nadu State Board (Samacheer Kalvi) 11th standard Tamil-medium textbook teaches, chapter by chapter. A later
Claude session will load one chapter file and use it to teach, explain, quiz and solve problems for a Tamil-medium
11th student, with no access to the textbook. So each chapter file must carry the real content of the chapter:
complete, accurate, and in the textbook's own Tamil terminology.

You are one of several readers. You are given a list of chapters. For each one: read the whole chapter text, then
write one notes file. Another session writes the SKILL.md index; do not write it.

## Inputs
- Chapter text files (already extracted from the PDFs) are in
  `<work-folder>/text/<subject>/`.
  Each page starts with a marker like `[[PDF 11th-Physics-Vol-I-Tamil-Medium.pdf page 23]]`.
- The PDFs are in `<textbook-folder>/`.
- The files are big (60k to 200k characters). Read each in full, in slices with the Read tool's offset/limit.
  Do not skim and do not rely on memory of the syllabus in place of reading: the notes must match this edition.

## Known problems with the extracted text
- Tamil glyphs are often doubled or split ("காாணப்படுகிறது", "பபடம்", "தEொடர்பு", stray "�"). Read through it
  and write correct Tamil in your notes.
- Labels inside figures come out as garbage in a legacy font (for example "è£½ªñ™ô£"). Ignore those.
- Equations, fractions, matrices, chemical structures and tables are often broken into one symbol per line.
  Reconstruct them from context and your subject knowledge. When you cannot be sure what an equation, table,
  numeric value or figure says, look at the page itself:
  `<work-folder>/venv/bin/python -I <work-folder>/tools/render.py "<pdf path>" <page number> <work-folder>/pages/<your-subject>-<page>.png`
  then Read the PNG. Use this for the pages that matter (key derivations, important tables, diagrams the
  textbook asks students to draw), not for every page.

## Output
One Markdown file per chapter, written to
`<textbook-folder>/skills/tn11-<subject>/chapters/NN-<english-slug>.md`
where NN is the textbook chapter/unit number, two digits (your task message gives the numbers).
Write each file as soon as you finish that chapter, before reading the next one.

Language: Tamil, the way the textbook writes it, with the English term in brackets at first use of each technical
term, for example "உந்தம் (Momentum)". Formulas in plain text or simple LaTeX-style that reads well as raw text
(`F = ma`, `v^2 = u^2 + 2as`, `∫ x^n dx = x^(n+1)/(n+1) + C`). Chemical equations as plain text.

Write in your own words. Do not copy long passages of the textbook. Definitions, laws and formulas may be stated
as the textbook states them.

Structure of each file:
1. `# அலகு/பாடம் N: <Tamil title> (<English title>)` then one line: book volume and PDF page range.
2. `## கற்றல் நோக்கங்கள்`: what the chapter covers, 4 to 8 bullets.
3. `## பாடப்பொருள்`: the body, following the textbook's own section numbers and headings (1.1, 1.2 ...). Under each
   section: every definition, law, principle, classification, property, process and mechanism the section teaches;
   every formula with the meaning of each symbol and its unit; derivations as numbered steps that a student could
   reproduce in an exam; important tables rebuilt as Markdown tables; each important figure described in words
   (what it shows, the labelled parts) since the reader has no picture; named scientists, dates, constants and
   numeric values the textbook gives; differences/comparisons as tables. For biology: classifications with
   examples, scientific names, structures and functions, life cycles, cycles and pathways step by step.
   For chemistry: reactions with conditions, named reactions, mechanisms, trends with reasons.
4. `## தீர்க்கப்பட்ட எடுத்துக்காட்டுகள்`: the types of worked example the textbook gives, with 3 to 8 representative
   ones worked fully (for maths and the numerical parts of physics and chemistry, more is better: cover each
   method the chapter teaches). For biology, where there are few, keep this short or leave it out.
5. `## பயிற்சி வினாக்கள்`: what the end-of-chapter exercise asks: representative multiple-choice questions with the
   right answer, and the short and long answer questions listed (the long ones are what exams ask). For maths, list
   the exercise numbers (பயிற்சி 1.1 ...) with the kind of problem in each and answers where the book gives them.
6. `## நினைவில் கொள்க`: the quick-revision list: key points, formula sheet, common mistakes.
7. `## கலைச்சொற்கள்`: Tamil term, English term, one-line meaning, as a table (the chapter's important terms).

Depth: complete over short. A typical chapter file is 300 to 700 lines. Do not pad; do not drop content to save
space. If the chapter has boxed extras ("உங்களுக்குத் தெரியுமா", activities, ICT corner), keep the facts worth
knowing and skip the rest.

## Rules
- Only write inside the `skills/tn11-<subject>/chapters/` folder given above. Do not edit or delete anything else.
- Do not spawn other agents.
- If something in the text is unreadable and the page image does not settle it, write what you could confirm and
  mark the gap in the notes with `[சரிபார்க்க: ...]` rather than guessing a value.

## What to send back
A short report, no prose around it:
- one line per chapter: `NN | file name | Tamil title | English title | one-line English description of what it covers | line count`
- then a list of anything you could not confirm (chapter, section, what is unsure), or "none".
