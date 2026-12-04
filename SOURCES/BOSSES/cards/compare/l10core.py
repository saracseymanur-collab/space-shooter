from PIL import Image, ImageFilter
import numpy as np
im=Image.open('SOURCES/BOSSES/cards/l10-core-a-orig.webp').convert('RGB').resize((768,768),Image.LANCZOS)
a=np.asarray(im).astype(float)/255
lum=a.max(2)
m=np.clip((lum-0.42)/0.45,0,1)**1.4
m=np.asarray(Image.fromarray((m*255).astype('uint8')).filter(ImageFilter.GaussianBlur(1.5))).astype(float)/255
glow=a*m[...,None]
Image.fromarray((np.clip(glow,0,1)*255).astype('uint8')).save('ASSETS/bosscards/l10-coreglow-v1.jpg',quality=94,subsampling=0)
# body: vignette edges to pure black (so it blends behind doors)
h,w=lum.shape; yy,xx=np.mgrid[0:h,0:w]; d=np.hypot(xx-w/2,yy-h*0.5)/(w/2)
v=np.clip((1.0-d)/0.3,0,1)**1.5
body=a*v[...,None]
Image.fromarray((np.clip(body,0,1)*255).astype('uint8')).save('ASSETS/bosscards/l10-core-v1.jpg',quality=94,subsampling=0)
# core center
ys,xs=np.where(lum>0.92); print(xs.mean()/w, ys.mean()/h)
