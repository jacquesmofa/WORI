import sys, os
from PIL import Image, ImageOps
from concurrent.futures import ThreadPoolExecutor
import json
os.makedirs('media', exist_ok=True); dims={}
def one(f):
    n=f.rsplit('.',1)[0]
    try:
        im=ImageOps.exif_transpose(Image.open('raw/'+f)); im=im.convert('RGBA' if im.mode in ('RGBA','LA','P') and n.startswith('p-') else 'RGB')
        if im.mode=='RGBA':
            bg=Image.new('RGB',im.size,'white'); bg.paste(im,mask=im.split()[3]); im=bg
        for w,suf,q in ((1400,'',72),(560,'-sm',66)):
            c=im.copy(); c.thumbnail((w,10000)); c.save(f'media/{n}{suf}.webp','WEBP',quality=q,method=5)
        dims[n]=[min(1400,im.width), round(im.height*min(1400,im.width)/im.width)]
    except Exception as e: print('ERR',f,e)
with ThreadPoolExecutor(8) as ex: list(ex.map(one, os.listdir('raw')))
json.dump(dims,open('media/sizes.json','w'),separators=(',',':'))
print(len(dims))
