#!/usr/bin/env python3
"""Audit public/draft banks, source hashes and private evidence without model calls."""
import hashlib
import argparse
import importlib.util
import json
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
spec = importlib.util.spec_from_file_location('quiz_tool', ROOT/'pipeline/quiz-tool.py')
quiz = importlib.util.module_from_spec(spec)
spec.loader.exec_module(quiz)


def read(path):
    return json.loads(path.read_text())


def main():
    parser=argparse.ArgumentParser()
    parser.add_argument('--refresh-links',action='store_true',help='Update draft book links and student-facing labels; preserve all questions and answers')
    args=parser.parse_args()
    catalog = read(ROOT/'data/play-catalog.json')
    subjects = {s['id']: s for s in catalog}
    assert len(subjects) == len(catalog), 'Duplicate subject IDs'
    sources = read(ROOT/'pipeline/.work/quiz-sources.json')
    assert set(subjects) <= set(sources), 'Subjects missing source material'
    public = {}; drafts = {}; ids = set()
    for folder, target in [('data/quizzes', public), ('pipeline/quiz-drafts', drafts)]:
        for path in (ROOT/folder).rglob('*.json'):
            bank = read(path); bank_id = bank['id']
            assert bank_id in subjects and bank_id not in target, str(path)
            target[bank_id] = bank
            expected = ['approved', 'published-source'] if target is public else ['ai-checked']
            assert bank['reviewStatus'] in expected, 'Unapproved public bank: '+bank_id
            assert len(bank['questions']) >= 5, 'Insufficient questions: '+bank_id
            for q in bank['questions']:
                assert q['id'] not in ids, 'Duplicate question: '+q['id']
                ids.add(q['id'])
                assert len(q['options']) == 4 and len({quiz.normal(v) for v in q['options']}) == 4
                assert type(q['answer']) is int and 0 <= q['answer'] < 4
                assert all(q.get(k) for k in ['prompt', 'hint', 'explanation', 'chapter', 'chapterTitle'])
                assert q['source']['url'].startswith(('https://', '/11/'))
                visible = ' '.join([q['prompt'], *q['options'], q['hint'], q['explanation']])
                assert not quiz.notes.FOREIGN.search(visible), 'Foreign script: '+q['id']
            if target is public:
                continue
            report = read(ROOT/'pipeline/.work/quiz-reviews'/f'{bank_id}.json')
            parts = report.get('sourceExcerpts') or quiz.samples(sources[bank_id], subjects[bank_id]['cls'])
            lookup = {p['id']: p for p in parts}
            if args.refresh_links:
                evidence_map={q['id']:q for q in report['evidence']}
                for q in bank['questions']:
                    q['source']=quiz.source_link(subjects[bank_id],lookup[evidence_map[q['id']]['excerpt']],sources[bank_id])
                quiz.notes.save(path,bank)
            current_hashes = {Path(p).name: hashlib.sha256(Path(p).read_bytes()).hexdigest() for p in sources[bank_id]}
            assert all(current_hashes.get(k) == v for k, v in report['sourceHashes'].items()), 'Changed source: '+bank_id
            rejected = {p['id'] for p in report['checker']['problems']}
            evidence = {q['id']: q for q in report['evidence']}
            for q in bank['questions']:
                assert q['id'] not in rejected, 'Rejected question published in draft: '+q['id']
                e = evidence[q['id']]
                assert quiz.normal(e['evidence']) in quiz.normal(lookup[e['excerpt']]['text']), 'Missing evidence: '+q['id']
                assert all(q[k] == e[k] for k in ['prompt', 'options', 'answer', 'hint', 'explanation']), 'Changed answer after check: '+q['id']
            if 'sourceExcerpts' not in report:
                # Freeze the exact checked excerpt map before a later notes plan changes sampling.
                report['sourceExcerpts']=parts
                quiz.notes.save(ROOT/'pipeline/.work/quiz-reviews'/f'{bank_id}.json',report)
            exported = ROOT/'out/play'/bank_id/'index.html'
            if exported.exists():
                html = exported.read_text()
                assert all(q['id'] not in html for q in bank['questions']), 'AI draft leaked into production export: '+bank_id
    counts = Counter(s['cls'] for s in catalog)
    lines = ['# Quiz coverage', '', 'Snapshot: 3 December 2026. Run `python3 pipeline/check-quizzes.py` to refresh.', '',
             'Every listed subject has a local source. Banks are starter practice, not complete chapter or syllabus coverage.',
             'AI source checks do not replace volunteer verification against official textbook pages. Draft banks are local-preview only.', '',
             '| Class | Subject slots | Public banks | AI-checked draft banks | Awaiting a draft |',
             '| --- | --- | --- | --- | --- |']
    for cls in map(str, range(1, 13)):
        pub = sum(k.startswith(cls+'/') for k in public)
        draft = sum(k.startswith(cls+'/') for k in drafts)
        pending = sum(s['cls'] == cls and s['id'] not in drafts and s['id'] not in public for s in catalog)
        lines.append(f'| {cls} | {counts[cls]} | {pub} | {draft} | {pending} |')
    lines += ['', '## Subject status', '', '| Class/subject | Status |', '| --- | --- |']
    for s in catalog:
        status = 'AI-checked draft; volunteer check pending' if s['id'] in drafts else 'Draft pending'
        if s['id'] in public:
            status = 'Public bank from existing notes' + ('; additional concept draft pending review' if s['id'] in drafts else '')
        lines.append(f"| {s['id']} | {status} |")
    (ROOT/'pipeline/QUIZ-COVERAGE.md').write_text('\n'.join(lines)+'\n')
    print(f"PASS: {len(subjects)} subjects have sources; {len(public)} public banks; {len(drafts)} AI-checked draft banks")
    print(f"PASS: {len(ids)} question IDs, answer shapes, review exclusions, source hashes and supporting quotes checked")
    if (ROOT/'out').exists():
        print('PASS: saved AI draft question IDs are absent from the production export')
    print('NOT CHECKED: full syllabus coverage, every official PDF page, or volunteer approval')


if __name__ == '__main__':
    main()
