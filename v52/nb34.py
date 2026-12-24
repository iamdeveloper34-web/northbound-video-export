import sys,json,subprocess,os
import cv2,numpy as np
from scenes34 import *
import scenes34 as SC
cv2.setNumThreads(1)
VM=json.load(open(os.path.dirname(os.path.abspath(__file__))+'/voice_map.json'))
def o(r):  # raw voice second -> output second
    for a,b,s in VM['seg'][::-1]:
        if r>=a-1e-6:return s+(r-a)
    return r
END=o(670.5)+7.0
FT='/home/claude/northbound-video-export/foot/v52/'
U=dict(x.split(':') for x in """a1:0-2.7 a2:0-2.4 a3:0-1.7 a4:.2-1.8 a5:.4-1.8 a6:.5-2.9 a7:0-1.3 a8:0-1.3 a9:0-1.4 a10:.7-2.6 a11:0-1.5 a12:0-1.5 a13:0-1.8 a15:.9-3.6 a16:.2-1.9 a17:1-3.4
s1:0-2.7 s2:0-2.6 s3:0-2.7 s4:0-2.6 s5:0-1.75 s6:.5-1.85 di1:0-5.9 di2:.5-5.4 ro1:1.6-5.95 ro3:0-5.4 ro4:0-2.75 ro5:.9-2.95 dz1:0-2.6 bb2:.3-2.4 bb3:1.5-2.75 bb4:.6-2.1 ca1:.4-5.95 ch1:1.2-5.95 hh1:.9-2.95 hh2:0-2.95 hh3:0-2 hh4:0-2.95 tk1:0-2.95 tk2:0-2.75 ld1:.3-2.85 ld2:1.9-4.95 ld3:0-4.95 dg1:.5-4.95
t2:2-4 t3:0-3.3 t5:0-3.1 t6:0-2.6 t7:1-2.95 mi1:0-1.2 m1:0-2.7 m2:.4-3.35 m4:0-2.75 m5:.1-2.7 m6:0-3.15 b1:2.1-4.9 b3:0-3.9 ab1:0-3.9 ab2:.1-3.9 ab3:0-3 l2:4.2-5.95 l3:.9-4.95 l4:0-4.95 k3:0-4.9 k4:0-5.9 k5:0-3.9 k6:0-4.9 k2:2.2-4.9
p1:0-3 p2:0-5.9 p3:0-1.7 p4:0-1.6 tr2:0-3.9 tr3:.5-3.95 n1:1.3-2.7 n2:0-3.9 n3:0-3.5 n5:0-1.2 n6:1.8-3.95 n7:0-4.9 n8:0-2.4 n9:1.3-2.95 fl1:0-4.25 fl2:0-1.65 fl3:0-2.55
ru1:2.5-4.1 ru2:0-2.35 ru3:.5-2.8 ru4:.6-2.4 ru5:0-2.6 ru6:0-1.7 ru7:.3-2.5 ru8:.3-1.85 ru9:0-1.9 ru0:0-1.7 sw1:0-5.9 sw2:0-5.9 sw3:0-5.9 sw4:0-5.9 kg1:0-6.9 kg2:0-4.9 kg3:0-5.9 kg4:0-4.9 kg5:0-5.9 tu1:0-7.9 tu2:0-5.9 to1:0-6.9 to2:0-5.9 na1:0-1.3 na2:0-1.52 kr1:1-3.95 kr2:1-4.95 kr3:0-3.9 em1:0-5.9 em2:0-3.95 dk1:0-7.9 dk2:0-5.9
g1:0-1.55 g3:0-2.55 g4:0-2.35 g5:0-1.75 g6:0-1.75 g7:0-1.95 g8:0-3.75 h1:.1-2.1 h1b:2.9-4.9 h2:.3-3.95 h3:.6-2.95 fe1:.6-3.55 il1:0-6.9 il2:0-7.9 il3:0-5.9 si1:0-5.9 si2:0-4.9 sk1:0-3.9 sk3:.8-2.95 sk4:.7-2.15 sv1:0-2.2 sv2:.2-2.9 sv3:0-1.55 sv4:0-2.95 e2:0-1.1""".split())
CP={'a':'East Shield · Polish General Staff · 2025','s':'Barrier storage, Poland · Polish General Staff · Jan 2026','SE':'East Shield site, Poland · Super Express · Nov 2026','bb':'Baobab · Super Express · Nov 2026','t':'Obstacle tests, Poland · Polska Zbrojna · 2024, archive','m':'Baobab-K · HSW · 2023, archive','b':'Exercise in Poland · Polska Zbrojna · 2024, archive','ab':'Abrams, Polish army · Polska Zbrojna · 2025, archive','l':'Leopard 2, Polish army · Polska Zbrojna · Nov 2026','k':'K2, Polish army · Polska Zbrojna · 17 Dec 2026','p':'Polish soldiers · Polska Zbrojna · Jan 2026','tr':'Training, Poland · Polska Zbrojna · 2024, archive','n':'Night patrol, Belarus border · Polska Zbrojna · 2025, archive','fl':'Night patrol, Belarus border · Polska Zbrojna · 2025, archive','ru':'Exercise in Russia · Russian MoD · 2021, archive','sw1':'Biebrza marshes, Poland · BMBMEDIA · 2020, archive','sw2':'Narew marshes, Poland · Just Fly Drone · 2016, archive','sw3':'Białowieża Forest, Poland · WatchMan · 2023, archive','sw4':'Białowieża Forest, Poland · WatchMan · 2023, archive','kg1':'Kaliningrad · "Russia, but really" · 2021, archive','kg2':'Kaliningrad · "Russia, but really" · 2021, archive','kg5':'Kaliningrad · "Russia, but really" · 2021, archive','kg3':'Baltiysk, Kaliningrad region · S. Prokoshkin · 2020, archive','kg4':'Baltiysk, Kaliningrad region · S. Prokoshkin · 2020, archive','tu1':'Donald Tusk · KPRM · 22 Dec 2026','tu2':'Donald Tusk, border guard post · KPRM · 23 Dec 2026','to1':'Cezary Tomczyk in parliament · Sejm · 17 Sep 2026','to2':'Cezary Tomczyk · MON · 2024, archive','na1':'NATO headquarters · NATO · Dec 2026','na2':'NATO headquarters · NATO · Feb 2026','kr':'Moscow · Kremlin · 9 May 2026','em':'Russian embassy, Warsaw · Fasolinka Waw · 2022, archive','dk':'East Shield press conference · MON · 21 Aug 2026','g':'Kaliningrad border · Polish Border Guard · Nov 2026','h':'Polish Border Guard · Dec 2026','fe':'Kaliningrad border fence · Polish Border Guard · 2023, archive','il1':'Il-76, Kaliningrad · D. Salamatin · 2019, archive','il2':'Il-76, Kaliningrad · Turist bez chemodana · 2020, archive','il3':'Il-76 · 2018, archive','si1':'Sirens in Lublin · adamwhiterex · 20 Nov 2026','si2':'Nowy Lipowiec, Poland · Radio Lublin · 20 Nov 2026','sk':'Counter-drone radar · APS · 2023, archive','sv':'SAN tests, Ustka · PGZ · Dec 2026','e':'East Shield · MON · Dec 2026','mi':'Obstacle tests, Poland · Polska Zbrojna · 2024, archive'}
import re
def grp(k):
    if k in CP:return k
    p=re.match(r'[a-z]+',k)[0]
    return 'SE' if p in('di','ro','dz','of','ca','ch','hh','tk','ld','dg') else p
