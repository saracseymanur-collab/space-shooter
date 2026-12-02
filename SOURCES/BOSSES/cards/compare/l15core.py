import numpy as np
from PIL import Image, ImageFilter
R='/Users/seymanursarac/Desktop/space-shooter/'
im=Image.open(R+'SOURCES/BOSSES/cards/l15-core-a-orig.webp').convert('RGB')
w,h=im.size
a=np.asarray(im).astype(np.float32)/255
r,g,b=a[...,0],a[...,1],a[...,2]
lum=a@np.array([.299,.587,.114],np.float32)
def blur(x,s): return np.asarray(Image.fromarray((np.clip(x,0,1)*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(s))).astype(np.float32)/255
cyan=np.clip((b-r-0.05)*4,0,1)*np.clip((lum-0.35)*3,0,1)
white=np.clip((lum-0.75)*4,0,1)
mask=blur(np.maximum(cyan,white),1.2)
Y,X=np.mgrid[0:h,0:w].astype(np.float32)
# yuva ışıkları: geçici merkezle halka bandında, açıya göre kümele
cx0,cy0=770,755; d0=np.hypot(X-cx0,Y-cy0)
sl=(mask>0.5)&(d0>245)&(d0<360)
yy,xx=np.nonzero(sl); ang=np.arctan2(yy-cy0,xx-cx0)
cents=[]
for k in range(8):
    t=k*np.pi/4; dd=np.angle(np.exp(1j*(ang-t))); s=np.abs(dd)<0.3
    cents.append((xx[s].mean(),yy[s].mean()))
cents=np.array(cents); cx,cy=cents.mean(0)
print('center',cx,cy,'slotR',np.hypot(cents[:,0]-cx,cents[:,1]-cy).round())
d=np.hypot(X-cx,Y-cy)
SR=228
sph=np.clip((SR-d)/8,0,1)  # v2: kürenin içi orijinal görselden olduğu gibi
slots=mask*np.clip((d-240)/8,0,1)*np.clip((370-d)/10,0,1)
# ark çizgileri: kürenin içinde ince parlak çizgiler
hp=np.clip((lum-blur(lum,4)-0.05)*7,0,1)*np.clip((SR-10-d)/15,0,1)
sphere=a*sph[...,None]
sphere=np.clip(sphere+blur(sphere.mean(2),18)[...,None]*np.array([0.35,0.75,1.0])*0.7*np.clip((d-SR+4)/10,0,1)[...,None],0,1)  # v2: küre orijinal, hale sadece dışında
slotL=a*slots[...,None]; slotL=np.clip(slotL*1.2+np.stack([blur(slotL[...,i],9) for i in range(3)],-1)*0.9,0,1)
arcs=np.clip(hp[...,None]*np.array([0.85,0.97,1.0]),0,1)
# gövde: soluk, koyu, ışıklar çıkarılmış
body=lum[...,None]+(a-lum[...,None])*0.4
body=np.clip(body,0,1)**1.35*(1-np.maximum(np.clip((SR+6-d)/8,0,1),slots)[...,None])
body=np.clip(body+np.array([-0.01,0,0.02],np.float32)*(1-lum[...,None]),0,1)
PW=int(w*0.06); OW=w+2*PW; OH=int(OW*1.33); PT=int(OH*0.37-cy)
def place(arr):
    c=np.zeros((OH,OW,3),np.float32); c[PT:PT+h,PW:PW+w]=arr
    yy,xx=np.mgrid[0:OH,0:OW].astype(np.float32)
    ex=np.minimum(xx-PW,PW+w-xx)/(w*0.1); ey=np.minimum(yy-PT,PT+h-yy)/(h*0.1)
    return c*np.clip(np.minimum(ex,ey),0,1)[...,None]
O=R+'ASSETS/bosscards/'
for n,arr,q in [('l15-body-v1',body,86),('l15-sphere-v2',sphere,92),('l15-slots-v1',slotL,90),('l15-arcs-v1',arcs,88)]:
    Image.fromarray((place(arr)*255).astype(np.uint8)).save(O+n+'.jpg',quality=q,subsampling=0)
print('src',OW,OH,'cx',(cx+PW)/OW,'cy',(cy+PT)/OH,'sr',SR/OW,'slotsang',[round(float(np.arctan2(c[1]-cy,c[0]-cx)),3) for c in cents])
