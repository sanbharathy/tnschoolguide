#!/usr/bin/env python3
"""Index available textbook subjects and derive games from our published glossaries.

No Brainkart content is collected. External extracts stay outside the repository.
"""
import hashlib
import json
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parent.parent
TEXT = ROOT.parent / 'textbook-text/clean/all'
TA = {'maths':'கணிதவியல்','physics':'இயற்பியல்','chemistry':'வேதியியல்','botany':'தாவரவியல்',
      'zoology':'விலங்கியல்','science':'அறிவியல்','social-science':'சமூக அறிவியல்',
      'tamil':'தமிழ்','english':'ஆங்கிலம்','advanced-tamil':'சிறப்புத் தமிழ்',
      'environmental-science':'சூழ்நிலையியல்','science-and-social-science':'அறிவியலும் சமூக அறிவியலும்',
      'accountancy':'கணக்குப்பதிவியல்','economics':'பொருளியல்','commerce':'வணிகவியல்',
      'history':'வரலாறு','geography':'புவியியல்','computer-science':'கணினி அறிவியல்',
      'computer-applications':'கணினிப் பயன்பாடுகள்','statistics':'புள்ளியியல்',
      'political-science':'அரசியல் அறிவியல்','bio-botany':'உயிரி தாவரவியல்',
      'bio-zoology':'உயிரி விலங்கியல்','bio-chemistry':'உயிர் வேதியியல்',
      'micro-biology':'நுண்ணுயிரியல்','agricultural-science':'வேளாண் அறிவியல்',
      'home-science':'மனையியல்','auditing':'தணிக்கையியல்','general-nursing':'செவிலியம்',
      'business-mathematics-and-statistics':'வணிகக் கணிதம் மற்றும் புள்ளியியல்',
      'nutrition-and-dietetics':'சத்துணவியல்','food-service-management':'உணவு சேவை மேலாண்மை',
      'employability-skills':'வேலைவாய்ப்புத் திறன்கள்','textiles-and-dress-designing':'ஆடை வடிவமைப்பு',
      'basic-automobile-engineering':'அடிப்படை வாகனப் பொறியியல்',
      'basic-civil-engineering':'அடிப்படை கட்டடப் பொறியியல்',
      'basic-electrical-engineering':'அடிப்படை மின் பொறியியல்',
      'basic-electronics-engineering':'அடிப்படை மின்னணுப் பொறியியல்',
      'basic-mechanical-engineering':'அடிப்படை இயந்திரப் பொறியியல்',
      'ethics-and-indian-culture':'அறவியலும் இந்தியப் பண்பாடும்',
      'nursing-vocational':'தொழிற்கல்வி செவிலியம்','textile-technology':'நெசவுத் தொழில்நுட்பம்',
      'office-management-and-secretaryship-typography-and-computer-applications':'அலுவலக மேலாண்மை'}


def write(path, data):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(data, ensure_ascii=False, indent=2)+'\n')


def clean(s):
    return re.sub(r'\*\*|`', '', s).replace('\\|','|').strip()


def subject_name(path):
    name = re.sub(r'^Class_\d+_', '', path.stem)
    name = name.split('_Tamil_')[0].split('_English_')[0]
    if name == 'Advance':name='Advanced_Tamil'
    if name == 'Mathematics':name='Maths'
    return name