ARCH=lambda k:'archive' in CP[grp(k)]
TXT="""0 ru5|2.3 M hook|6.5 I ditch|9.3 ro1|12.5 I strip|17.4 ro4|19.9 I mines|24.0 bb2|26.1 M rutka|32.8 kr1|35.6 kr2|39.2 ru3|41.9 ru4|44.2 hh3|46.0 di1|48.9 ro5|50.7 a6|52.3 S tease
55.9 g6|57.3 M kal|66.4 di2|69.9 H tank|74.6 l2|76.9 dz1|79.7 b3|83.0 p1|85.9 p2|90.0 dg1|94.2 ca1|98.0 a13|99.9 a16|102.0 tr3|105.4 l3
109.8 ru6|112.1 t5|114.4 H hedge|120.2 t6|122.5 t3|124.8 ro3|129.0 s2|132.2 s1|135.1 s4|137.8 a5|139.7 a2|142.2 a7|144.0 s5|146.0 s6|147.9 tk1|150.4 tk2|152.4 a10|154.8 dk1|157.5 a1|159.9 to1|164.5 a17|167.3 ld1|169.4 di2@2.8|171.8 hh4|174.3 I strip2
178.2 k6|181.0 p3|183.0 b1|186.2 m1|189.0 m5|191.2 a12|193.0 a4|195.0 k4|197.6 k5|201.5 ab2
205.2 mi1|206.7 a9|208.4 t7|211.0 fe1|213.4 tu1|219.4 e2|220.7 h3|223.5 bb3|225.1 bb4|226.9 ab1|229.6 tr2|231.9 g8|234.4 sw4|237.6 sw3|241.1 m4
244.4 H baobab|251.5 m2|254.6 m6|258.4 bb2|260.6 bb4|262.5 dk2|265.2 I order|275.3 m5|278.7 g5|280.5 n3|283.0 g4|285.4 n6
288.0 ru9|290.1 ru8|292.0 ru2|294.0 S molin|307.9 M 210|314.7 g7|317.0 h1b|319.0 fe1|321.5 hh1|324.0 hh4|326.9 ro3@2.4|330.3 s4|333.0 s2|335.6 dz1|338.9 ld2|342.0 tk2|344.4 a2|346.9 tk1|350.6 ca1@2.5
353.7 h3|356.0 a11|357.5 M 470|365.2 a9|366.9 a11|368.5 sw2|371.0 sw1|372.8 sw3|374.4 a6|376.6 s1|378.7 M bar|384.3 k3|386.9 sw4@2|389.7 S old|393.0 hh3|395.4 M around
401.3 sk3|404.2 si1|408.7 tu1@4|412.0 si2|416.3 sk1|420.0 sk4|421.9 sv1|424.6 sv2|427.3 to1@3.1|431.0 sv3|432.9 sv4|436.6 ro1@2.5|439.4 h1
441.4 n2|445.0 n8|447.6 fl3|450.2 M night|456.15 X tusk
456.15 h2|459.3 tu2|463.2 fl2|465.2 fl1|469.8 n7|474.0 kg5|477.7 n9|479.7 n1|481.4 g1|483.0 kg2|488.2 ro4|491.0 m1|493.8 fl1
498.4 kg4|501.4 kg1|503.95 X putin
503.95 M ukfr|510.0 kg3|513.5 kr2|518.0 M block|524.9 em1|530.6 em2|535.9 ru7|538.6 h2|540.6 P nolbert|544.0 M troops|552.0 na1|553.5 na2|555.4 kg1@3|558.6 p4|560.6 p2@3|562.6 ru1|564.4 a3|566.4 a8
567.9 hh2|571.2 M art5|577.4 na2|579.4 na1|581.1 l4|585.2 dk1@3|590.4 M balt|597.2 k2|599.1 X kk
599.1 dk2@2.6|602.4 k6@2|605.5 l3@1|609.4 ru3|611.4 I stop|615.3 a7|617.0 s5|619.2 s6|621.0 g4|623.4 a5|625.2 a12|626.9 p1|630.3 a1|633.1 ld3|637.8 sw2@3|640.4 sw1@2|643.2 il1|645.5 M il76|650.1 il2|652.4 I last|657.2 h1b|659.2 a17|661.8 l4|665.4 E end"""
SCN={'hook':m_hook,'rutka':m_rutka,'kal':m_kal,'210':m_210,'470':m_470,'bar':m_bar,'around':m_around,'night':m_night,'ukfr':m_ukfr,'block':m_block,'troops':m_troops,'art5':m_art5,'balt':m_balt,'il76':m_il76,'ditch':i_ditch,'strip':i_strip,'mines':i_mines,'strip2':i_strip2,'stop':i_stop,'order':i_order,'last':i_last,'molin':s_molin,'tease':s_tease,'old':s_old,'tank':h_tank,'hedge':h_hedge,'baobab':h_baobab}
SH=[];ins=0.0
its=[x.strip() for x in TXT.replace('\n','|').split('|') if x.strip()];used={};err=[]
off=0.0
for n,x in enumerate(its):
    p=x.split();r=float(p[0])
    if len(p)==3 and p[1]=='X':
        c=VM['clips'][p[2]];st={'tusk':456.15,'putin':503.95,'kk':599.1}[p[2]];seg=[s for a,b,s in VM['seg'] if abs(a-st)<.01][0];t=seg-(c[1]-c[0]+(.24 if p[2]=='kk' else .6));SH.append([t,'X',p[2]])
    else:
        t=o(r)
        if len(p)==2:
            k,_,i=p[1].partition('@');SH.append([t,'C',k,float(i) if i else None]);used[k]=used.get(k,0)+1
        else:SH.append([t,p[1],p[2]])
