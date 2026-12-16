from master import *
from PIL import Image,ImageDraw,ImageFont
from functools import lru_cache
from math import pi,sin,cos
base='/usr/share/fonts/truetype/lato/Lato-'
@lru_cache(None)
def font(n,b=False):return ImageFont.truetype(base+('Bold' if b else 'Regular')+'.ttf',n)
bg='#071525';fg='#f0f5fd';mut='#a7bfd6';cyan='#66ead5';gold='#ffbd71';edge='#274563'
def label(x,y,t,n=28,c=fg,b=False,anchor='mm'):
 assert font(n,b).getlength(t)<1250,(t,n)
 d.text((x,y),t,c,font=font(n,b),anchor=anchor)
def line(x,y,X,Y,c=edge,w=3):d.line((x,y,X,Y),c,w)
def dot(x,y,r,c=cyan):d.ellipse((x-r,y-r,x+r,y+r),fill=c)
def block(x,y,t,c=cyan,w=150):
 d.rounded_rectangle((x-w/2,y-35,x+w/2,y+35),14,fill='#102a42',outline=c,width=2)
 label(x,y,t,27,c,True)
def chart(idx,j,t):
 if idx==0:
  for a,(name,v) in enumerate([('Expected','111'),('Reported','110' if j<3 else '111')]):
   y=273+125*a;label(726,y,name,25,mut,False,'lm')
   for k,ch in enumerate(v):
    x=902+83*k;block(x,y,ch,gold if k==2 and a else cyan,64)
  line(1135,273,1170,273);line(1170,273,1170,398);line(1135,398,1170,398)
  dot(1170,335,10+6*sin(t*4),gold);label(958,510,'Alarm despite agreement' if j>=3 else 'A genuine discrepancy',29,gold,True)
 if idx==1:
  for b in range(2):
   y=260+b*176
   for k in range(83):
    theta=k*.076; x=949+196*cos(theta);Y=y+63*sin(theta)
    if b or k%6==0:dot(x,Y,3 if b else 6,cyan if b else mut)
   dot(949,y,11,gold);dot(949+196*cos(t),y+63*sin(t),11,cyan)
  label(949,162,'Observations',25);label(949,552,'Candidate orbit',25)
 if idx==2:
  pts=[(952,214),(1118,441),(785,441)]
  for a in range(3):
   x,y=pts[a];X,Y=pts[(a+1)%3];line(x,y,X,Y,edge,5);u=t*.5%1;dot(x+u*(X-x),y+u*(Y-y),7,gold)
  for n,(x,y) in enumerate(pts):block(x,y,['People','Software','Hardware'][n],gold if n==(j-1)%3 else cyan,177)
  label(952,546,'Measure the return path',26,mut)
 if idx==3:
  for a in range(2):
   for k in range(60):
    h=5+(12+52*math.exp(-((k-(8+39*a))/8)**2))*(.55+.45*sin(k*3+t*3))
    x=730+k*7;y=249+188*a;line(x,y-h,x,y+h,cyan if a==0 else gold,4)
   for k,z in enumerate(['I','said','today']):label(787+150*k,345+183*a,z,30,gold if k==a*2 else fg,k==a*2)
 if idx==4:
  for k,word in enumerate(['that','there']):
   x=819+252*k;block(x,242,word,cyan);line(x,290,x,399);dot(x,290+t*55%103,8,gold)
   if not k:
    d.rounded_rectangle((x-5,421,x+62,480),15,outline=cyan,width=5)
    d.rounded_rectangle((x-43,410,x+39,493),9,fill=bg,outline=cyan,width=5)
   else:
    for off in [-34,0,34]:line(x-76,450+off,x+76,450+off,gold,6)
    for off in [-70,70]:line(x+off,401,x+off,499,gold,5)
   label(x,547,['Object','Destination'][k],24,mut)
 if idx==5:
  for k in range(3):
   x=767+190*k;line(957,203,x,341);line(x,341,957,490)
   u=t*.6%1;dot(957+(x-957)*u,203+u*138,7,cyan);dot(x+(957-x)*u,341+149*u,7,gold)
   block(x,341,['A','B','C'][k],cyan,100)
  block(957,203,'Split',mut);block(957,490,'Verify',gold)
 if idx==6:
  d.rounded_rectangle((738,194,1168,506),18,outline=edge,width=4)
  for y in [247,295,416,456]:line(780,y,1115 if y!=295 else 933,y,edge,9)
  label(783,357,'receive' if j>=2 else 'recieve',45,fg,True,'lm')
  for k in range(147):dot(783+k,390+3*sin(k*.45+t),2,cyan if j>=2 else gold)
  if int(t*2)%2:line(951,337,951,380,cyan)
 if idx==7:
  for k,word in enumerate(['Hours saved','Fees paid','Code reused']):
   y=223+125*k;dot(775,y,27,edge);label(775,y,str(k+1),25,cyan,True);label(830,y,word,33,fg,True,'lm')
   line(740,y+56,1148,y+56);line(740,y+56,740+(t*83+k*116)%405,y+56,cyan if k==j%3 else gold)
 if idx==8:
  block(782,300,'1 ft',cyan,130);block(1115,300,'1 m' if j<2 else '0.3048 m',gold,178)
  line(850,300,1026,300);dot(855+t*76%161,300,7,gold)
  for k in range(21):line(745+20*k,412,745+20*k,428+9*(k%5==0),mut,2)
  line(745,412,1145,412,mut);line(745,462,867,462,cyan,7);line(745,494,1145,494,gold,7)
  label(937,206,'A unit crosses the boundary',26,mut)
