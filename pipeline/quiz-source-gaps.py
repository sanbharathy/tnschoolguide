#!/usr/bin/env python3
"""Fill missing quiz sources from the official book list; all PDFs/text stay external."""
import base64
import hashlib
import importlib.util
import json
from pathlib import Path
import subprocess
import time
import urllib.parse
import urllib.request

ROOT=Path(__file__).resolve().parent.parent
spec=importlib.util.spec_from_file_location('notes',ROOT/'pipeline/text-notes.py')
notes=importlib.util.module_from_spec(spec);spec.loader.exec_module(notes)
OUT=ROOT.parent/'textbook-text/official-quiz-samples'


def main():
    sources_file=ROOT/'pipeline/.work/quiz-sources.json'
    sources=json.loads(sources_file.read_text())
    catalog=json.loads((ROOT/'data/play-catalog.json').read_text())
    raw=json.loads((ROOT/'data/tn-books.json').read_text())['result']
    for s in catalog:
        if s['cls'] not in ['10','11','12'] or s['id'] in sources:continue
        if s['id']=='11/zoology':
            sources[s['id']]=[str(p) for p in sorted((ROOT/'content/11/ta/zoology').glob('0[1-3]-*.md'))]
            notes.save(sources_file,sources);continue
        print('SOURCE',s['id'],flush=True)
        try:
            group=next(v for k,v in raw.items() if k.startswith(s['cls']+'. '))
            name=s['en'];terms=next(v for k,v in group.items() if k.strip()==name)
            mediums=next(iter(terms.values()));medium='19' if '19' in mediums else '16'
            url=mediums[medium]['book_path'];folder=OUT/s['cls']/s['subject'];folder.mkdir(parents=True,exist_ok=True)
            pdf=folder/'official-book.pdf'
            if not pdf.exists():
                with urllib.request.urlopen(urllib.parse.quote(url,safe=':/%?=&'),timeout=60) as response:pdf.write_bytes(response.read())
                if not pdf.read_bytes().startswith(b'%PDF-'):raise RuntimeError('Not a PDF')
            output=folder/'official-textbook-sample.txt'
            if not output.exists():
                if medium=='19':
                    code='''import Foundation
import PDFKit
let d=PDFDocument(url:URL(fileURLWithPath:CommandLine.arguments[1]))!
var text=""
for n in 8..<min(48,d.pageCount) {text += "\\n[[PDF page \\(n+1)]]\\n"+(d.page(at:n)?.string ?? "")}
try text.write(toFile:CommandLine.arguments[2],atomically:true,encoding:.utf8)
'''
                    swift=ROOT/'pipeline/.work/extract-official-quiz.swift';swift.write_text(code)
                    subprocess.run(['swift',str(swift),str(pdf),str(output)],check=True,timeout=120,capture_output=True)
                else:
                    # Tamil legacy PDF fonts need page images, not broken PDF text.
                    cache=notes.WORK/'official-quiz-ocr'/s['cls']/s['subject'];cache.mkdir(parents=True,exist_ok=True)
                    subprocess.run(['swift',str(ROOT/'pipeline/render.swift'),str(pdf),'20','24',str(cache)],check=True,timeout=120,capture_output=True)
                    model=notes.MODELS['reader'];metadata={m['id']:m for m in notes.request_json('https://openrouter.ai/api/v1/models')['data']}
                    if 'image' not in metadata[model]['architecture'].get('input_modalities',[]):model=notes.MODELS['readerFallback']
                    if 'image' not in metadata[model]['architecture'].get('input_modalities',[]):raise RuntimeError('No configured vision reader')
                    spent=0;texts=[]
                    for image in sorted(cache.glob('p*.jpg')):
                        textfile=image.with_suffix('.txt')
                        if not textfile.exists():
                            payload={'model':model,'messages':[{'role':'system','content':'Transcribe this official textbook page accurately. Preserve Tamil terminology, numbers and symbols. Describe diagrams briefly. Mark anything unreadable [தெளிவில்லை]. Do not invent missing text.'},{'role':'user','content':[{'type':'image_url','image_url':{'url':'data:image/jpeg;base64,'+base64.b64encode(image.read_bytes()).decode()}}]}],
                              'max_tokens':8000,'temperature':0.1,'usage':{'include':True},'reasoning':{'effort':'none'}}
                            price=metadata[model]['pricing'];reserve=len(json.dumps(payload).encode())*float(price['prompt'])+8000*float(price['completion'])
                            if spent+reserve>2:raise RuntimeError('Source-reading budget limit reached')
                            result=notes.request_json('https://openrouter.ai/api/v1/chat/completions',payload,True,240)
                            cost=result.get('usage',{}).get('cost')
                            if cost is None:raise RuntimeError('OCR cost missing')
                            spent+=float(cost)
                            with (notes.WORK/'spend.jsonl').open('a') as ledger:ledger.write(json.dumps({'time':time.time(),'model':model,'cost':cost,'request':hashlib.sha256(json.dumps(payload).encode()).hexdigest(),'job':'official quiz source OCR'})+'\n')
                            choice=result.get('choices',[{}])[0]
                            if choice.get('finish_reason')!='stop' or not choice.get('message',{}).get('content'):raise RuntimeError('Incomplete page reading')
                            textfile.write_text(choice['message']['content'])
                        texts.append('[[PDF page '+image.stem[1:]+']]\n'+textfile.read_text())
                    if len(texts)<3:raise RuntimeError('Insufficient source pages')
                    output.write_text('\n\n'.join(texts))
            if output.stat().st_size<2000:raise RuntimeError('Insufficient readable source text')
            sources[s['id']]=[str(output)];notes.save(sources_file,sources)
            notes.save(folder/'source.json',{'officialURL':url,'medium':medium,'pdfSHA256':hashlib.sha256(pdf.read_bytes()).hexdigest(),'sampleOnly':True})
            print('SOURCE READY',s['id'],flush=True)
        except Exception as error:print('SOURCE HELD',s['id'],str(error),flush=True)


if __name__=='__main__':main()