for i,s in enumerate(SH):
    s.insert(1,SH[i+1][0] if i+1<len(SH) else END)
    if s[1]-s[0]<=0:err.append(('order',s))
    if s[2]=='C':
        k=s[3];a,b=map(float,U[k].split('-'));a=a if s[4] is None else max(a,s[4]);d=s[1]-s[0];v=min(1,(b-a)/d);v=1.0 if v>.965 and (b-a)>=d*.965 else v;s[4]=a;s.append(v)
        if v<.70:err.append(('slow',round(s[0],1),k,round(d,2),round(b-a,2),round(v,2)))
for k,n in used.items():
    if n>2:err.append(('uses',k,n))
# ------------ overlays (raw voice seconds) -------------
WB=(1,1,1)
def T_(a,b,x,y,t1,t2,col=AM,s1=64,s2=32,al='l'):return (o(a),o(b),lambda g,t,d:tag(g,x,y,t1,t2,t,col,None,s1,s2,al,out=t-d+.25 if t>d-.25 else None))
def sec(a,n,t):return T_(a,a+3.4,110,84,n+' · '+t,'',AM,66)
def quote(a,b,t1,t2,who):return (o(a),o(b),lambda g,t,d:qbox(g,t,d,t1,t2,who))
def qbox(g,t,d,l1,l2,who):
    k=eo(t/.35)*(1-eo((t-d+.25)/.25));c=g.c
    if k<=0:return
    w=max(tw(c,l1,76,'OswaldHL700'),tw(c,l2,76,'OswaldHL700') if l2 else 0,tw(c,who,34,'OswaldHL500'))+90;h=250 if l2 else 160;y=H-110-h;c.save();c.new_path();c.rectangle(110,y,w*k,h);c.clip();c.rectangle(110,y,w,h);c.set_source_rgba(.024,.045,.09,.92);c.fill();c.rectangle(110,y,10,h);c.set_source_rgb(*AM);c.fill()
    c.select_font_face('OswaldHL700');c.set_font_size(76);c.set_source_rgb(1,1,1);c.move_to(150,y+90);c.show_text(l1)
    if l2:c.move_to(150,y+182);c.show_text(l2)
    c.select_font_face('OswaldHL500');c.set_font_size(34);c.set_source_rgb(1,.8,.4);c.move_to(150,y+h-22);c.show_text(who);c.restore()
