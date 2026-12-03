import pymupdf,sys,glob,os
for f in sorted(glob.glob(os.path.join(sys.argv[1],'*.pdf'))):
    d=pymupdf.open(f); print('==',os.path.basename(f),len(d))
    for l,t,p in d.get_toc(): print(' '*l,p,t.strip()[:70])
