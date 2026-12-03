# Check a chapter before publication

Status starts as **AI draft — awaiting textbook check**. An AI report is not approval.

1. Open the chapter's `.md` and `.review.md` files in `pipeline/drafts/<class>/ta/<subject>/`.
2. Open the matching official Tamil Nadu textbook edition. Use the book name in the source line.
   The extracts are outside the repository in `../textbook-text/clean/all/`.
   Extract line numbers are **not PDF page numbers**. Record the actual PDF chapter page range.
3. Confirm the draft covers exactly one chapter. Compare its sections with the textbook contents.
   Check that examples, exercises, and answers from another chapter were not included.
4. Check every formula, sign, decimal, subscript, unit, number, date, scientific name, diagram
   description, definition, and Tamil technical term against the page image. The extract can
   contain wrong values and English words in place of formulas even after spelling cleanup.
5. Check each worked solution and exercise answer. An answer is not confirmed merely because
   an AI wrote it or because it appears in the extracted text. Match end-of-book answers by
   chapter and question number. Mark unresolved answers `[சரிபார்க்க: ...]`; never guess.
6. Investigate each item in the AI report. Record whether it is a real error, a source-extract
   error, or a false alarm. Check major missing topics and unreadable figures separately.
7. Keep exactly six `##` headings in the site's required order. Check the three-column glossary,
   plain-text formulas, and `**விடை: ...**` answer markers. Run script and known-spelling checks
   again after editing. Do not copy lengthy textbook passages.
8. Complete the review record below. Only a completed human review permits moving the file
   into `content/`. Publishing still needs the owner's explicit permission.

## Review record (append to the chapter's review file)

```text
Reviewer:
Date:
Official textbook edition and URL:
PDF pages (not extract lines):
Chapter boundaries and coverage checked:
Formulas, values, units and diagrams checked:
Worked examples and exercise answers checked:
AI flags investigated and corrections made:
Unresolved items:
Decision: needs corrections / approved for owner's publication review
```

The owner previously approved publishing three unchecked Class 11 chapters with visible notices.
That was a specific exception. Do not apply it automatically to these new drafts, remove their
notices, or label them volunteer-checked without a recorded review.