def nowwait(g,t,d):
    c=g.c;q=1-eo((t-d+.25)/.25)
    for i,(s,col) in enumerate((('NOW',RD),('WAIT',(.13,.45,.85)))):
        k=back((t-.1-i*.45)/.35)*q
        if k<=0:continue
        x,y=560+i*800,470;c.save();c.translate(x,y);c.scale(k,k);c.new_path();c.rectangle(-330,-150,660,300);c.set_source_rgba(*col,.95);c.fill_preserve();c.set_line_width(8);c.set_source_rgb(1,1,1);c.stroke();c.select_font_face('OswaldHL700');c.set_font_size(200);e=c.text_extents(s);c.move_to(-e[2]/2-e[0],72);c.show_text(s);c.restore()
    k=eo((t-1.2)/.3)*q
    if k>0:big(g,'WRITE IT IN THE COMMENTS',W/2,760,72,(1,1,1),k)
def subs(g,t,d):
    c=g.c;k=back(t/.35)*(1-eo((t-d+.25)/.25));p=t>1.5
    if k<=0:return
    c.save();c.translate(W/2,820);z=k*(1-.06*max(0,1-abs(t-1.5)/.12));c.scale(z,z);c.new_path();c.rectangle(-300,-70,600,140);c.set_source_rgb(*((.35,.37,.4) if p else (.87,.08,.08)));c.fill();c.select_font_face('OswaldHL700');c.set_font_size(82);s='SUBSCRIBED' if p else 'SUBSCRIBE';e=c.text_extents(s);c.set_source_rgb(1,1,1);c.move_to(-e[2]/2-e[0],30);c.show_text(s);c.restore()
def subt(g,s,y=930):
    c=g.c;w=tw(c,s,54,'OswaldHL700');c.new_path();c.rectangle(W/2-w/2-26,y-58,w+52,82);c.set_source_rgba(0,0,0,.72);c.fill();c.select_font_face('OswaldHL700');c.set_font_size(54);c.set_source_rgb(1,1,1);c.move_to(W/2-w/2,y);c.show_text(s)
