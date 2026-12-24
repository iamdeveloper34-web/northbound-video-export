import math,os,urllib.request,concurrent.futures as cf
T='/home/claude/work/tl34/'
def tx(lo,z):return (lo+180)/360*2**z
def ty(la,z):r=math.radians(la);return (1-math.log(math.tan(r)+1/math.cos(r))/math.pi)/2*2**z
S=[(5,-34,68,74,32),(7,6,36,60.2,47),(8,13,30,57,49),(9,18,25,55.8,53),(10,19.2,23.2,55.4,53.9),(12,20.9,21.6,54.45,54.2),(13,21.08,21.42,54.39,54.27)]
J=[]
for z,a,b,n,s in S:
    for x in range(int(tx(a,z)),int(tx(b,z))+1):
        for y in range(int(ty(n,z)),int(ty(s,z))+1):J.append((z,x,y))
print(len(J))
def g(j):
    z,x,y=j;p=f'{T}{z}_{x}_{y}.jpg'
    if os.path.exists(p) and os.path.getsize(p)>200:return
    for k in range(4):
        try:
            d=urllib.request.urlopen(urllib.request.Request(f'https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless_3857/default/g/{z}/{y}/{x}.jpg',headers={'User-Agent':'Mozilla/5.0'}),timeout=30).read();open(p,'wb').write(d);return
        except Exception as e:err=e
    print('fail',j,err)
with cf.ThreadPoolExecutor(16) as e:list(e.map(g,J))
