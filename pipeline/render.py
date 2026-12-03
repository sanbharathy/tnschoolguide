# usage: render.py <pdf path> <page number> <out.png>
import pymupdf,sys
d=pymupdf.open(sys.argv[1]); d[int(sys.argv[2])-1].get_pixmap(dpi=110).save(sys.argv[3])