OV=[sec(56.0,'1','THE DITCH'),sec(110.0,'2','THE CONCRETE'),sec(205.5,'3','THE EMPTY LINE'),sec(288.4,'4','SEEN FROM SPACE'),sec(401.5,'5','THE LINE IN THE SKY'),sec(441.8,'6','THE NIGHT OF THE FLASHLIGHTS'),sec(498.7,'7','WHAT MOSCOW SEES'),sec(568.0,'8','BEFORE NATO DECIDES'),T_(609.7,612.7,110,84,'9 · IS THE TANK STOPPED?','',AM,66),
T_(9.4,12.4,110,800,'2 · CONCRETE TEETH','THREE ROWS',AM,74,34),T_(32.9,39.1,110,800,'MOSCOW DENIES IT','SAYS IT HAS NO PLAN TO ATTACK NATO',WB),
T_(41.9,46,110,780,'WOULD IT BE STOPPED?','IF THAT TANK CAME TOMORROW',AM,84,34),
T_(87.2,94.1,110,800,'TO BUY TIME','FOR A COUNTERATTACK · POLISH ARMY',AM),quote(94.2,97.9,'"IT\'S BETTER TO BE','PREPARED THAN SURPRISED"','Major Karol Frankowski, to Reuters'),
T_(103.0,109.6,110,800,'HOW MUCH TIME?','THAT DEPENDS ON WHAT COMES NEXT',AM),
T_(125.0,128.9,110,800,'THREE ROWS AT RUTKA','SHOWN: ANOTHER VIEW OF THE EAST SHIELD LINE',AM) if False else T_(125.0,128.9,110,800,'NOT ONE ROW. THREE.','AT RUTKA',AM),
T_(132.3,137.6,110,800,'PARKED BEHIND THE BORDER','NOT ON IT',AM),T_(137.9,143.9,110,800,'~300,000','CONCRETE BARRIERS PLANNED IN STORAGE BY MID-OCTOBER',AM,92),T_(145.3,148.2,110,800,'16 STORAGE SITES','BUILT BY AUGUST',AM,78),
T_(152.5,154.7,110,800,'EAST SHIELD','STARTED IN 2024',AM,78),T_(156.4,159.7,110,800,'10 BILLION ZŁOTY','FIRST ESTIMATE, 2024',WB,78),T_(163.6,169.2,110,800,'40 BILLION ZŁOTY','NOW · NEARLY $10 BILLION',RD,92),
(o(186.4),o(191),nowwait),T_(192.9,196.8,110,800,'I WILL NAME ONE OF YOU','IN THE NEXT VIDEO',AM,72),(o(199.4),o(202.4),subs),
T_(208.6,211.5,110,800,'OTTAWA CONVENTION','BANS ANTI-PERSONNEL MINES',AM),T_(211.7,213.4,110,800,'20 FEBRUARY','POLAND WALKED OUT',RD,78),T_(219.4,223.3,110,800,'WITHIN 48 HOURS','TUSK, 19 FEBRUARY',AM,84),T_(223.9,226.5,110,800,'NOW: HOURS','THE MILITARY',RD,92),
T_(226.8,229.5,110,800,'ANTI-TANK MINES','NEVER BANNED BY THE TREATY',WB),T_(234.5,241.0,110,800,'"DON\'T BRING THEM BACK"' if False else 'CAMPAIGNERS OBJECT','THEY CAN KILL CIVILIANS LONG AFTER A WAR',AM),
T_(253.2,258.2,110,800,'OVER 1 MILE LONG','ONE TRUCK, UNDER 30 MINUTES',AM,78),T_(258.5,262.4,110,800,'24 ORDERED','FIRST 5 ARRIVED IN JULY',AM,84),T_(278.9,284,110,800,'WHAT POLAND NEEDS','A WARNING, HOURS BEFORE',AM),(o(285.8),o(287.9),lambda g,t,d:big(g,'HOURS',W/2,620,230,AM,eo(t/.25))),
T_(317.4,321.3,110,800,'MARCIN WYRWAŁ','POLISH REPORTER WHO DROVE THE BORDER',WB),T_(327.0,330.2,110,800,'THE LINE JUST ENDS','IN THE MIDDLE OF A MEADOW · ANOTHER SITE SHOWN',RD),T_(330.6,335.5,110,800,'IN STORAGE','THE MINISTRY: CAN GO UP QUICKLY',WB),
T_(336.9,342.0,110,800,'A FEW KM IN A FEW DAYS','THE MAJOR AT THE BORDER',AM),T_(342.6,350.4,110,800,'1 KM: WEEKS OR MONTHS','MILITARY LOGISTICS OFFICER, TO ONET',RD),
T_(368.7,374.1,110,800,'~270 KM','SWAMPS, RIVERS AND OLD FOREST',AM,92),T_(374.3,378.6,110,800,'THE REST','BUILT, OR READY IN STORAGE',AM,78),
T_(404.4,408.6,110,800,'20 NOVEMBER','RUSSIAN CRUISE MISSILES CAME DOWN IN POLAND',RD,72),T_(408.8,411.8,110,800,'AN INTENTIONAL PROVOCATION','TUSK',WB),T_(412.0,416.2,110,800,'RUSSIA DENIED IT','',WB,72),
T_(421.4,427.2,110,800,'SAN','700 VEHICLES · OVER 200 SENSORS AND RADARS',AM,100),T_(431.0,436.5,110,800,'UP TO 24 MONTHS','THAT MEANS 2028',RD,84),T_(436.8,441.3,110,800,'GAPS ON THE GROUND','UNFINISHED IN THE SKY',AM),
T_(459.0,462.3,110,800,'PROVOCATION PREVENTED','ACCORDING TO TUSK',AM),T_(463.9,469.6,110,800,'RZECZPOSPOLITA','POLISH NEWSPAPER · UNNAMED OFFICIALS',WB),T_(470.0,477.5,110,800,'A STAGED ATTACK?','THE CLAIM: TO BLAME IT ON UKRAINE',RD),T_(479.2,482.4,110,800,'NO EVIDENCE PUBLISHED','BY POLAND',WB),
quote(483.0,488.1,'"YOU\'D HAVE TO','ASK THE RUSSIANS"',"Poland's minister for the security services"),T_(490.9,498.2,110,800,'HOW MANY HOURS?','THE MINES NEED A WARNING',AM,78),
T_(510.0,513.4,110,800,'CALLED A CRUDE FORGERY','LONDON ON THE TRANSCRIPT',WB,72),T_(513.8,517.9,110,800,'VALERY GERASIMOV',"RUSSIA'S TOP GENERAL · 18 DECEMBER",WB),T_(529.0,535.8,110,800,'"DANGEROUS ILLUSIONS"','RUSSIAN EMBASSY IN WARSAW · 22 DECEMBER',RD),T_(536.4,540.5,110,800,'BOTH SIDES SAY','THEY ARE ONLY DEFENDING THEMSELVES',WB),
T_(553.2,558.0,110,800,'NO SIGN OF AN ATTACK','SENIOR NATO OFFICIAL',WB),T_(560.8,567.0,110,800,'WEEKS vs YEARS','OUR READING: TROOPS RETURN FAST, WALLS DO NOT',AM,78),
T_(577.6,585.0,110,800,'32 COUNTRIES MUST DECIDE','WHAT HAPPENS WHILE THEY TALK?',AM),T_(586.8,590.3,110,800,'WŁADYSŁAW KOSINIAK-KAMYSZ',"POLAND'S DEFENSE MINISTER, CENTRE",WB),T_(599.5,605.4,110,800,'NOT AN ORDER','HE WOULD RECOMMEND IT',WB,78),
T_(615.5,623.0,110,800,'IT DEPENDS','TRUCKS · STORAGE · HOURS OF WARNING',AM,78),T_(623.2,626.6,110,800,"IT'S NOT A WALL. IT'S A CLOCK.",'EAST SHIELD',AM,72),T_(627.0,630.2,110,800,'3 THINGS TO WATCH','',AM,78),T_(630.6,637.7,110,800,'1 · 31 DECEMBER','470 KM PROMISED BY THE END OF THE YEAR',AM,72),T_(637.9,643.1,110,800,'HOW MUCH IS SWAMP?','AND HOW MUCH WAS BUILT?',AM),T_(643.4,645.5,110,800,'2 · THE CARGO PLANES','',AM,72),T_(655.2,655.3,0,0,'','') ,T_(657.3,660.1,110,800,'ONLY HOURS AWAY',"WARSAW'S SIGNAL",RD,78),(o(661.9),o(665.4),nowwait)]
OV=[v for v in OV if v[1]-v[0]>.2]
OV+=[(VM['clips']['tusk'][0]-.3,VM['clips']['tusk'][1]+.3,lambda g,t,d:(tag(g,110,110,'DONALD TUSK','PRIME MINISTER OF POLAND · 3 NOVEMBER 2026',t-.1,AM,None,60,32),subt(g,'"Individuals with flashlights."') if t>.25 else None)),
(VM['clips']['putin'][0]-.3,VM['clips']['putin'][1]+.3,lambda g,t,d:(tag(g,110,110,'VLADIMIR PUTIN','PRESIDENT OF RUSSIA · 10 DECEMBER 2026',t-.1,RD,None,60,32),subt(g,'"We will strengthen the military component',868) if t>.25 else None,subt(g,'for the defense of Kaliningrad."',950) if t>.25 else None)),
(VM['clips']['kk'][0]+.2,VM['clips']['kk'][1]+.1,lambda g,t,d:qbox(g,t,d,'"POLAND WILL PROVIDE','SUCH SUPPORT ON ITS OWN"','Władysław Kosiniak-Kamysz, 1 December 2026'))]
# ------------ frames -------------
CAPS={}
def fr(path,t,snap=False):
    """frame at time t (30 fps), blended between two frames when slowed"""
    c=CAPS.get(path)
    if c is None:
        ol=[q for q in CAPS if q.startswith('/')]
        if len(ol)>3:CAPS.pop(ol[0])[0].release()
        c=CAPS[path]=[cv2.VideoCapture(path),-1,{}]
        c.append(int(c[0].get(7)))
    x=max(t*30,0)+1e-6;x=round(x) if snap else x;i=int(x);f=x-i;out=[]
    for j in((i,i+1) if f>.08 else (i,)):
        j=min(j,c[3]-2)
        if j not in c[2]:
            if j!=c[1]+1:
                c[0].set(1,j)
            ok,im=c[0].read();c[1]=j
            if not ok:im=list(c[2].values())[-1]
            c[2][j]=im
            for q in[q for q in c[2] if q<j-2 or q>j+2]:del c[2][q]
        out.append(c[2][j])
    return out[0] if len(out)==1 or f<.08 else cv2.addWeighted(out[0],1-f,out[1],f,0)