def official_links(cls, subject):
    raw = json.loads((ROOT/'data/tn-books.json').read_text())['result']
    group = next((v for k,v in raw.items() if k.startswith(str(cls)+'. ')),{})
    normal = lambda s: re.sub(r'[^a-z]','',s.lower())
    aliases = {'maths':'mathematics','tamil':'generaltamil','advanced-tamil':'advancedtamil',
               'computer-applications':'computerapplication','micro-biology':'microbiology',
               'general-nursing':'nursinggeneral','nutrition-and-dietetics':'nutritionanddietics',
               'auditing':'auditingpractical','basic-electronics-engineering':'basicelectronicengineering',
               'office-management-and-secretaryship-typography-and-computer-applications':'officemangementandsecretaryship',
               'textiles-and-dress-designing':'textileanddressdesigning'}
    target=aliases.get(subject,subject)
    if cls>=11 and subject=='english':target='generalenglish'
    matched=[]
    for name,terms in group.items():
        n=normal(name)
        match = n==normal(target) or n.startswith(normal(target)+'vol')
        if cls<8:
            if subject in ['tamil','english']:match='vol' in n and 'tamil' in n and 'english' in n
            elif subject=='maths':match='maths' in n
            elif subject in ['science','social-science','science-and-social-science','environmental-science']:
                match=('evs' in n if cls<3 else 'science' in n)
        if cls in [8,9,10] and subject=='tamil':match=n=='tamil'
        if match:
            for term,mediums in terms.items():
                book=mediums.get('16') or next((v for k,v in mediums.items() if '16' in k.split(',')),None)
                book=book or (mediums.get('19') if subject=='english' else None)
                if book and book['book_path'] not in [l['url'] for l in matched]:
                    matched.append({'label':name.strip()+' · '+term,'url':book['book_path']})
    return matched


def source_catalog():
    catalog={};sources={}
    for p in sorted(TEXT.rglob('*.md')):
        m=re.match(r'(\d+)(?:st|nd|rd|th)-standard',p.parts[-3])
        if not m:continue
        cls=int(m[1])
        if p.parent.name!='Tamil' and not re.match(r'Class_\d+_English_',p.name):continue
        name=subject_name(p)
        subject=re.sub(r'[^a-z0-9]+','-',name.lower()).strip('-')
        ident=f'{cls}/{subject}'
        # The newer language edition supersedes the duplicate older edition.
        if cls==10 and subject=='tamil' and '2024_Edition' in p.name:continue
        catalog.setdefault(ident,{'id':ident,'cls':str(cls),'subject':subject,
              'ta':TA.get(subject,name.replace('_',' ')),'en':name.replace('_',' '),
              'officialBooks':official_links(cls,subject)})
        sources.setdefault(ident,[]).append(str(p.resolve()))
    # Include official subjects even when the convenience dataset has a gap.
    # Their cards remain explicitly pending until a sourced bank exists.
    raw=json.loads((ROOT/'data/tn-books.json').read_text())['result']
    canonical={'General Tamil':'tamil','Advanced Tamil':'advanced-tamil','General English':'english',
      'Mathematics':'maths','Computer Application':'computer-applications','Micro Biology':'micro-biology',
      'Nursing General':'general-nursing','Nutrition and Dietics':'nutrition-and-dietetics',
      'Basic Electronic Engineering':'basic-electronics-engineering','Auditing Practical':'auditing',
      'Office Mangement and Secretaryship':'office-management-and-secretaryship-typography-and-computer-applications',
      'Textile and Dress Designing':'textiles-and-dress-designing'}
    for cls in [8,9,10,11,12]:
        group=next(v for k,v in raw.items() if k.startswith(str(cls)+'. '))
        for rawname,terms in group.items():
            name=re.sub(r'\s*\(Vol I{1,2}\)','',rawname.strip())
            if 'Reader' in name or name.isupper():continue
            if not any('16' in m for m in terms.values()) and name not in ['English','General English']:continue
            subject=canonical.get(name,re.sub(r'[^a-z0-9]+','-',name.lower()).strip('-'))
            ident=f'{cls}/{subject}'
            catalog.setdefault(ident,{'id':ident,'cls':str(cls),'subject':subject,
                'ta':TA.get(subject,name),'en':name,'officialBooks':official_links(cls,subject)})
    # Preserve official sample sources downloaded by the gap-filling step on reruns.
    old=ROOT/'pipeline/.work/quiz-sources.json'
    if old.exists():
        for ident,paths in json.loads(old.read_text()).items():
            if ident in catalog and ident not in sources and all(Path(p).is_file() for p in paths):sources[ident]=paths
    write(ROOT/'data/play-catalog.json',list(catalog.values()))
    write(ROOT/'pipeline/.work/quiz-sources.json',sources)
    return catalog