fps=12
for idx,item in enumerate(json.load(open(out/'index.json'))['tv']):
 slug=item['id'];path=out/(slug+'.mp4')
 if path.exists() and path.stat().st_size>50000:continue
 frames=math.ceil(item['seconds']*fps)
 cmd=['ffmpeg','-loglevel','error','-y','-filter_threads','2','-f','rawvideo','-pix_fmt','rgb24','-s','1280x720','-r',str(fps),'-i','-','-i',str(out/(slug+'.m4a')),'-c:v','libx264','-threads','3','-preset','veryfast','-crf','19','-pix_fmt','yuv420p','-g','24','-c:a','copy','-movflags','+faststart',str(path)]
 with sp.Popen(cmd,stdin=sp.PIPE) as enc:
  for k in range(frames):
   t=k/fps;j=max([0]+[n for n,c in enumerate(item['cues']) if t>=c['start_sec']-.15])
   img=Image.new('RGB',(1280,720),bg);d=ImageDraw.Draw(img)
   label(68,59,'OpenIE    /    RESEARCH TV',24,cyan,True,'lm')
   label(1201,59,item['kind'].upper()+'     /     16 DEC 2026',21,mut,True,'rm')
   line(68,110,1200,110)
   label(68,205,item['title'],29,gold,True,'lm')
   text=item['cues'][j]['title']
   words=textwrap.wrap(text,width=17,break_long_words=False)
   for n,w in enumerate(words):
    size=62
    while font(size,True).getlength(w)>578:size-=2
    label(65,295+n*76,w,size,fg,True,'lm')
   for a in range(len(item['cues'])):line(70+76*a,570,132+76*a,570,cyan if a<=j else edge,6)
   chart(idx,j,t)
   label(68,657,'CHAPTER   %02d   /   %02d'%(j+1,len(item['cues'])),20,mut,True,'lm')
   label(1201,657,'research.joulesperbit.ai',23,mut,False,'rm')
   line(0,714,k*1280/frames,714,cyan,10)
   if k==9:img.save(out/(slug+'.jpg'),quality=91)
   enc.stdin.write(img.tobytes())
  enc.stdin.close();assert enc.wait()==0
 print(slug,flush=True)