FRS=lambda k,t,snap=False:fr(FT+k+'.mp4',t,snap)
NIGHT=np.clip((np.arange(256)/255.)**.70*255,0,255).astype(np.uint8)
VP='/home/claude/work/n34/v/'
def shot(n,T):
    s=SH[n];t=T-s[0];d=s[1]-s[0];k=s[2]
    if k=='C':
        key=s[3];im=FRS(re.sub('b$','',key) if key=='h1b' else key,s[4]+t*s[5],s[5]==1)
        if grp(key) in('n','fl'):im=cv2.LUT(im,NIGHT)
        z=1.0+.035*(t/d if n%2 else 1-t/d)
        im=cv2.warpAffine(im,np.float64([[z,0,W/2*(1-z)],[0,z,H/2*(1-z)]]),(W,H),flags=cv2.INTER_LINEAR);g=G(im);cap(g,CP['h' if key=='h1b' else grp(key)]);return g
    if k in 'MIS':return G(SCN[s[3]](t,d))
    if k=='H':return G(SCN[s[3]](t,d,FRS))
    if k=='P':
        global NB
        if 'NB' not in globals():NB=cv2.imread(VP+'o9_01.jpg')
        h,w=NB.shape[:2];z=max(W/w,H/h)*(1.03+.05*t/d);im=cv2.warpAffine(NB,np.float64([[z,0,W/2-w/2*z],[0,z,H/2-h*.47*z]]),(W,H),flags=cv2.INTER_AREA);g=G(im);tag(g,110,800,'GEN. KRZYSZTOF NOLBERT','POLISH ARMY',t-.3,WH,None,64,32);cap(g,'U.S. Navy via DVIDS · 2024, archive');return g
    if k=='X':
        if s[3]=='kk':
            g=G(cv2.convertScaleAbs(FRS('ab3',.1+t*.68),alpha=.8));cap(g,CP['ab']);return g
        f={'tusk':'CLIP1_OFFICIAL_KPRM_2026-11-03.mp4','putin':'CLIP2_OFFICIAL_KREMLIN_2026-12-10.mp4'}[s[3]];a=0.0 if s[3]=='tusk' else 3.95
        c=CAPS.get(f) or CAPS.setdefault(f,cv2.VideoCapture(VP+f));fp=c.get(5);c.set(1,int(max(a+t-.3,0)*fp));ok,im=c.read();h,w=im.shape[:2]
        x,y,cw=(0,0,w) if s[3]=='tusk' else (0,int(h*.27) if a+t-.3<4.80 else 0,int(w*.655));ch=int(cw*9/16);im=cv2.resize(im[y:y+ch,x:x+cw],(W,H),interpolation=cv2.INTER_LANCZOS4);g=G(im);cap(g,'KPRM · 3 November 2026' if s[3]=='tusk' else 'Kremlin · 10 December 2026');return g
    return end(t,d)
