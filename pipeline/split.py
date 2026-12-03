import pymupdf,sys,os,re
src,out=sys.argv[1],sys.argv[2]
books={'physics':['11th-Physics-Vol-I-Tamil-Medium.pdf','11th-Physics-Vol-II-Tamil-Medium.pdf'],
'chemistry':['11th-Chemistry-Vol-I-Tamil-Medium.pdf','11th-Chemistry-Vol-II-Tamil-Medium.pdf'],
'maths':['11th-Mathematics-Vol-I-Tamil-Medium.pdf','11th-Mathematics-Vol-II-Tamil-Medium.pdf'],
'botany':['11th-Botany-Tamil-Medium.pdf'],'zoology':['11th-Zoology-Tamil-Medium.pdf']}
for subj,files in books.items():
    os.makedirs(os.path.join(out,subj),exist_ok=True); n=0
    for f in files:
        d=pymupdf.open(os.path.join(src,f)); toc=[(max(p,1),t) for l,t,p in d.get_toc()]
        for i,(p,t) in enumerate(toc):
            end=toc[i+1][0]-1 if i+1<len(toc) else len(d)
            n+=1; name=f"{n:02d}-{re.sub(r'[^A-Za-z0-9]+','-',t).strip('-')}.txt"
            txt=''.join(f"\n\n[[PDF {f} page {q}]]\n"+d[q-1].get_text() for q in range(p,end+1))
            open(os.path.join(out,subj,name),'w').write(txt)
            print(subj,name,p,end,len(txt))
