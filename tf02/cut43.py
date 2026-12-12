import subprocess,sys,os
from concurrent.futures import ThreadPoolExecutor
R='/home/claude/northbound-video-export/foot/tf02/raw/';O='/home/claude/northbound-video-export/foot/tf02/'
def F(p): return R+[f for f in os.listdir(R) if f.startswith(p)][0]
VE=(0.74,0.72,0.02,0.12)   # Vesti: drop top-right logo + bottom captions
LT=(0.86,0.66,0.07,0.07)    # LRT/LTV: drop top-right logo + lower thirds
TB=(1,0.80,0,0)            # drop bottom subtitles/lower third
AP=(0.84,0.84,0,0.16)      # AP logo top-right
TL=(0.88,0.88,0.12,0.12)   # top-left logo
CT=(0.84,0.70,0.08,0.13)   # vertical: drop top logo + bottom caption
L=[]
def A(code,src,starts,d,m='fill',c=None):
  for i,s in enumerate(starts): L.append((f'{code}{i+1}',src,s,d,m,c))
A('uf','h1_ustluga_fire_MONITORING_exilenova_plus_01',[0.3,6.8,13.3],6.4,'blur')
A('ug','h1_ustluga_fire_MONITORING_exilenova_plus_02',[0.2,5],4.8,'blur')
A('dl','h3_drone_launch_night_01',[18.2],5)
A('dm','h3_drone_launch_night_03',[1],5.5,'fill',CT)
A('dn','h3_drone_launch_night_03',[16.4],2.2,'fill',CT)
A('po','p1_02_mtp',[0.5,9,12.5,16,26,41,44.5,48,72,77],3.8)
A('nv','p1_01_novatek',[24.8,27.5,51.8,56,95,100,40.5],3.4,'fill',VE)
A('pr','p3_01_transneft',[19,95,158.3,172,231,337],5)
A('tk','p2_01_petersburg',[0.2],8)
A('tg','p2_02_stena',[48.5,52],3.4,'fill',TB)
A('ms','s1_ustluga_march_MONITORING_exilenova_02',[0.5,6,12,17,22,27,32,37,50,56],4.8)
A('mv','s1_ustluga_march_MONITORING_exilenova_01',[0.2],7.6,'blur')
A('ma','s1_ustluga_march_MONITORING_astra_03',[0.2],6.5,'blur')
A('nw','s2_ustluga_11nov_MONITORING_exilenova_01',[0.2,5.2],5)
A('nx','s2_ustluga_11nov_MONITORING_exilenova_02',[1,8,15,22,29,36,43],6,'blur')
A('ew','n8_russian-ew_01',[0.3,4,7.5,10.5,40,46.5,52.5],3.4)
A('ex','n8_russian-ew_02',[0.3,4.5,8.5,13,17.5,22],4)
A('bp','n4_baltic_air_policing_01',[41,46,51,60,66,72,79,85,91,98,104,110,116,121,137,142],4.8)
A('bq','n4_baltic_air_policing_02',[11,15,27,32,46],3.2)
A('br','n4_baltic_air_policing_03',[100,145,189,196,203],4.5)
A('rz','n3_rezekne-oil_LTV-Zinu-dienests_02',[109,126,176,193,209,262,277,293,310,327,464,528],4.5,'fill',LT)
A('vn','n5_vilnius-airport-alert_LRT',[301],4.0,'fill',LT)
A('vo','n5_vilnius-airport-alert_LRT',[593],2.2,'fill',LT)
A('nr','n7_narva-border-closed_01',[3,10,24,31,45,52,59,73,80,94,101,121,128,142,149,163],4.6,'fill',AP)
A('fm','c2_nb8',[1186,1830,2121],5)
A('ak','c1_akron',[0],3.5,'blur')
A('pq','p1_02_mtp',[20,30,34,37.5,55,58.5,62,65.5,69],3.4)
A('bs','n4_baltic_air_policing_01',[127,131,145.5],3.4)
A('ey','n8_russian-ew_02',[26,64,72],4)
A('tn','p2_02_stena',[59.5],3.2,'fill',TB)
A('ps','p3_01_transneft',[100,235.5],3.6)
A('bt','n4_baltic_air_policing_02',[39.5],3)
ONLY=set(sys.argv[1:])
def go(r):
  k,s,ss,d,m,c=r
  if ONLY and k not in ONLY: return
  pre=f'crop=iw*{c[0]}:ih*{c[1]}:iw*{c[2]}:ih*{c[3]},' if c else ''
  if m=='fill': fc=['-vf',pre+'scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,setsar=1,fps=30']
  else: fc=['-filter_complex',f'[0:v]{pre}split[a][b];[a]scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,boxblur=30:3,eq=brightness=-0.12[bg];[b]scale=-2:1080[fg];[bg][fg]overlay=(W-w)/2:0,setsar=1,fps=30']
  r=subprocess.run(['ffmpeg','-nostdin','-y','-loglevel','error','-ss',str(ss),'-i',F(s),'-t',str(d),'-an']+fc+['-c:v','libx264','-crf','21','-preset','veryfast','-pix_fmt','yuv420p',O+k+'.mp4'],capture_output=True,text=True)
  if r.returncode: print(k,r.stderr[-200:])
with ThreadPoolExecutor(6) as ex: list(ex.map(go,L))
print(len(L),'clips')