PCROP=lambda w:(int(w*.0),int(w*.0),int(w*.655))
def end(t,d):
    q=o(670.5)-SH[-1][0];im=cv2.LUT(FRS('k4',min(1.0+t*.40,5.8)),(np.arange(256)*(.75-.35*cl(t-.3))).astype(np.uint8));z=1.02+.004*t;g=G(cv2.warpAffine(im,np.float64([[z,0,W/2*(1-z)],[0,z,H/2*(1-z)]]),(W,H)))
    if t<3.0:tag(g,110,800,'ONE OF YOU WILL BE NAMED','IN THE NEXT VIDEO',t-.4,AM,None,72,34,out=t-2.7 if t>2.7 else None)
    a=eo((t-3.0)/.5)
    if a>0:
        big(g,'NORTHBOUND',W/2,470,190,(1,1,1),a);c=g.c;c.new_path();c.rectangle(W/2-430*a,510,860*a,10);c.set_source_rgb(*RD);c.fill()
        if t>3.8:big(g,'WHERE NATO MEETS RUSSIA' if False else 'NOW or WAIT? TELL ME BELOW',W/2,610,62,(1,.8,.4),eo((t-3.8)/.4))
        if t>4.4:
            k=back((t-4.4)/.35);c.save();c.translate(W/2,780);c.scale(k,k);c.new_path();c.rectangle(-260,-60,520,120);c.set_source_rgb(.87,.08,.08);c.fill();c.select_font_face('OswaldHL700');c.set_font_size(72);e=c.text_extents('SUBSCRIBE');c.set_source_rgb(1,1,1);c.move_to(-e[2]/2-e[0],27);c.show_text('SUBSCRIBE');c.restore()
    return g
