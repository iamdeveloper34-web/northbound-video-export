// ======================= NB15: Russia hits Ukraine's grid 40 times in 3 days — Ukraine's drones hit its explosives plant =======================
// V entries are filled in when the owner's footage arrives. Until then FT() draws a labelled placeholder (preview only — never rendered).
Object.assign(V,{
 rep1:['foot/nb15/rep1.mp4','Energy workers repairing the grid, Ukraine'],
 rep2:['foot/nb15/rep2.mp4','Energy workers at night, Odesa region'],
 tent1:['foot/nb15/tent1.mp4','Heating point during blackouts, Odesa region · State Emergency Service of Ukraine'],
 tent2:['foot/nb15/tent2.mp4','Heating point, Kyiv (archive) · State Emergency Service of Ukraine'],
 road:['foot/nb15/road.mp4','Night traffic, Ukraine (illustrative)'],
 f16:['foot/nb15/f16.mp4','Ukrainian Air Force F-16 · Ukrainian Air Force'],
 shahed:['foot/nb15/shahed.mp4','Shahed-type drone intercepted · Ukrainian Air Force'],
 icpt:['foot/nb15/icpt.mp4','Interceptor-drone crews · Ukrainian Air Force'],
 sting:['foot/nb15/sting.mp4','Interceptor drone footage · Ukrainian Air Force'],
 mfg:['foot/nb15/mfg.mp4','Mobile air-defence group (archive) · Ukrainian Air Force'],
 zap1:['foot/nb15/zap1.mp4','Zaporizhzhia after a Russian strike (archive) · State Emergency Service of Ukraine'],
 zap2:['foot/nb15/zap2.mp4','Zaporizhzhia after a Russian strike (archive) · State Emergency Service of Ukraine'],
 zap3:['foot/nb15/zap3.mp4','Zaporizhzhia after a Russian strike (archive) · State Emergency Service of Ukraine'],
 zap4:['foot/nb15/zap4.mp4','Zaporizhzhia after a Russian strike (archive) · State Emergency Service of Ukraine'],
 rumod:['foot/nb15/rumod.mp4','Russian MoD footage — Russian aerial bomb strikes'],
 kbr1:['foot/nb15/kbr1.mp4','SBU strike on the Crimean Bridge, 17 Nov 2026 · Security Service of Ukraine'],
 kbr2:['foot/nb15/kbr2.mp4','SBU strike on the Crimean Bridge, 17 Nov 2026 · Security Service of Ukraine'],
 icpt2:['foot/nb15/icpt2.mp4','Interceptor-drone footage · Ukrainian Air Force'],
 sky:['foot/nb15/sky.mp4','Air defence intercept, Ukraine (archive) · Ukrainian Air Force'],
 kbr3:['foot/nb15/kbr3.mp4','SBU strike on the Crimean Bridge, 17 Nov 2026 · Security Service of Ukraine'],
 dz:['foot/nb15/dz.mp4','Dzerzhinsk, night of 4 Dec 2026 · social media video, unverified']});
Object.assign(HLR,HL33);
const Q3={dz:[43.40,56.245],yug:[43.22,56.285],nn:[44.00,56.33],nnair:[43.78,56.23],mos:[37.62,55.75],
 kyiv:[30.52,50.45],dnipro:[35.05,48.46],zap:[35.14,47.84],cher:[32.06,49.44],cherdam:[32.10,49.43],bc:[30.11,49.80],khar:[36.23,49.99],
 slov:[37.60,48.85],kram:[37.56,48.72],temr:[37.38,45.28],belbek:[33.57,44.69],kacha:[33.55,44.78],sev:[33.52,44.60],moroz:[31.04,59.97],
 launch:[34.8,50.95],uaE:[35.6,50.2]};
const _pc0=photoCard;photoCard=function(key,x,y,w,t,t0,src){return _pc0(key,x,y,w*(1+0.12*Math.max(0,Math.min(1,(t-t0)/12))),t,t0,src);};
// preview placeholder for a footage slot
function FT(lab,t,s){bg(.94);const a=A(t,s.t0,.3);ctx.save();ctx.globalAlpha=a;ctx.strokeStyle='rgba(255,190,40,.8)';ctx.setLineDash([18,12]);ctx.lineWidth=4;ctx.strokeRect(260,250,W-520,H-500);ctx.restore();
 txt('FOOTAGE SLOT',W/2,H/2-40,{size:34,font:'Inter',weight:800,align:'center',ls:8,a,color:C.amber});txt(lab,W/2,H/2+30,{size:52,align:'center',a,color:C.white});}
// documentary statement: screenshot (exact text highlighted) + round photo; placeholder until the screenshot exists
function stmt(key,ph,flag,name,role,t,s,col=C.cyan,o={}){bg(o.bg??.78);if(!IMG[key]){FT('STATEMENT · '+key.replace('img_',''),t,s);if(ph)PP(t,s,250,H/2-60,120,ph,flag,name,role,s.t0+.05,col);return;}
 if(ph){photoCard(key,W/2+225,H/2+10,o.w||1350,t,s.t0+.15,o.src||'');PP(t,s,250,H/2-60,120,ph,flag,name,role,s.t0+.05,col);}else photoCard(key,W/2,H/2+10,o.w||1560,t,s.t0+.15,o.src||'');}
