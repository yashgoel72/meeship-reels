# Rebuild the "Standard" photo of the run (Rs 73) at full size: B.jpg is the same photo with a warm tint, so fit the
# colours to the Standard thumbnail of our results screenshot.
import numpy as np
from PIL import Image
S=Image.open('/home/user/ms-post/frontend/public/showcase/lowest-shipping-results.png').convert('RGB')
# thumbnail 8 and 1 (screen px)
t8=S.crop((848,872,1192,1212));t1=S.crop((79,488,423,828));t2=S.crop((463,488,807,828))
t8.save('img/t8.png');t1.save('img/t1.png');t2.save('img/t2.png')
B=Image.open('/home/user/ft/tex/B.jpg').convert('RGB');print(B.size)
from itertools import combinations_with_replacement as cw
def feat(a):
    a=a.reshape(-1,3).astype(np.float64)/255;c=[np.ones(len(a))]+[a[:,i] for i in range(3)]+[a[:,i]*a[:,j] for i,j in cw(range(3),2)]+[a[:,i]*a[:,j]*a[:,k] for i,j,k in cw(range(3),3)]
    return np.stack(c,1)
m=np.zeros(t8.size[::-1],bool);h,w=m.shape;m[60:290,10:w-14]=1   # clear of the badges
X=feat(np.array(t1)[m]);Y=np.array(t8)[m]/255.
W,*_=np.linalg.lstsq(X,Y,rcond=None);print('fit err',np.abs(X@W-Y).mean()*255)
b=np.array(B)[14:-14,14:-14] # drop the thin edge line of the export
o=np.clip(feat(b)@W,0,1).reshape(b.shape);o=(o*255).astype(np.uint8)
im=Image.fromarray(o).resize((1200,1200),Image.LANCZOS)
im.save('img/std.jpg',quality=95)
z=Image.new('RGB',(1200,1200),(255,255,255));z.paste(im.resize((1080,1080),Image.LANCZOS),(60,60));z.save('img/z90.jpg',quality=95)
