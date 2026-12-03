# Task for Codex: publish the four missing Class 11 chapters

Written by Claude for the owner, 3 Dec 2026. Read `AI-HANDOFF.md` first (rules, chapter format).
The owner has asked for these chapters to go on the website. Do the steps in order. Stop and tell
the owner if any check fails; do not work around a failed check.

## What exists
Drafts made by the notes tool, in `pipeline/drafts/11/ta/`:

| Draft file | Goes to | Note |
|---|---|---|
| `maths/12-introduction-to-probability-theory.md` | `content/11/ta/maths/` | ready to move |
| `zoology/13-trends-in-economic-zoology.md` | `content/11/ta/zoology/` | ready to move |
| `zoology/14-practicals.md` | `content/11/ta/zoology/` | ready to move |
| `botany/15-plant-growth-and-development.md` | `content/11/ta/botany/` | TOO WIDE, see step 1 |
| `physics/02-kinematics.md` | nowhere | test only. Do NOT publish: `content/11/ta/physics/02-kinematics.md` is the checked version and stays. |

None of these drafts has been read by a person against the textbook. They are published with a
visible notice (step 3) until the team has checked them.

## Step 1: fix the Botany draft (needs the owner's Mac)
The draft covers PDF pages 328 to 383, but the chapter ends at page 355; the rest is a plant-name
list, glossary and practicals. This step needs the textbook PDFs and the OpenRouter key, which exist
only on the owner's Mac. If you are not running on that Mac, skip Botany entirely and publish the
other three; say so in your report.

On the Mac, from the project folder:
```bash
node pipeline/notes-tool.mjs chapter --pdf ../11th-Tamil-Medium-Textbooks/11th-Botany-Tamil-Medium.pdf --from 328 --to 355 --class 11 --medium ta --subject botany --number 15 --slug plant-growth-and-development --max-usd 1.5
```
Pages already read are reused. Expect well under 1 US dollar. Then set the first line of the new
draft to exactly:
`# பாடம் 15: தாவர வளர்ச்சியும் படிம வளர்ச்சியும் (Plant Growth and Development)`

## Step 2: check every draft before moving it
For each of the four drafts, all of these must hold:
```bash
f=pipeline/drafts/11/ta/maths/12-introduction-to-probability-theory.md   # repeat for each file
head -1 "$f"                         # maths: "# அத்தியாயம் 12: ...", botany/zoology 13: "# பாடம் N: ...", practicals: "# விலங்கியல் செய்முறை: ..."
grep -c '^## ' "$f"                  # must print 6
grep -n '^## ' "$f"                  # order: கற்றல் நோக்கங்கள், பாடப்பொருள், தீர்க்கப்பட்ட எடுத்துக்காட்டுகள், பயிற்சி வினாக்கள், நினைவில் கொள்க, கலைச்சொற்கள்
grep -c '\$' "$f"                    # must print 0 (no LaTeX; the site cannot show it)
python3 -c "import re,sys; t=open(sys.argv[1]).read(); print(sorted(set(re.findall(r'[\u0900-\u0B7F\u0C00-\u0DFF\u3000-\u9FFF\uAC00-\uD7AF\u0400-\u04FF\u0600-\u06FF]', t))))" "$f"   # must print []: no letters from Hindi, Malayalam, Telugu, Kannada, Chinese, Korean, Russian or Arabic script
grep -c 'PDF பக்கங்கள்' "$f"         # must print 1 or more (the site reads the first page number from this line)
```
If the script check prints any letters, fix only those letters (find the word, write it in Tamil), nothing else.
Do not rewrite, shorten or "improve" the notes.

## Step 3: add the notice, then move
In each of the four files, add this as its own paragraph directly under the source line (line 3):
```
[சரிபார்க்க: இப்பாடக் குறிப்பு புதிது; பாடநூலோடு இன்னும் முழுமையாகச் சரிபார்க்கப்படவில்லை. ஐயம் இருந்தால் பாடநூலையே இறுதியாகக் கொள்ளவும்.]
```
The site already shows `[சரிபார்க்க: ...]` as a "check in the textbook" mark and counts it at the top
of the chapter. Then move the files (use `git mv`, do not copy):
```bash
git add pipeline/drafts
git mv pipeline/drafts/11/ta/maths/12-introduction-to-probability-theory.md content/11/ta/maths/
git mv pipeline/drafts/11/ta/zoology/13-trends-in-economic-zoology.md content/11/ta/zoology/
git mv pipeline/drafts/11/ta/zoology/14-practicals.md content/11/ta/zoology/
git mv pipeline/drafts/11/ta/botany/15-plant-growth-and-development.md content/11/ta/botany/   # only if step 1 was done
```
Leave the `.review.md` files where they are.

## Step 4: take the chapters off the "coming soon" list
Edit `data/pending-chapters.json`: delete the entry of each chapter you moved (match on `subject`
and `number`). If all four moved, the file becomes `[]`. If Botany was skipped, its entry stays.

## Step 5: build and check
```bash
npm ci
npm run build
```
The build must end without errors and report 78 pages. Then check:
```bash
ls out/11/maths/introduction-to-probability-theory/index.html out/11/zoology/trends-in-economic-zoology/index.html out/11/zoology/practicals/index.html
grep -c 'class="ans"' out/11/maths/introduction-to-probability-theory/index.html     # more than 0: tap-to-show answers work
grep -c 'flashcards' out/11/maths/introduction-to-probability-theory/index.html      # more than 0: word cards work
grep -c 'விரைவில்' out/11/maths/index.html                                           # "coming soon" count; must be lower than before
```
Open one new chapter in a browser (`python3 -m http.server 4173 --directory out`, then
http://localhost:4173/11/maths/introduction-to-probability-theory/) and look at it: title, contents
list, formulas readable, the yellow textbook button, the check notice at the top.

## Step 6: commit, then publish
```bash
git add -A content data pipeline/drafts
git -c user.name="sanbharathy" -c user.email="8371031+sanbharathy@users.noreply.github.com" commit -m "Publish Maths 12, Zoology 13 and Zoology practicals (and Botany 15) with a check notice"
```
A push to `main` puts it live within about two minutes. Ask the owner "push now?" once, then:
```bash
git push origin main
```
After two minutes confirm: `curl -s -o /dev/null -w "%{http_code}\n" https://tnschoolguide.com/11/maths/introduction-to-probability-theory/` prints 200.

## Step 7: report and log
Tell the owner in short plain sentences: which chapters went live, which did not and why, what you
checked, what you did not check. Add one dated line to the Brainstorm log in `AI-HANDOFF.md`.

## Do not
- Do not touch the other 65 chapters, the site code, `site.config.ts`, the donation page or DNS.
- Do not print, copy or commit `.env.local`. Do not add textbook PDFs or page pictures to the repo.
- Do not remove the check notice; the team removes it after reading the chapter against the textbook.