function q2(str,src,t,s,col=C.white,size=74,y=H/2-30){kin(str,W/2,y,t,s.t0+.15,s.t1+.3,size,col,{ls:2});txt(src,W/2,y+62,{size:26,align:'center',a:A(t,s.t0+.6),color:C.amber,ls:3});}
function grid3(t,t0,fa=.3){['Zaporizhzhia','Dnipropetrovsk','Kyiv'].forEach((n,i)=>oblast(n,t,t0+i*.35,C.red,fa));}
function dnipro(t,t0,col='rgba(80,170,255,.9)'){bline([[30.45,51.45],[30.55,50.6],[30.75,50.2],[31.6,49.75],[32.4,49.2],[33.4,49.05],[34.3,48.6],[35.05,48.46],[35.14,47.84],[34.6,47.45],[33.6,46.9],[32.6,46.65]],t,t0,col,{w:7,dur:1.6});}
function hookRoute(t,t0){drones(Q3.launch,Q3.dz,t,t0,5,{dur:3.4,sp:.5,gap:.3,noHit:true,L:70,bend:.05,col:C.cyan});}
// ---------------- HOOK ----------------
B('Russia hits Ukraine\'s grid forty','zap4',0,(t,l,s)=>{dim(.42);counter(40,W/2,H/2-40,t,s.t0+.2,s.t0+1.6,{size:200,color:C.red,suf:' STRIKES'});txt('ON UKRAINE’S GRID · 3 DAYS',W/2,H/2+70,{size:44,align:'center',a:A(t,s.t0+.8),color:C.white,ls:6});});
B('Now Ukraine\'s drones hit its','dz',7.6,(t,l,s)=>{dim(.1);chip('DZERZHINSK, RUSSIA · 4 DEC',0,330,t,s.t0+.2,C.red);});
S('Two in the morning, Thursday,',[39.5,54.0,4.8,5.0],(t,l,s)=>{hl('643',t,s.t0-1,C.red,'',{fa:.1});hl('804',t,s.t0-1,C.amber,'',{fa:.12});ruler(Q3.launch,Q3.dz,'~730 KM FROM UKRAINE',t,s.t0+.2,C.cyan);pin(Q3.mos,t,s.t0+.6,C.white,50);cname([37.62,55.35],'MOSCOW',t,s.t0+.6,{size:26});site(Q3.dz,'DZERZHINSK','~400 km east of Moscow',t,s.t0+1.2,{col:C.red,dx:150,dy:-90});clockT('02:00',W-260,200,t,s.t0+.1,C.white);});
S('In the Russian city of',[43.6,56.28,9.0,9.4],(t,l,s)=>{night(.4);site(Q3.dz,'DZERZHINSK','Chemical & explosives industry city',t,s.t0+.2,{col:C.red,dx:-240,dy:-110});radar(Q3.dz,120,t,s.t0+.3,{n:1,col:C.red});pin(Q3.nn,t,s.t0+.7,C.white,50);cname([44.0,56.4],'NIZHNY NOVGOROD',t,s.t0+.7,{size:24});cname([43.75,56.17],'OKA RIVER',t,s.t0+1.1,{size:20,col:'rgba(140,200,255,.9)'});});
B('Then the explosions start.','dz',9.3,(t,l,s)=>{dim(.1);chip('EXPLOSIONS · DZERZHINSK',0,330,t,s.t0+.2,C.red);});
S('Residents film fire over the',[43.40,56.245,12.2,12.5],(t,l,s)=>{night(.35);fireG(...pr(Q3.dz),100,t,1);site(Q3.dz,'SVERDLOV PLANT','Explosives maker · Dzerzhinsk',t,s.t0+.3,{col:C.red,dx:-200,dy:-140});APX('Satellite map · location only');});
S('Fourteen kilometres away, more blasts,',[43.31,56.265,11.0,11.2],(t,l,s)=>{night(.35);fireG(...pr(Q3.dz),60,t,.7);ruler(Q3.dz,Q3.yug,'14 KM',t,s.t0+.2,C.amber);site(Q3.yug,'YUGANETS ARSENAL','Defence Ministry (approx. location)',t,s.t0+1,{col:C.amber,dx:-220,dy:-120});ping(Q3.yug,t,s.t0+1.2,C.amber,80);},{shk:[[1.3,.6]]});
S('Russia\'s Defence Ministry says three',[40,54,4.2,4.4],(t,l,s)=>stmt('img_ss_mod332',null,null,'','',t,s,C.red,{src:'DPA VIA YAHOO NEWS'}));
S('The Nizhny Novgorod region was',[43.9,56.3,7.2,7.4],(t,l,s)=>{oblast('NizhnyNovgorod',t,s.t0,C.red,.25);site(Q3.dz,'DZERZHINSK','',t,s.t0+.4,{col:C.red,dx:-160,dy:-90});pin(Q3.nn,t,s.t0+.6,C.white,60);});
S('And the plant on fire',[39.5,52.5,5.0,5.2],(t,l,s)=>{hl('804',t,s.t0-1,C.amber,'',{fa:.15});strike(Q3.dz,Q3.dnipro,t,s.t0+.3,2.6,{col:C.red,dash:[14,10],noHit:true,bend:.1});chip('EXPLOSIVES → BOMBS → UKRAINE (UKRAINIAN REPORTS)',0,330,t,s.t0+.4,C.amber);});
B('Because for three days before','rep2',0,(t,l,s)=>{dim(.2);});
B('And what happens next could','rep1',13,(t,l,s)=>{dim(.2);});
// ---------------- WHAT RUSSIA IS HITTING ----------------
S('Here is what Russia is',[33.0,49.0,5.6,5.8],(t,l,s)=>{grid3(t,s.t0,.28);kin('THE BLACKOUT WAR',W/2,H/2-30,t,s.t0+.2,s.t1+.3,120,C.white,{ls:8});},{sx:[[0,'whoosh_long',-20]]});
S('On Wednesday, Ukraine\'s energy minister,',[31.5,49,5.6,5.8],(t,l,s)=>stmt('img_ss_shmyhal40','ph_shmyhal','flag_ua','DENYS SHMYHAL','UKRAINE’S ENERGY MINISTER',t,s,C.amber,{src:'LB.UA'}));
B('In the first three days','zap1',15,(t,l,s)=>{dim(.3);counter(40,W-300,230,t,s.t0+.2,s.t0+1.4,{size:120,color:C.red,suf:'+'});txt('STRIKES ON ENERGY · 3 DAYS',W-300,300,{size:28,align:'center',a:A(t,s.t0+.6),color:C.white,ls:4});});
S('The heaviest blows fell on',[33.2,48.6,6.4,6.6],(t,l,s)=>{grid3(t,s.t0+.1,.38);ping(Q3.zap,t,s.t0+.4,C.red,50);ping(Q3.dnipro,t,s.t0+.7,C.red,50);ping(Q3.kyiv,t,s.t0+1.0,C.red,50);chip('MOST STRIKES: SOUTH, CENTRE, CAPITAL',0,330,t,s.t0+.4,C.red);cname([36.3,47.25],'ZAPORIZHZHIA',t,s.t0+.3,{size:28});cname([34.2,48.85],'DNIPROPETROVSK',t,s.t0+.6,{size:28});cname([30.3,51.35],'KYIV',t,s.t0+.9,{size:28});});
B('And Shmyhal said something worse.','rep1',4,(t,l,s)=>{dim(.2);});
S('Russia, he said, is now',[31.5,49,5.6,5.8],(t,l,s)=>stmt('img_ss_shmyhal_crews','ph_shmyhal','flag_ua','DENYS SHMYHAL','UKRAINE’S ENERGY MINISTER',t,s,C.amber,{src:'LB.UA'}));
B('Engineers go out to fix','rep2',7,(t,l,s)=>{dim(.2);});
B('Then a second strike comes.','zap3',17,(t,l,s)=>{dim(.2);chip('SECOND STRIKE ON THE SAME SITE',0,330,t,s.t0+.2,C.red);});
B('Fix it, and it gets','zap2',5,(t,l,s)=>{dim(.2);chip('FIX IT — HIT AGAIN',0,330,t,s.t0+.2,C.red);});
S('By Thursday, the national grid',[31.5,49,5.6,5.8],(t,l,s)=>stmt('img_q_ukrenergo',null,null,'','',t,s,C.amber,{src:'EUROMAIDAN PRESS'}));
B('For hours at a time,','tent1',0,(t,l,s)=>{dim(.2);});
S('On the same morning, damaged',[35.3,49.2,6.6,6.8],(t,l,s)=>{oblast('Dnipropetrovsk',t,s.t0+.1,C.red,.35);oblast('Kharkiv',t,s.t0+.5,C.red,.35);pin(Q3.dnipro,t,s.t0+.3,C.white,60);cname([35.05,48.2],'DNIPRO',t,s.t0+.3,{size:30});chip('EMERGENCY BLACKOUTS',0,330,t,s.t0+.3,C.red);});
S('Russia\'s own military reports said',[32.5,49.2,6.4,6.6],(t,l,s)=>{site(Q3.bc,'BILA TSERKVA','Substation · Russian claim',t,s.t0+.2,{col:C.red,dx:-200,dy:-100});site(Q3.dnipro,'DNIPRO','Substation · Russian claim',t,s.t0+.6,{col:C.red,dx:150,dy:-100});});
B('And the cold has barely','tent2',5,(t,l,s)=>{dim(.2);});
S('Ukraine\'s engineers say they had',[31.5,49,5.6,5.8],(t,l,s)=>stmt('img_ss_15m','ph_shmyhal','flag_ua','DENYS SHMYHAL','UKRAINE’S ENERGY MINISTER',t,s,C.amber,{src:'LB.UA'}));
S('A United Nations commission of',[31.8,48.9,5.4,5.9],(t,l,s)=>{alerts(t,s.t0,C.red,.6);dim(.55);q2('“CRIMES AGAINST HUMANITY”','UN Commission of Inquiry on Ukraine · October 2026',t,s,C.white,78);});
S('Moscow says it hits only',[37.62,55.75,6.2,6.4],(t,l,s)=>{hl('643',t,s.t0-1,C.red,'',{fa:.1});pin(Q3.mos,t,s.t0+.2,C.red,70);chip('MOSCOW: “MILITARY TARGETS ONLY”',0,330,t,s.t0+.3,C.red);});
// ---------------- BRIDGES ----------------
B('But the grid is not','road',0,(t,l,s)=>{dim(.35);kin('THE BRIDGES',W/2,H/2-30,t,s.t0+.2,s.t1+.3,120,C.white,{ls:8});},{sx:[[0,'whoosh_long',-20]]});
S('On Wednesday night, Ukraine\'s government',[32.5,48.8,5.9,6.1],(t,l,s)=>{hl('804',t,s.t0-1,C.amber,'',{fa:.12});[[35.14,47.84],[36.23,49.99],[28.66,50.25],[30.73,46.48],[30.52,50.45],[34.8,50.91],[32.62,46.64]].forEach((p,i)=>ping(p,t,s.t0+.2+i*.25,C.red,50));chip('7 REGIONS · BRIDGES, RAILWAYS, POWER',0,330,t,s.t0+.3,C.red);});
S('Guided bombs were dropped on',[32.9,49.1,6.7,6.9],(t,l,s)=>{dnipro(t,s.t0);cname([33.9,49.75],'DNIPRO RIVER',t,s.t0+.6,{size:26,col:'rgba(140,200,255,.95)'});[[Q3.kyiv,'KYIV',[-1.1,.2]],[Q3.cher,'CHERKASY',[-1.6,0]],[Q3.dnipro,'DNIPRO',[1.3,.25]],[Q3.zap,'ZAPORIZHZHIA',[1.9,-.15]]].forEach(([p,n,o],i)=>{ping(p,t,s.t0+.8+i*.3,C.white,22);cname([p[0]+o[0],p[1]+o[1]],n,t,s.t0+.8+i*.3,{size:24});});chip('BRIDGE CITIES ON THE DNIPRO',0,330,t,s.t0+.4,C.cyan);});
S('In the city of Zaporizhzhia,',[35.14,47.84,9.0,9.3],(t,l,s)=>{site([35.11,47.86],'ZAPORIZHZHIA BRIDGE','Hit by an aerial bomb · 3 Dec',t,s.t0+.2,{col:C.red});});
S('Two days earlier, a Russian',[32.1,49.43,8.2,8.4],(t,l,s)=>{site(Q3.cherdam,'CHERKASY DAM BRIDGE','Hit by a Russian missile · 1 Dec',t,s.t0+.2,{col:C.red,dx:160,dy:-120});});
B('The road was closed, and','road',12,(t,l,s)=>{dim(.2);chip('ROAD CLOSED · LONG DETOURS',0,330,t,s.t0+.2,C.amber);});
S('Zelensky said the damage, and',[31.5,49,5.6,5.8],(t,l,s)=>stmt('img_ss_cherkasy','ph_zel','flag_ua','VOLODYMYR ZELENSKY','PRESIDENT OF UKRAINE',t,s,C.cyan,{src:'MEDUZA'}));
S('In Kyiv, Russia began striking',[30.56,50.45,10.0,10.2],(t,l,s)=>{oblast('KyivCity',t,s.t0,C.amber,.08);[[[30.53,50.487],'NORTHERN BRIDGE',C.red],[[30.545,50.466],'PODILSKYI BRIDGE',C.red],[[30.559,50.445],'METRO BRIDGE · NOT HIT',C.cyan],[[30.585,50.395],'SOUTHERN BRIDGE',C.red]].forEach(([p,n,c],i)=>site(p,n,c===C.red?'Hit 17 Nov':'',t,s.t0+.4+i*.35,{col:c,dx:i%2?-300:260,dy:[-90,-40,40,90][i]}));chip('KYIV BRIDGES · STRIKES SINCE OCTOBER',0,330,t,s.t0+.3,C.red);});
S('Since then, five of the',[31.5,49,5.6,5.8],(t,l,s)=>stmt('img_ss_kyivbridges',null,null,'','',t,s,C.amber,{src:'THE KYIV INDEPENDENT'}));
S('Most hits so far have',[30.55,50.45,9.6,9.8],(t,l,s)=>{oblast('KyivCity',t,s.t0-1,C.amber,.1);chip('MOSTLY ROAD SURFACES DAMAGED',0,330,t,s.t0+.2,C.amber);});
S('But each time the air',[30.55,50.45,9.8,10.0],(t,l,s)=>{oblast('KyivCity',t,s.t0-1,C.red,.14);chip('ALERT = ALL BRIDGES CLOSED',0,330,t,s.t0+.2,C.red);});
S('The Dnipro cuts Ukraine in',[31.8,48.9,5.5,5.7],(t,l,s)=>{hl('804',t,s.t0-1,C.amber,'',{fa:.14});dnipro(t,s.t0,'rgba(80,170,255,1)');cname([28.6,49.2],'WEST',t,s.t0+.8,{size:44});cname([36.0,48.9],'EAST',t,s.t0+.8,{size:44});});
S('Every bridge across it carries',[31.8,48.9,5.6,5.8],(t,l,s)=>{dnipro(t,s.t0-1);route([[27.5,49.6],[30.52,50.45],[33.0,49.2],[36.5,48.6]],t,s.t0+.2,2.2,{col:C.cyan});chip('FOOD · FUEL · TROOPS · WEAPONS',0,330,t,s.t0+.4,C.cyan);});
S('Analysts say breaking them will',[32.5,49.0,6.0,6.2],(t,l,s)=>{hl('804',t,s.t0-1,C.amber,'',{fa:.12});dnipro(t,s.t0-1);chip('NOT DECISIVE ON ITS OWN',0,330,t,s.t0+.2,C.amber);});
S('But every closed bridge means',[32.5,49.0,6.2,6.4],(t,l,s)=>{dnipro(t,s.t0-1);route([[27.5,49.6],[30.52,50.45],[32.06,49.44],[35.05,48.46],[36.5,48.6]],t,s.t0+.2,2.6,{col:C.amber});chip('LONGER ROUTES · MORE PRESSURE',0,330,t,s.t0+.3,C.amber);});
// ---------------- JET SHAHEDS ----------------
B('And Russia has a new','sky',0,(t,l,s)=>{dim(.35);kin('THE JET DRONES',W/2,H/2-30,t,s.t0+.3,s.t1+.3,120,C.white,{ls:8});},{sx:[[0,'whoosh_long',-20]]});
S('In Dnipro on Wednesday, a',[35.05,48.46,10.6,11.0],(t,l,s)=>{site([35.08,48.47],'INDUSTRIALNYI DISTRICT','Jet-powered drone · 3 Dec',t,s.t0+.2,{col:C.red});});
S('About two hundred windows shattered,',[35.08,48.47,11.2,11.4],(t,l,s)=>{site([35.08,48.47],'INDUSTRIALNYI DISTRICT','~200 windows · 9 hurt',t,s.t0-1,{col:C.red});ping([35.08,48.47],t,s.t0+.3,C.amber,80);});
B('These are Russia\'s new jet','icpt2',19,(t,l,s)=>{dim(.15);chip('SHAHED-TYPE DRONE · THERMAL VIEW',0,330,t,s.t0+.2,C.red);});
B('They look like the old','sky',4,(t,l,s)=>{dim(.45);kin('SAME SHAPE',W/2,H/2-70,t,s.t0+.15,s.t1+.3,96,C.white,{ls:6});kin('MUCH FASTER',W/2,H/2+60,t,s.t0+.7,s.t1+.3,96,C.red,{ls:6});});
B('Ukraine used to shoot down','icpt2',7,(t,l,s)=>{dim(.35);barH('SLOWER SHAHEDS',95,100,W/2-450,H/2-60,900,t,s.t0+.2,C.cyan,'~95% SHOT DOWN');});
S('Against the jet-powered Geran-4,',[31.5,49,5.6,5.8],(t,l,s)=>stmt('img_ss_geran',null,null,'','',t,s,C.red,{src:'THE KYIV INDEPENDENT'}));
S('A newer version, the Geran-5,',[35.05,48.46,6.0,6.6],(t,l,s)=>{dim(.72);barH('SLOWER SHAHEDS',95,100,W/2-450,H/2-120,900,t,s.t0-5,C.cyan,'~95%');barH('JET GERAN-4',60,100,W/2-450,H/2,900,t,s.t0,C.amber,'~60%');barH('GERAN-5',0,100,W/2-450,H/2+120,900,t,s.t0+.4,C.red,'NOT DISCLOSED');});
B('Ukraine is testing cheaper interceptor','icpt',0,(t,l,s)=>{dim(.2);});
B('But it is still short','mfg',0,(t,l,s)=>{dim(.2);chip('SHORT OF AIR DEFENCE MISSILES',0,330,t,s.t0+.2,C.amber);});
B('So on Wednesday, Zelensky met','f16',0,(t,l,s)=>{dim(.2);});
S('F-16 aircraft, he said, are',[31.5,49,5.6,5.8],(t,l,s)=>stmt('img_ss_zelensky_f16','ph_zel','flag_ua','VOLODYMYR ZELENSKY','PRESIDENT OF UKRAINE',t,s,C.cyan,{src:'KYIV POST'}));
B('In other words, Ukraine\'s most','shahed',0,(t,l,s)=>{dim(.15);chip('JETS HUNTING DRONES',0,330,t,s.t0+.2,C.cyan);});
// ---------------- GLIDE BOMBS ----------------
B('Then there are the bombs','rumod',0,(t,l,s)=>{dim(.2);},{sx:[[0,'whoosh_long',-20]]});
S('On Wednesday alone, Ukraine\'s General',[31.5,49,5.6,5.8],(t,l,s)=>stmt('img_ss_gs170',null,null,'','',t,s,C.red,{src:'LB.UA · UKRAINE’S GENERAL STAFF',w:760}));
S('The day before, it counted',[37.0,48.6,6.2,6.7],(t,l,s)=>{dim(.7);counter(177,W/2,H/2-20,t,s.t0+.2,s.t0+1.4,{size:220,color:C.red});txt('GUIDED BOMBS · 30 NOV',W/2,H/2+90,{size:40,align:'center',a:A(t,s.t0+.6),color:C.white,ls:6});});
S('That is a pace of',[37.0,48.6,6.5,7.0],(t,l,s)=>{dim(.7);txt('170 A DAY  ≈  5,000 A MONTH',W/2,H/2,{size:84,align:'center',a:A(t,s.t0+.2),color:C.amber,ls:4});txt('Northbound estimate from General Staff daily figures',W/2,H/2+80,{size:24,font:'Inter',weight:600,align:'center',a:A(t,s.t0+.6),color:'rgba(220,228,240,.8)'});});
S('Glide bombs are dropped from',[37.0,48.6,6.6,6.8],(t,l,s)=>{hl('804',t,s.t0-1,C.amber,'',{fa:.12});strike([39.4,48.2],[37.6,48.85],t,s.t0+.3,2.4,{png:'bm',L:60,col:C.red,bend:.05});pin([39.4,48.2],t,s.t0+.2,C.red,50);chip('RELEASED FAR BEHIND THE LINE',0,330,t,s.t0+.3,C.red);APX('Illustrative');});
S('Front-line cities like Zaporizhzhia, Kharkiv,',[36.4,48.9,6.7,6.9],(t,l,s)=>{chip('CITIES WITHIN GLIDE-BOMB REACH',0,330,t,s.t0+.2,C.red);[[Q3.zap,'ZAPORIZHZHIA',[0,-.25]],[Q3.khar,'KHARKIV',[0,.25]],[Q3.slov,'SLOVIANSK',[1.1,.28]],[Q3.kram,'KRAMATORSK',[1.2,-.22]]].forEach(([p,n,o],i)=>{ping(p,t,s.t0+.2+i*.35,C.red,60);cname([p[0]+o[0],p[1]+o[1]],n,t,s.t0+.3+i*.35,{size:26});});});
B('On Wednesday, one guided bomb','zap4',15,(t,l,s)=>{dim(.2);});
S('Explosive like the kind made',[43.40,56.245,11.4,11.7],(t,l,s)=>{night(.4);fireG(...pr(Q3.dz),70,t,.8);site(Q3.dz,'DZERZHINSK','',t,s.t0+.2,{col:C.red});});
// ---------------- THE PLANT ----------------
S('So what is the Sverdlov',[43.40,56.245,12.0,12.3],(t,l,s)=>{dim(.35);kin('THE SVERDLOV PLANT',W/2,H/2-30,t,s.t0+.2,s.t1+.3,120,C.white,{ls:8});},{sx:[[0,'whoosh_long',-20]]});
S('It is a state-owned defence',[40.6,56.0,5.6,5.8],(t,l,s)=>{pin(Q3.mos,t,s.t0+.2,C.white,60);cname([37.62,55.2],'MOSCOW',t,s.t0+.2,{size:30});ruler(Q3.mos,Q3.dz,'~400 KM',t,s.t0+.5,C.amber);site(Q3.dz,'DZERZHINSK','',t,s.t0+1.2,{col:C.red});});
S('According to Ukrainian reports, it',[31.5,49,5.6,5.8],(t,l,s)=>stmt('img_ss_sverdlov',null,null,'','',t,s,C.red,{src:'UKRINFORM'}));
S('Ukrainian outlets also say it',[43.40,56.245,11.0,11.6],(t,l,s)=>{dim(.72);['ISKANDER','KINZHAL','ZIRCON'].forEach((n,i)=>txt(n,W/2+(i-1)*480,H/2,{size:80,align:'center',a:A(t,s.t0+.3+i*.4),color:C.white,ls:6}));chip('UKRAINIAN MEDIA CLAIM · NOT CONFIRMED',0,330,t,s.t0+.2,C.amber);});
S('Those claims have not been',[43.40,56.245,12.0,12.2],(t,l,s)=>{night(.3);chip('NOT INDEPENDENTLY CONFIRMED',0,330,t,s.t0+.1,C.amber);});
S('The arsenal at Yuganets matters',[43.25,56.28,11.2,11.5],(t,l,s)=>{night(.3);site(Q3.yug,'53rd GRAU ARSENAL','Yuganets (approx. location)',t,s.t0+.2,{col:C.amber,dx:-220,dy:-120});});
S('It belongs to the Russian',[43.25,56.28,11.5,11.7],(t,l,s)=>{night(.3);site(Q3.yug,'53rd GRAU ARSENAL','Defence Ministry · missiles & artillery',t,s.t0-1,{col:C.amber,dx:-220,dy:-120});});
S('Ukrainian outlets say it stores',[31.5,49,5.6,5.8],(t,l,s)=>stmt('img_ss_arsenal',null,null,'','',t,s,C.amber,{src:'H.UA'}));
B('Those are the same kinds','zap1',0,(t,l,s)=>{dim(.2);});
S('On Thursday, Zelensky confirmed the',[31.5,49,5.6,5.8],(t,l,s)=>stmt('img_q_zelconf','ph_zel','flag_ua','VOLODYMYR ZELENSKY','PRESIDENT OF UKRAINE',t,s,C.cyan,{src:'UKRINFORM'}));
S('He said Ukraine hit one',[40.5,51.5,5.0,5.2],(t,l,s)=>{site(Q3.dz,'EXPLOSIVES MAKER','Dzerzhinsk',t,s.t0+.2,{col:C.red,dx:-200,dy:-110});site(Q3.yug,'BOMBS & SHELLS PLANT','Nizhny Novgorod region',t,s.t0+.9,{col:C.amber,dx:180,dy:-150});site(Q3.temr,'SEAPORT','Supplies occupied Crimea',t,s.t0+1.8,{col:C.amber});chip('CONFIRMED BY ZELENSKY',0,330,t,s.t0+.2,C.cyan);});
S('Russian officials in the region',[43.9,56.3,7.4,7.6],(t,l,s)=>{oblast('NizhnyNovgorod',t,s.t0,C.red,.2);chip('NO DAMAGE STATEMENT',0,330,t,s.t0+.2,C.red);});
S('Local channels reported a fire',[43.40,56.245,12.2,12.4],(t,l,s)=>{night(.4);fireG(...pr(Q3.dz),90,t,1);[0,.5,1.1].forEach(d=>ping(Q3.dz,t,s.t0+d,C.amber,70));APX('Illustration — reported fire');});
S('Flights were restricted at the',[43.78,56.23,10.6,10.8],(t,l,s)=>{site(Q3.nnair,'NIZHNY NOVGOROD AIRPORT','Flights restricted',t,s.t0+.2,{col:C.amber});});
S('And we have not yet',[43.40,56.245,12.6,12.8],(t,l,s)=>{dim(.2);chip('SATELLITE IMAGES: NOT YET',0,330,t,s.t0+.2,C.amber);APX('Sentinel-2 cloudless 2020 (EOX) · not current');});
S('So the strike is confirmed',[43.40,56.245,12.0,12.1],(t,l,s)=>{night(.35);kin('STRIKE: CONFIRMED BY KYIV',W/2,H/2-60,t,s.t0+.2,s.t1+.3,84,C.cyan,{ls:4});kin('DAMAGE: NOT YET',W/2,H/2+60,t,at('The damage is not,'),s.t1+.3,84,C.amber,{ls:4});});
S('But the target is not',[43.40,56.245,11.0,11.2],(t,l,s)=>{night(.3);site(Q3.dz,'SVERDLOV PLANT','Also hit · Oct 2024 · Oct 2025',t,s.t0+.2,{col:C.red});});
S('In October 2024, Ukraine\'s General',[31.5,49,5.6,5.8],(t,l,s)=>stmt('img_ss_2024',null,null,'','',t,s,C.amber,{src:'AL JAZEERA · 20 OCT 2024'}));
S('It said it hit the plant',[43.40,56.245,11.2,11.6],(t,l,s)=>{night(.3);site(Q3.dz,'SVERDLOV PLANT','Hit again · Oct 2025 (General Staff)',t,s.t0+.2,{col:C.red});[0,.6].forEach(d=>ping(Q3.dz,t,s.t0+.3+d,C.amber,70));});
S('Coming back to the same',[43.40,56.245,11.6,11.8],(t,l,s)=>{night(.3);chip('2024 · 2025 · 2026: SAME TARGET',0,330,t,s.t0+.2,C.amber);});
S('And Dzerzhinsk was not alone.',[39.0,51.5,4.5,4.7],(t,l,s)=>{hl('643',t,s.t0-1,C.red,'',{fa:.1});[Q3.dz,Q3.temr,Q3.belbek,Q3.moroz].forEach((p,i)=>ping(p,t,s.t0+.2+i*.3,C.amber,60));});
S('On the same night, eyewitness',[36.9,45.3,8.2,8.4],(t,l,s)=>{site(Q3.temr,'TEMRYUK PORT','Sea of Azov · ship reportedly damaged',t,s.t0+.2,{col:C.amber});cname([36.55,45.33],'KERCH STRAIT',t,s.t0+.6,{size:22,col:'rgba(140,200,255,.9)'});route([Q3.temr,[36.7,45.3],[36.1,45.1],[35.4,45.0]],t,s.t0+.9,1.8,{col:C.red});cname([35.4,44.85],'TO OCCUPIED CRIMEA',t,s.t0+1.6,{size:22});});
S('Explosions were also reported near',[33.56,44.72,9.2,9.4],(t,l,s)=>{site(Q3.belbek,'BELBEK','Air base · explosions reported',t,s.t0+.2,{col:C.amber,dx:-240,dy:-60});site(Q3.kacha,'KACHA','Air base · explosions reported',t,s.t0+.6,{col:C.amber,dx:200,dy:-120});});
S('Russia\'s governor in Sevastopol said',[33.52,44.6,9.6,9.8],(t,l,s)=>{pin(Q3.sev,t,s.t0+.2,C.red,60);chip('SEVASTOPOL GOVERNOR: “REPELLED”',0,330,t,s.t0+.3,C.red);});
S('A few days earlier, Ukraine\'s',[30.9,59.96,8.0,8.3],(t,l,s)=>{pin([30.32,59.94],t,s.t0+.5,C.white,40);cname([30.32,60.05],'ST PETERSBURG',t,s.t0+.5,{size:22});site(Q3.moroz,'MOROZOV PLANT','Leningrad region · Iskander-M parts (SSO claim)',t,s.t0+.2,{col:C.amber});});
// ---------------- TWO WARS ----------------
S('This is where the two',[38,51,4.3,4.5],(t,l,s)=>{hl('804',t,s.t0-.5,C.amber,'',{fa:.18});hl('643',t,s.t0-.5,C.red,'',{fa:.12});strike([40.5,52.5],[33.5,49.4],t,s.t0+.6,1.6,{col:C.red,noHit:true,bend:.1});strike([33.8,50.3],[42.8,55.9],t,s.t0+1.2,1.6,{col:C.cyan,noHit:true,bend:.1,dash:[12,8]});kin('TWO WARS THIS WINTER',W/2,H/2-30,t,s.t0+.2,s.t1+.3,110,C.white,{ls:6});},{sx:[[0,'whoosh_long',-20]]});
B('Russia is trying to make','tent2',22,(t,l,s)=>{dim(.2);});
S('Cut the power, hit the',[32.0,49.0,5.6,5.8],(t,l,s)=>{grid3(t,s.t0,.3);dnipro(t,s.t0+.3);alerts(t,s.t0+.6,C.red,.7);['CUT THE POWER','HIT THE BRIDGES','SLOW THE TRAINS'].forEach((x,i)=>{if(t>s.t0+.2+i*.7&&t<s.t0+.9+i*.7)chip(x,0,330,t,s.t0+.2+i*.7,C.red);});});
B('Ukraine cannot match that missile','kbr1',0,(t,l,s)=>{dim(.15);chip('UKRAINE’S DEEP STRIKES',0,330,t,s.t0+.2,C.cyan);});
B('So it is going after','kbr2',0,(t,l,s)=>{dim(.15);chip('PLANTS · ARSENALS · MISSILE PARTS',0,330,t,s.t0+.3,C.amber);});
S('The logic is simple.',[40,53,4.4,4.9],(t,l,s)=>{dim(.7);kin('THE LOGIC',W/2,H/2-20,t,s.t0+.1,s.t1+.3,110,C.white,{ls:8});});
S('A glide bomb that is',[40,53,4.9,5.3],(t,l,s)=>{dim(.7);q2('NEVER BUILT = NEVER DROPPED',' ',t,s,C.amber,84);});
B('A warhead that burns in','kbr3',13.6,(t,l,s)=>{dim(.2);});
B('But there is a limit.','rumod',5,(t,l,s)=>{dim(.2);});
S('One strike, even a good',[40,54,4.4,4.6],(t,l,s)=>{hl('643',t,s.t0-1,C.red,'',{fa:.1});chip('ONE STRIKE ≠ NO WAR ECONOMY',0,330,t,s.t0+.2,C.red);});
S('Russia has many plants, and',[43.40,56.245,11.2,11.4],(t,l,s)=>{night(.3);site(Q3.dz,'SVERDLOV PLANT','Hit in 2024 & 2025 · still working',t,s.t0+.2,{col:C.amber});});
S('To change what happens over',[38,51,4.4,5.0],(t,l,s)=>{dim(.62);hookRoute(t,s.t0);hookRoute(t,s.t0+3.5);txt('AGAIN · AND AGAIN · FASTER THAN REPAIRS',W/2,H-200,{size:64,align:'center',a:A(t,s.t0+.2),color:C.white,ls:4});});
B('And the clock favours Russia','zap3',6,(t,l,s)=>{dim(.2);});
B('Every week of cold makes','tent1',12,(t,l,s)=>{dim(.2);});
B('Ukraine\'s engineers are working around','zap2',16,(t,l,s)=>{dim(.2);});
S('But you cannot import your',[32,49,5.6,5.8],(t,l,s)=>{grid3(t,s.t0,.35);counter(40,W/2,H/2,t,s.t0+.2,s.t0+1.2,{size:104,color:C.red,suf:' STRIKES · 3 DAYS'});});
B('That is why the air','f16',9,(t,l,s)=>{dim(.35);kin('THE AIR WAR',W/2,H/2-30,t,s.t0+.2,s.t1+.3,120,C.white,{ls:8});},{sx:[[0,'whoosh_long',-20]]});
B('Ukraine needs every interceptor it','icpt',6,(t,l,s)=>{dim(.2);});
B('And its F-16s are now','shahed',8,(t,l,s)=>{dim(.2);});
B('Every jet sent after a','mfg',4.5,(t,l,s)=>{dim(.2);});
S('For Russia, the question is',[37.62,55.75,5.8,6.0],(t,l,s)=>{hl('643',t,s.t0-1,C.red,'',{fa:.1});chip('CHEAP DRONES · CHEAP BOMBS · HUGE NUMBERS',0,330,t,s.t0+.2,C.red);});
B('If Ukraine can make that','kbr2',5,(t,l,s)=>{dim(.15);chip('UKRAINE’S BET',0,330,t,s.t0+.3,C.amber);});
// ---------------- WATCH LIST ----------------
B('Here is what will tell','sting',5,(t,l,s)=>{dim(.2);},{sx:[[0,'whoosh_long',-20]]});
S('First, Dzerzhinsk.',[43.40,56.245,11.0,11.3],(t,l,s)=>{tag('1 · DZERZHINSK',t,s.t0,C.amber);night(.3);site(Q3.dz,'SVERDLOV PLANT','',t,s.t0+.2,{col:C.red});site(Q3.yug,'YUGANETS','',t,s.t0+.5,{col:C.amber,dx:-160,dy:-90});});
S('If they show little, Moscow',[40,54,4.4,4.6],(t,l,s)=>{hl('643',t,s.t0-1,C.red,'',{fa:.1});chip('MOSCOW: “THE DRONES FAILED”?',0,330,t,s.t0+.2,C.red);});
S('Second, Ukraine\'s power schedule.',[31.8,48.9,5.6,5.8],(t,l,s)=>{tag('2 · THE POWER SCHEDULE',t,s.t0,C.amber);alerts(t,s.t0+.1,C.amber);});
S('If the cuts shrink as',[31.8,48.9,5.6,5.8],(t,l,s)=>{alerts(t,s.t0-1,C.amber,1-A(t,s.t0+.5,1.5)*.7);chip('FEWER CUTS = UKRAINE WINNING THE RACE',0,330,t,s.t0+.2,C.cyan);});
B('And third, the skies over','sting',7.5,(t,l,s)=>{dim(.2);tag('3 · THE SKIES',t,s.t0,C.amber);});
S('and whether Zelensky\'s order to',[33.5,49.2,5.8,6.1],(t,l,s)=>{hl('804',t,s.t0-1,C.amber,'',{fa:.12});drones([39.5,48.0],Q3.dnipro,t,s.t0+.2,4,{dur:1.6,L:70,noHit:true,col:C.red,intercept:.7});chip('HOW MANY JET DRONES GET THROUGH?',0,330,t,s.t0+.2,C.red);APX('Illustrative');});
S('And watch Moscow\'s answer.',[37.62,55.75,6.2,6.4],(t,l,s)=>{hl('643',t,s.t0-1,C.red,'',{fa:.1});pin(Q3.mos,t,s.t0+.2,C.red,70);});
B('When Ukraine hit the Crimean','kbr1',10,(t,l,s)=>{dim(.15);chip('PUTIN VOWED TO RETALIATE',0,330,t,s.t0+.3,C.red);});
S('For now, the lights are',[31.8,48.9,5.6,5.8],(t,l,s)=>{hl('804',t,s.t0-1,C.amber,'',{fa:.12});alerts(t,s.t0+.1,C.amber,.8);});
S('Both sides are trying to',[38,52,4.3,4.5],(t,l,s)=>{hl('804',t,s.t0-.5,C.amber,'',{fa:.16});hl('643',t,s.t0-.5,C.red,'',{fa:.1});fireG(...pr(Q3.dz),40,t,.8);alerts(t,s.t0+.2,C.red,.8);});
S('This is Northbound.',[38,52,4.3,4.4],(t,l,s)=>{endcard(t,s.t0+.2);},{endcard:true});