def published_games(catalog):
    banks={}
    for p in sorted((ROOT/'content').glob('*/ta/*/*.md')):
        cls,subject=p.parts[-4],p.parts[-2]
        ident=cls+'/'+subject
        text=p.read_text()
        if 'இப்பாடக் குறிப்பு புதிது' in text:continue
        name=p.stem.split('-',1)[1]
        chapter=re.sub(r'^#\s*','',text.splitlines()[0])
        href=f'/{cls}/{subject}/{name}/'
        if ident not in catalog:
            catalog[ident]={'id':ident,'cls':cls,'subject':subject,'ta':TA.get(subject,subject),
                            'en':subject.title(),'officialBooks':official_links(int(cls),subject)}
        bank=banks.setdefault(ident,{'id':ident,'reviewStatus':'published-source',
                       'questions':[],'examples':[]})
        pairs=[]
        glossary=text.split('## கலைச்சொற்கள்',1)[-1] if '## கலைச்சொற்கள்' in text else ''
        for line in glossary.splitlines():
            if not line.startswith('|') or 'சரிபார்க்க' in line:continue
            cells=[clean(c) for c in re.split(r'(?<!\\)\|',line.strip().strip('|'))]
            if len(cells)!=3 or not cells[0] or not cells[2]:continue
            if cells[0] in ['தமிழ்ச் சொல்','தமிழ்','Tamil term'] or re.fullmatch(r'[-: ]+',cells[0]):continue
            if len(cells[0])>100 or len(cells[2])>350:continue
            if cells[2] not in [r[2] for r in pairs]:pairs.append(cells)
        if len(pairs)<4:continue
        for i,pair in enumerate(pairs[:8]):
            distractors=[row[2] for row in pairs if row[2]!=pair[2]]
            # Deterministic source-derived choices; the player shuffles on each attempt.
            choices=[pair[2]]+distractors[:3]
            bank['questions'].append({'id':ident+'/'+name+'/term-'+str(i),
               'kind':'vocabulary','term':pair[0], 'prompt':f'“{pair[0]}” என்பதன் பொருள் எது?',
               'options':choices,'answer':0,'hint':'இந்தப் பாடத்தின் கலைச்சொற்களை நினைவில் கொள்.',
               'explanation':pair[0]+' ('+pair[1]+'): '+pair[2],
               'chapter':name,'chapterTitle':chapter,
               'source':{'label':'வெளியிடப்பட்ட பாடக் குறிப்பு · கலைச்சொற்கள்','url':href+'#sec-6'}})
        if '## தீர்க்கப்பட்ட எடுத்துக்காட்டுகள்' in text:
            body=text.split('## தீர்க்கப்பட்ட எடுத்துக்காட்டுகள்',1)[1].split('\n## ',1)[0]
            blocks=re.split(r'^### |^\*\*(?=(?:எ\.கா|எடுத்துக்காட்டு))',body,flags=re.M)[1:]
            for i,block in enumerate(blocks[:4]):
                if 'சரிபார்க்க' in block:continue
                title,_,content=block.partition('\n')
                answer=re.search(r'\*\*விடை:\s*(.+?)\*\*',content,re.S)
                before=(content[:answer.start()] if answer else content).strip()
                steps=[clean(s) for s in before.splitlines() if clean(s)]
                if 1<=len(steps)<=16:
                    bank['examples'].append({'id':ident+'/'+name+'/example-'+str(i),
                      'title':clean(title),'steps':steps,'answer':clean(answer[1]) if answer else '',
                      'chapter':name,'chapterTitle':chapter,'source':{'label':'வெளியிடப்பட்ட தீர்க்கப்பட்ட எடுத்துக்காட்டு','url':href+'#sec-3'}})
    for ident,bank in banks.items():write(ROOT/'data/quizzes'/ (ident.replace('/','-')+'.json'),bank)
    write(ROOT/'data/play-catalog.json',list(catalog.values()))
    print('Available subject/class combinations:',len(catalog))
    print('Published-source playable banks:',len(banks),'questions:',sum(len(b['questions']) for b in banks.values()),
          'worked examples:',sum(len(b['examples']) for b in banks.values()))


if __name__=='__main__':
    published_games(source_catalog())
