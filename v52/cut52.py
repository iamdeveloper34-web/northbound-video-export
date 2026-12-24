import subprocess,os,sys
sys.path.insert(0,'/home/claude/work')
from one import get
O='/home/claude/northbound-video-export/foot/v52/'
TR=(0,.12,.88,.88)   # logo top right -> crop
BR=(0,0,.86,.86)     # logo bottom right
L={
'r2_05':(None,'di1 189 6;di2 198.2 5.5;ro1 89.2 6;ro3 95.8 5.5;ro4 102 2.8;ro5 104.8 3;dz1 15.3 2.8;of1 167 7;of2 326 6;bb1 46 3;bb2 49.2 3;bb3 55.4 2.8;bb4 58.4 3;ca1 353.4 6;ch1 365.8 6;hh1 396.4 3;hh2 399.6 3;hh3 402.6 3;hh4 408.6 3;tk1 468 3;tk2 471 2.8;ld1 474 2.9;ld2 477 5;ld3 483.4 5;dg1 300.4 5'),
'r1_01':(None,'a1 0.2 3.2;a2 3.5 3.4;a3 11.2 1.7;a4 12.9 1.8;a5 14.7 1.8;a6 16.6 3.4;a7 20.2 1.9;a8 22.2 1.8;a9 27.8 1.8;a10 29.6 3.5;a11 35 1.8;a12 37 1.8;a13 39 1.8;a14 46.3 1.9;a15 72.4 3.6;a16 76.1 1.9;a17 85.3 3.4'),
'r1_03':(BR,'s1 0.1 2.8;s2 3 2.8;s3 6 2.8;s4 14 2.7;s5 27 1.8;s6 29 1.9'),
'r6_02':(TR,'t1 2.2 3.2;t2 6.5 6;t3 30 6.5;t4 72 6;t5 68.4 3.2;t6 128 3;t7 131.6 3;mi1 130.72 1.25'),
'r7_05':(TR,'b1 155 5;b2 142.6 3;b3 285.6 4;b4 161.5 3'),
'r7_01':(None,'m1 0 2.76'),'r7_02':(None,'m2 0.95 3.4'),'r7_03':(None,'m3 0 1.9'),'r7_04':(None,'m4 0 2.8;m5 3 2.9;m6 6 3.2'),
'o1_01':((0,.17,.88,.66),'k1 23.8 5;k2 171 5;k3 188 5;k4 283 6;k5 223 4;k6 257 5'),
'o1_02':(None,'l1 40.6 5;l2 431 6;l3 484 5;l4 0.4 5;l5 146 4'),
'o1_04':(TR,'ab1 117.6 4;ab2 127 4;ab3 155 4;ab4 132 3'),
'o2_01':(TR,'p1 31 3.2;p2 111 6;p3 121.6 3;p4 135 3.4'),
'o2_03':(TR,'n1 14.4 4;n2 37 4;n3 97.8 4;n4 158 6;n5 105 3;n6 89.6 4;n7 166 5;n8 181 5;n9 83 3;fl1 153.05 4.3;fl2 148.1 1.7;fl3 150 2.6'),
'o2_04':((0,.13,.86,.87),'tr1 141.6 4;tr2 291 4;tr3 321 4'),
'o3_02':(None,'ru1 2.7 4.5;ru2 27.9 2.4'),'o3_03':(None,'ru3 47.2 2.9;ru4 42.7 3;ru9 63.8 3'),'o3_04':(None,'ru5 4.9 3;ru6 33 1.9;ru7 25 2.8;ru8 23 1.9;ru0 36 1.9'),
'o4_01':((0,.02,1,.95),'sw1 27 6'),'o4_02':(None,'sw2 66 6'),'o4_03':(None,'sw3 185 6;sw4 150 6'),
'o5_01':(None,'kg1 14 7;kg2 83 5;kg5 280 6'),'o5_03':(None,'kg3 147 6;kg4 82 5'),
'o6_02':(None,'tu1 300 8'),'o6_01':(None,'tu2 240 6'),'o6_03':((0,.16,.86,.84),'to1 155 7'),'o6_04':(None,'to2 32 6'),
'o7_01':(None,'na1 0.1 1.8'),'o7_02':(None,'na2 170.6 3'),
'o8_01':(None,'kr1 15 4;kr2 35 5;kr3 30 4'),'o8_04':(None,'em1 60 6;em2 34 4'),
'r4_04':(None,'dk1 60 8;dk2 100 6'),
'r9_01':(None,'g1 0.3 1.6;g4 9.2 2.4;g5 12.3 1.8;g3 14 2.6'),'r9_02':(None,'g6 1 1.8;g7 5 2;g8 11.9 3.8'),'r9_04':(None,'h1 39.6 5;h2 26.8 4;h3 33.2 3'),
'r10_03':(None,'fe1 31 3.6'),
'r11_01':(None,'il1 11.5 7'),'r11_02':(None,'il2 12 8'),'r11_03':(None,'il3 25 6'),
'r12_01':(None,'si1 20 6'),'r12_03':(None,'si2 3.2 5'),
'r13_02':((0,0,1,.80),'sk1 15.2 4;sk2 42.8 2.3;sk3 83 3;sk4 93.6 2.2'),
'r13_05':(None,'sv1 14 3;sv2 34.4 3;sv3 42.4 1.6;sv4 40.2 3'),
'o2_02':((0,.17,.78,.83),'e1 5.8 1.5;e2 41 1.5'),
}
def dur(f):return float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f],capture_output=True,text=True).stdout)
for k in (sys.argv[1:] or L):
    c,cl=L[k];src=None
    for it in cl.split(';'):
        n,s,d=it.split();out=O+n+'.mp4'
        if os.path.exists(out):continue
        if src is None:src=get(k);wh=subprocess.run(['ffprobe','-v','error','-select_streams','v:0','-show_entries','stream=width,height','-of','csv=p=0',src],capture_output=True,text=True).stdout.strip().split(',')[:2];w,h=map(int,wh)
        pre=f'crop=iw*{c[2]}:ih*{c[3]}:iw*{c[0]}:ih*{c[1]},' if c else ''
        if h>w:vf=f'{pre}split[a][b];[a]scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,scale=480:270,gblur=9,eq=brightness=-0.14,scale=1920:1080[bg];[b]scale=-2:1080[fg];[bg][fg]overlay=(W-w)/2:0,fps=30,setsar=1'
        else:vf=pre+'scale=1920:1080:force_original_aspect_ratio=increase:flags=lanczos,crop=1920:1080,fps=30,setsar=1'
        if os.path.exists(out):os.remove(out)
        r=subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-ss',s,'-t',d,'-i',src,'-an','-filter_complex',vf,'-c:v','libx264','-crf','20','-preset','veryfast','-pix_fmt','yuv420p',out],capture_output=True,text=True)
        if r.returncode:print('ERR',n,r.stderr[:200])
    if src and os.path.getsize(src)>25e6:os.remove(src)
    print(k,'ok',flush=True)
