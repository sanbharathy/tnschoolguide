# Quiz and question-paper references

Checked 3 December 2026, at the owner's request. Brainkart is a reference for activity formats
and finding papers. New questions and explanations should be written from official textbooks;
past-paper questions should be traced to the official DGE paper. Do not import private answer keys.

## Tamil-medium quiz examples inspected

| Class | Subject | Reference |
| --- | --- | --- |
| 10 | Maths | https://test.brainkart.com/objective/tn-state-board/tn-10th-standard/maths-tamil-medium/ |
| 11 | Physics | https://test.brainkart.com/objective/tn-state-board/tn-11th-standard/physics-tamil-medium/ |
| 12 | Physics | https://test.brainkart.com/objective/tn-state-board/tn-12th-standard/physics-tamil-medium/ |

The inspected pages organise multiple-choice practice by chapter and across the syllabus.
They provide answer/solution controls, a working area, scoring and retry/next-test navigation.
Some explanations are absent or supplied as images; mathematical notation can be broken.
These are interface observations, not an endorsement of the answer keys. No questions or
explanations from these pages were copied into our notes or sent to the models.

Subject indexes also list exam/model/revision papers and worked exercises:

- Class 10 Maths: https://www.brainkart.com/subject/Maths-10th-Std_397/
- Class 11 Physics: https://www.brainkart.com/subject/Physics-11th-std_325/
- Class 12 Physics: https://www.brainkart.com/subject/Physics-12th-Std_401/

The indexes mix government-paper labels with commercial answer keys and independently prepared
model papers. Listing there alone does not verify a file's provenance or its solutions.

## Official DGE papers

Discovery page: https://apply1.tndge.org/dge-notification/questbank

All three direct URLs returned HTTP 200 with a PDF signature. Copies were saved outside the
repository under `../textbook-text/_check/question-papers/2026/`, not in site content.

| Class | March 2026 all-subject paper | Example subject opening page in the PDF |
| --- | --- | --- |
| 10 / SSLC | https://tnegadge.s3.ap-south-1.amazonaws.com/notification/questbank/SSLC_2026_Q.pdf | Maths: 77 |
| 11 / HSE first year | https://tnegadge.s3.ap-south-1.amazonaws.com/notification/questbank/HSE1_2026_Q.pdf | Maths: 68; Physics: 79 |
| 12 / HSE second year | https://tnegadge.s3.ap-south-1.amazonaws.com/notification/questbank/HSE2_2026_Q.pdf | Maths: 82; Physics: 94 |

The Maths opening page for Class 10 and Physics opening pages for Classes 11 and 12 were
also rendered and inspected visually. These are PDF page numbers, not the
printed numbering inside each paper. Whole papers and every answer have not been checked.

## Proposed first activities

1. Five-question chapter practice: choose an answer, then see a checked Tamil explanation and
   a link back to the relevant note/textbook section. Offer a hint before the answer.
2. Step-by-step worked examples: students try each next step before revealing it.
3. Exam practice: select class, subject, year and marks; show the original official paper link.
   Use the actual paper's instructions when implementing a timed exam mode.
4. Retry missed concepts: remember missed question IDs only in the student's browser and
   build a short retry set. Keep learning-mode scoring encouraging; do not copy another site's
   penalties or require name, email or phone to practise.

Each authored activity needs a chapter ID, source textbook section or exam year/paper/page/question
reference, an answer explanation and a review status. Draft activities remain separate from the six
required note headings. Model-generated answers stay unpublished until textbook review.

The quiz UI is now implemented locally, with original banks generated from textbook extracts and
games derived from our existing published notes. Nothing from this new work has been pushed.
The Class 10–12 notes batches continue independently.

## Coverage limits and crawling

Brainkart's terms (https://www.brainkart.com/about/terms/) prohibit scraping, spidering and crawling.
We inspected the menu and sample subject/quiz branches, not every page on the site, and did not
bulk extract its questions or explanations. A quiz index is not a complete subject inventory.
Our catalog instead combines available textbook extracts with the official book-list data,
including academic and vocational subjects. Every exported route and internal link on our own
site is audited by `pipeline/test-play.mjs`; this is not an audit of every external reference.