def frame(T):
    n=max(i for i,s in enumerate(SH) if s[0]<=T+1e-4);g=shot(n,T)
    for a,b,f in OV:
        if a<=T<b:f(g,T-a,b-a)
    im=g.out()
    if T>END-.8:im=cv2.convertScaleAbs(im,alpha=max(0,(END-T)/.8))
    return im
def stats():
    r=dict(real=0,arch=0,map=0,ill=0,sat=0,hl=0);run=0;mx=0;w=None
    f4=dict(r)
    for s in SH:
        d=s[1]-s[0];k={'M':'map','I':'ill','S':'sat','H':'hl'}.get(s[2]) or ('arch' if (s[2]=='C' and ARCH(s[3])) else 'real');r[k]+=d
        if s[0]<240:f4[k]+=d
        run=run+d if k=='arch' else 0
        if run>mx and s[0]<240:mx=run;w=s[0]
    print('END',END,'shots',len(SH),{k:round(v,1) for k,v in r.items()},'first 4 min',{k:round(v,1) for k,v in f4.items()},'longest archive run',round(mx,1),w);print('ERR',*err,sep='\n')
if __name__=='__main__':
    m=sys.argv[1]
    if m=='c':stats()
    elif m=='s':
        r=[cv2.resize(frame(float(v)),(800,450),interpolation=cv2.INTER_AREA) for v in sys.argv[2:]]
        while len(r)%2:r.append(r[-1]*0)
        cv2.imwrite('/home/claude/work/n34/st.jpg',np.vstack([np.hstack(r[i:i+2]) for i in range(0,len(r),2)]),[1,86])
    elif m=='m':   # one still from the middle of every shot, numbered
        a,b=int(sys.argv[2]),int(sys.argv[3]);r=[]
        for i in range(a,min(b,len(SH))):
            s=SH[i];T=s[0]+(s[1]-s[0])*.62;f=cv2.resize(frame(T),(480,270),interpolation=cv2.INTER_AREA);cv2.putText(f,f'{i} {int(s[0]//60)}:{s[0]%60:04.1f} {s[3]}',(6,20),0,.55,(0,0,0),4);cv2.putText(f,f'{i} {int(s[0]//60)}:{s[0]%60:04.1f} {s[3]}',(6,20),0,.55,(0,255,255),1);r.append(f)
        while len(r)%4:r.append(r[0]*0)
        cv2.imwrite(sys.argv[4],np.vstack([np.hstack(r[i:i+4]) for i in range(0,len(r),4)]),[1,84])
    else:
        a,b=int(sys.argv[2]),int(sys.argv[3]);p=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r','30','-i','-','-c:v','libx264','-crf','21','-maxrate','7M','-bufsize','14M','-g','60','-preset','veryfast','-threads','1','-pix_fmt','yuv420p','-color_range','tv','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',sys.argv[4]],stdin=subprocess.PIPE)
        import time;t0=time.time()
        for i in range(a,b):
            p.stdin.write(cv2.cvtColor(np.ascontiguousarray(frame(i/30)),cv2.COLOR_BGR2RGB).tobytes())
            if i%600==0:print(i,round(time.time()-t0),flush=True)
        p.stdin.close();p.wait();print('done',a,b,flush=True)
