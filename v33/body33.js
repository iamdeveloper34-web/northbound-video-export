// ======================= NB15: Russia hits Ukraine's grid 40 times in 3 days — Ukraine's drones hit its explosives plant =======================
// V entries are filled in when the owner's footage arrives. Until then FT() draws a labelled placeholder (preview only — never rendered).
Object.assign(V,{});
Object.assign(HLR,HL33);
const Q3={dz:[43.40,56.245],yug:[43.22,56.285],nn:[44.00,56.33],nnair:[43.78,56.23],mos:[37.62,55.75],
 kyiv:[30.52,50.45],dnipro:[35.05,48.46],zap:[35.14,47.84],cher:[32.06,49.44],cherdam:[32.10,49.43],bc:[30.11,49.80],khar:[36.23,49.99],
 slov:[37.60,48.85],kram:[37.56,48.72],temr:[37.38,45.28],belbek:[33.57,44.69],kacha:[33.55,44.78],sev:[33.52,44.60],moroz:[31.04,59.97],
 launch:[34.8,50.95],uaE:[35.6,50.2]};
const _pc0=photoCard;photoCard=function(key,x,y,w,t,t0,src){return _pc0(key,x,y,w*(1+0.05*Math.max(0,Math.min(1,(t-t0)/7))),t,t0,src);};
// preview placeholder for a footage slot
function FT(lab,t,s){bg(.94);const a=A(t,s.t0,.3);ctx.save();ctx.globalAlpha=a;ctx.strokeStyle='rgba(255,190,40,.8)';ctx.setLineDash([18,12]);ctx.lineWidth=4;ctx.strokeRect(260,250,W-520,H-500);ctx.restore();
 txt('FOOTAGE SLOT',W/2,H/2-40,{size:34,font:'Inter',weight:800,align:'center',ls:8,a,color:C.amber});txt(lab,W/2,H/2+30,{size:52,align:'center',a,color:C.white});}
// documentary statement: screenshot (exact text highlighted) + round photo; placeholder until the screenshot exists
function stmt(key,ph,flag,name,role,t,s,col=C.cyan,o={}){bg(o.bg??.86);if(!IMG[key]){FT('STATEMENT · '+key.replace('img_',''),t,s);if(ph)PP(t,s,250,H/2-60,120,ph,flag,name,role,s.t0+.05,col);return;}
 if(ph){photoCard(key,W/2+225,H/2+10,o.w||1350,t,s.t0+.15,o.src||'');PP(t,s,250,H/2-60,120,ph,flag,name,role,s.t0+.05,col);}else photoCard(key,W/2,H/2+10,o.w||1560,t,s.t0+.15,o.src||'');}
function q2(str,src,t,s,col=C.white,size=74,y=H/2-30){kin(str,W/2,y,t,s.t0+.15,s.t1+.3,size,col,{ls:2});txt(src,W/2,y+62,{size:26,align:'center',a:A(t,s.t0+.6),color:C.amber,ls:3});}
function grid3(t,t0,fa=.3){['Zaporizhzhia','Dnipropetrovsk','Kyiv'].forEach((n,i)=>oblast(n,t,t0+i*.35,C.red,fa));}
function dnipro(t,t0,col='rgba(80,170,255,.9)'){bline([[30.45,51.45],[30.55,50.6],[30.75,50.2],[31.6,49.75],[32.4,49.2],[33.4,49.05],[34.3,48.6],[35.05,48.46],[35.14,47.84],[34.6,47.45],[33.6,46.9],[32.6,46.65]],t,t0,col,{w:7,dur:1.6});}
function hookRoute(t,t0){drones(Q3.launch,Q3.dz,t,t0,5,{dur:3.4,sp:.5,gap:.3,noHit:true,L:70,bend:.05,col:C.cyan});}
// ---------------- HOOK ----------------
S('Russia hits Ukraine\'s grid forty',[33.5,49.0,5.5,5.8],(t,l,s)=>{hl('804',t,s.t0-1,C.amber,'',{fa:.15});grid3(t,s.t0+.2,.35);counter(40,W/2,H/2-40,t,s.t0+.2,s.t0+1.6,{size:220,color:C.red,suf:' STRIKES'});txt('IN 3 DAYS · 1–3 DEC',W/2,H/2+70,{size:44,align:'center',a:A(t,s.t0+.8),color:C.white,ls:6});});
S('Now Ukraine\'s drones hit its',[40.0,54.0,4.6,4.9],(t,l,s)=>{hl('643',t,s.t0-1,C.red,'',{fa:.12});hookRoute(t,s.t0);site(Q3.dz,'DZERZHINSK','Sverdlov explosives plant',t,s.t0+1.6,{col:C.red});APX('Illustrative routes');});
S('Two in the morning, Thursday,',[39.5,54.0,4.8,5.0],(t,l,s)=>{hl('643',t,s.t0-1,C.red,'',{fa:.12});ruler(Q3.launch,Q3.dz,'~730 KM',t,s.t0+.2,C.cyan);clockT('02:00',W-260,200,t,s.t0+.1,C.white);});
S('In the Russian city of',[43.35,56.25,9.6,10.0],(t,l,s)=>{night(.4);site(Q3.dz,'DZERZHINSK','Nizhny Novgorod region',t,s.t0+.2,{col:C.red});radar(Q3.dz,120,t,s.t0+.3,{n:1,col:C.red});});
S('Then the explosions start.',[43.40,56.245,11.6,12.0],(t,l,s)=>{night(.45);[0,.6,1.3].forEach(d=>{ping(Q3.dz,t,s.t0+d,C.amber,90);});fireG(...pr(Q3.dz),90,t,A(t,s.t0+.2,.3));APX('Illustration — location of reported strike');},{shk:[[.2,.8],[.8,.6]]});
S('Residents film fire over the',[43.40,56.245,12.2,12.5],(t,l,s)=>{night(.35);fireG(...pr(Q3.dz),100,t,1);site(Q3.dz,'SVERDLOV PLANT','Explosives maker · Dzerzhinsk',t,s.t0+.3,{col:C.red,dx:-200,dy:-140});APX('Satellite map · location only');});
S('Fourteen kilometres away, more blasts,',[43.31,56.265,11.0,11.2],(t,l,s)=>{night(.35);fireG(...pr(Q3.dz),60,t,.7);ruler(Q3.dz,Q3.yug,'14 KM',t,s.t0+.2,C.amber);site(Q3.yug,'YUGANETS ARSENAL','Defence Ministry (approx. location)',t,s.t0+1,{col:C.amber,dx:-220,dy:-120});ping(Q3.yug,t,s.t0+1.2,C.amber,80);},{shk:[[1.3,.6]]});
S('Russia\'s Defence Ministry says three',[40,54,4.2,4.4],(t,l,s)=>stmt('img_ss_mod332',null,null,'','',t,s,C.red,{src:'DPA VIA YAHOO NEWS'}));
S('The Nizhny Novgorod region was',[43.9,56.3,7.2,7.4],(t,l,s)=>{oblast('NizhnyNovgorod',t,s.t0,C.red,.25);site(Q3.dz,'DZERZHINSK','',t,s.t0+.4,{col:C.red,dx:-160,dy:-90});pin(Q3.nn,t,s.t0+.6,C.white,60);});
S('And the plant on fire',[39.5,52.5,5.0,5.2],(t,l,s)=>{hl('804',t,s.t0-1,C.amber,'',{fa:.15});strike(Q3.dz,Q3.dnipro,t,s.t0+.3,2.6,{col:C.red,dash:[14,10],noHit:true,bend:.1});chip('EXPLOSIVES → BOMBS → UKRAINE (UKRAINIAN REPORTS)',0,330,t,s.t0+.4,C.amber);});
S('Because for three days before',[31.5,49,5.6,5.8],(t,l,s)=>{FT('Ukrainian city in blackout at night (C2)',t,s);});
S('And what happens next could',[31.5,49,5.6,5.8],(t,l,s)=>{FT('Energy workers in the cold (C1)',t,s);});
// ---------------- WHAT RUSSIA IS HITTING ----------------
S('Here is what Russia is',[31.5,49,5.6,5.8],(t,l,s)=>{FT('Damaged substation (C3) + title',t,s);kin('THE BLACKOUT WAR',W/2,H/2-30,t,s.t0+.2,s.t1+.3,120,C.white,{ls:8});},{sx:[[0,'whoosh_long',-20]]});
S('On Wednesday, Ukraine\'s energy minister,',[31.5,49,5.6,5.8],(t,l,s)=>stmt('img_ss_shmyhal40','ph_shmyhal','flag_ua','DENYS SHMYHAL','UKRAINE’S ENERGY MINISTER',t,s,C.amber,{src:'LB.UA'}));
S('In the first three days',[31.8,48.9,5.8,6.0],(t,l,s)=>{hl('804',t,s.t0-1,C.amber,'',{fa:.12});alerts(t,s.t0+.1,C.red);counter(40,W-300,230,t,s.t0+.2,s.t0+1.4,{size:120,color:C.red,pre:'40+'.slice(0,0),suf:'+'});txt('STRIKES · 3 DAYS',W-300,300,{size:30,align:'center',a:A(t,s.t0+.6),color:C.white,ls:4});});
S('The heaviest blows fell on',[33.2,48.6,6.4,6.6],(t,l,s)=>{grid3(t,s.t0+.1,.38);cname([36.3,47.25],'ZAPORIZHZHIA',t,s.t0+.3,{size:28});cname([34.2,48.85],'DNIPROPETROVSK',t,s.t0+.6,{size:28});cname([30.3,51.35],'KYIV',t,s.t0+.9,{size:28});});
S('And Shmyhal said something worse.',[31.5,49,5.6,5.8],(t,l,s)=>{FT('Repair crew on a power line (C1)',t,s);});
S('Russia, he said, is now',[31.5,49,5.6,5.8],(t,l,s)=>stmt('img_ss_shmyhal_crews','ph_shmyhal','flag_ua','DENYS SHMYHAL','UKRAINE’S ENERGY MINISTER',t,s,C.amber,{src:'EUROMAIDAN PRESS'}));
S('Engineers go out to fix',[31.5,49,5.6,5.8],(t,l,s)=>{FT('Engineers fixing a substation (C1)',t,s);});
S('Then a second strike comes.',[35.05,48.46,8.6,8.9],(t,l,s)=>{night(.25);site(Q3.dnipro,'SUBSTATION','Repair crew on site',t,s.t0,{col:C.cyan,dx:180,dy:-110});const t2=s.t0+1.2;strike([37.8,47.6],Q3.dnipro,t,t2,1.4,{png:'shahed',L:80,col:C.red,bend:.1});APX('Illustration of a "double-tap" strike');},{shk:[[2.7,.8]]});
S('Fix it, and it gets',[31.5,49,5.6,5.8],(t,l,s)=>{FT('Burnt substation / repair again (C3)',t,s);chip('FIX IT — HIT AGAIN',0,330,t,s.t0+.2,C.red);});
S('By Thursday, the national grid',[31.5,49,5.6,5.8],(t,l,s)=>stmt('img_ss_ukrenergo',null,null,'','',t,s,C.amber,{src:'UNN'}));
S('For hours at a time,',[31.5,49,5.6,5.8],(t,l,s)=>{FT('Dark apartment blocks / generators (C2)',t,s);});
S('On the same morning, damaged',[35.3,49.2,6.6,6.8],(t,l,s)=>{oblast('Dnipropetrovsk',t,s.t0+.1,C.red,.35);oblast('Kharkiv',t,s.t0+.5,C.red,.35);pin(Q3.dnipro,t,s.t0+.3,C.white,60);cname([35.05,48.2],'DNIPRO',t,s.t0+.3,{size:30});chip('EMERGENCY BLACKOUTS',0,330,t,s.t0+.3,C.red);});
S('Russia\'s own military reports said',[32.5,49.2,6.4,6.6],(t,l,s)=>{site(Q3.bc,'BILA TSERKVA','Substation · Russian claim',t,s.t0+.2,{col:C.red,dx:-200,dy:-100});site(Q3.dnipro,'DNIPRO','Substation · Russian claim',t,s.t0+.6,{col:C.red,dx:150,dy:-100});});
S('And the cold has barely',[31.5,49,5.6,5.8],(t,l,s)=>{FT('Snow / cold street in a Ukrainian city (C2)',t,s);});
S('Ukraine\'s engineers say they had',[31.5,49,5.6,5.8],(t,l,s)=>{FT('Energy workers restoring lines (C1)',t,s);counter(15,W/2,H/2+260,t,s.t0+.3,s.t0+1.5,{size:110,color:C.amber,suf:' MILLION'});});
S('A United Nations commission of',[31.5,49,5.6,5.8],(t,l,s)=>{bg(.9);q2('“CRIMES AGAINST HUMANITY”','UN Commission of Inquiry on Ukraine · October 2026',t,s,C.white,78);});
S('Moscow says it hits only',[37.62,55.75,6.2,6.4],(t,l,s)=>{hl('643',t,s.t0-1,C.red,'',{fa:.1});pin(Q3.mos,t,s.t0+.2,C.red,70);chip('MOSCOW: “MILITARY TARGETS ONLY”',0,330,t,s.t0+.3,C.red);});
// ---------------- BRIDGES ----------------
S('But the grid is not',[31.5,49,5.6,5.8],(t,l,s)=>{FT('Dnipro bridge (C4) + title',t,s);kin('THE BRIDGES',W/2,H/2-30,t,s.t0+.2,s.t1+.3,120,C.white,{ls:8});},{sx:[[0,'whoosh_long',-20]]});
S('On Wednesday night, Ukraine\'s government',[32.5,48.8,5.9,6.1],(t,l,s)=>{hl('804',t,s.t0-1,C.amber,'',{fa:.12});[[35.14,47.84],[36.23,49.99],[28.66,50.25],[30.73,46.48],[30.52,50.45],[34.8,50.91],[32.62,46.64]].forEach((p,i)=>ping(p,t,s.t0+.2+i*.25,C.red,50));chip('7 REGIONS · BRIDGES, RAILWAYS, POWER',0,330,t,s.t0+.3,C.red);});
S('Guided bombs were dropped on',[33.0,48.9,6.0,6.2],(t,l,s)=>{dnipro(t,s.t0);cname([33.6,49.35],'DNIPRO RIVER',t,s.t0+.6,{size:30,col:'rgba(140,200,255,.95)'});});
S('In the city of Zaporizhzhia,',[31.5,49,5.6,5.8],(t,l,s)=>{FT('Zaporizhzhia bridge damage (C4)',t,s);});
S('Two days earlier, a Russian',[32.1,49.43,8.2,8.4],(t,l,s)=>{site(Q3.cherdam,'CHERKASY DAM BRIDGE','Hit by a Russian missile · 1 Dec',t,s.t0+.2,{col:C.red,dx:160,dy:-120});});
S('The road was closed, and',[31.5,49,5.6,5.8],(t,l,s)=>{FT('Cherkasy dam bridge / detour (C4)',t,s);chip('ROAD CLOSED · LONG DETOURS',0,330,t,s.t0+.2,C.amber);});
S('Zelensky said the damage, and',[31.5,49,5.6,5.8],(t,l,s)=>stmt('img_ss_cherkasy','ph_zel','flag_ua','VOLODYMYR ZELENSKY','PRESIDENT OF UKRAINE',t,s,C.cyan,{src:'MEDUZA'}));
S('In Kyiv, Russia began striking',[30.55,50.45,9.2,9.4],(t,l,s)=>{oblast('KyivCity',t,s.t0,C.amber,.12);chip('KYIV BRIDGES · STRIKES SINCE OCTOBER',0,330,t,s.t0+.3,C.red);});
S('Since then, five of the',[31.5,49,5.6,5.8],(t,l,s)=>stmt('img_ss_kyivbridges',null,null,'','',t,s,C.amber,{src:'THE KYIV INDEPENDENT'}));
S('Most hits so far have',[31.5,49,5.6,5.8],(t,l,s)=>{FT('Kyiv bridge / road surface damage (C4)',t,s);});
S('But each time the air',[31.5,49,5.6,5.8],(t,l,s)=>{FT('Kyiv traffic / closed bridge (C4)',t,s);chip('ALERT = ALL BRIDGES CLOSED',0,330,t,s.t0+.2,C.amber);});
S('The Dnipro cuts Ukraine in',[31.8,48.9,5.5,5.7],(t,l,s)=>{hl('804',t,s.t0-1,C.amber,'',{fa:.14});dnipro(t,s.t0,'rgba(80,170,255,1)');cname([28.6,49.2],'WEST',t,s.t0+.8,{size:44});cname([36.0,48.9],'EAST',t,s.t0+.8,{size:44});});
S('Every bridge across it carries',[31.8,48.9,5.6,5.8],(t,l,s)=>{dnipro(t,s.t0-1);route([[27.5,49.6],[30.52,50.45],[33.0,49.2],[36.5,48.6]],t,s.t0+.2,2.2,{col:C.cyan});chip('FOOD · FUEL · TROOPS · WEAPONS',0,330,t,s.t0+.4,C.cyan);});
S('Analysts say breaking them will',[31.5,49,5.6,5.8],(t,l,s)=>{FT('Railway / trucks crossing a bridge (C4)',t,s);});
S('But every closed bridge means',[31.5,49,5.6,5.8],(t,l,s)=>{FT('Traffic queue at a bridge (C4)',t,s);});
// ---------------- JET SHAHEDS ----------------
S('And Russia has a new',[35.05,48.46,6.2,6.5],(t,l,s)=>{drones([39.5,47.5],Q3.dnipro,t,s.t0+.2,3,{dur:1.3,L:80,noHit:true,col:C.red});kin('THE JET DRONES',W/2,H/2-30,t,s.t0+.3,s.t1+.3,120,C.white,{ls:8});APX('Illustrative');},{sx:[[0,'whoosh_long',-20]]});
S('In Dnipro on Wednesday, a',[35.05,48.46,10.6,11.0],(t,l,s)=>{site([35.08,48.47],'INDUSTRIALNYI DISTRICT','Jet-powered drone · 3 Dec',t,s.t0+.2,{col:C.red});});
S('About two hundred windows shattered,',[31.5,49,5.6,5.8],(t,l,s)=>{FT('Dnipro damage, broken windows (C5)',t,s);chip('~200 WINDOWS · 9 HURT',0,330,t,s.t0+.2,C.red);});
S('These are Russia\'s new jet',[31.5,49,5.6,5.8],(t,l,s)=>{bg(.9);pimg('flagw_shahedf',W/2,H/2-20,620,A(t,s.t0+.2,.4));txt('SHAHED-TYPE DRONE',W/2,H/2+190,{size:52,align:'center',a:A(t,s.t0+.5),color:C.red,ls:6});APX('Illustrative drone graphic');});
S('They look like the old',[31.5,49,5.6,5.8],(t,l,s)=>{bg(.9);kin('SAME SHAPE',W/2,H/2-70,t,s.t0+.15,s.t1+.3,96,C.white,{ls:6});kin('MUCH FASTER',W/2,H/2+60,t,s.t0+.7,s.t1+.3,96,C.red,{ls:6});});
S('Ukraine used to shoot down',[31.5,49,5.6,5.8],(t,l,s)=>{bg(.9);barH('SLOWER SHAHEDS',95,100,W/2-450,H/2-60,900,t,s.t0+.2,C.cyan,'~95%');});
S('Against the jet-powered Geran-4,',[31.5,49,5.6,5.8],(t,l,s)=>stmt('img_ss_geran',null,null,'','',t,s,C.red,{src:'THE KYIV INDEPENDENT'}));
S('A newer version, the Geran-5,',[31.5,49,5.6,5.8],(t,l,s)=>{bg(.9);barH('SLOWER SHAHEDS',95,100,W/2-450,H/2-120,900,t,s.t0-5,C.cyan,'~95%');barH('JET GERAN-4',60,100,W/2-450,H/2,900,t,s.t0,C.amber,'~60%');barH('GERAN-5',0,100,W/2-450,H/2+120,900,t,s.t0+.4,C.red,'NOT DISCLOSED');});
S('Ukraine is testing cheaper interceptor',[31.5,49,5.6,5.8],(t,l,s)=>{FT('Ukrainian interceptor drones (C6)',t,s);});
S('But it is still short',[31.5,49,5.6,5.8],(t,l,s)=>{FT('Ukrainian air defence launcher (C6)',t,s);chip('SHORT OF AIR DEFENCE MISSILES',0,330,t,s.t0+.2,C.amber);});
S('So on Wednesday, Zelensky met',[31.5,49,5.6,5.8],(t,l,s)=>{FT('Zelensky with commanders (official) or F-16 (C6)',t,s);});
S('F-16 aircraft, he said, are',[31.5,49,5.6,5.8],(t,l,s)=>stmt('img_ss_zelensky_f16','ph_zel','flag_ua','VOLODYMYR ZELENSKY','PRESIDENT OF UKRAINE',t,s,C.cyan,{src:'KYIV POST'}));
S('In other words, Ukraine\'s most',[31.5,49,5.6,5.8],(t,l,s)=>{FT('Ukrainian Air Force F-16 (C6)',t,s);chip('F-16s HUNTING DRONES',0,330,t,s.t0+.2,C.cyan);});
// ---------------- GLIDE BOMBS ----------------
S('Then there are the bombs',[36.6,48.4,6.0,6.2],(t,l,s)=>{FT('Glide bomb aftermath, buildings only (C7)',t,s);},{sx:[[0,'whoosh_long',-20]]});
S('On Wednesday alone, Ukraine\'s General',[31.5,49,5.6,5.8],(t,l,s)=>stmt('img_ss_gs170',null,null,'','',t,s,C.red,{src:'LB.UA · UKRAINE’S GENERAL STAFF'}));
S('The day before, it counted',[31.5,49,5.6,5.8],(t,l,s)=>{bg(.9);counter(177,W/2,H/2-20,t,s.t0+.2,s.t0+1.4,{size:220,color:C.red});txt('GUIDED BOMBS · 30 NOV',W/2,H/2+90,{size:40,align:'center',a:A(t,s.t0+.6),color:C.white,ls:6});});
S('That is a pace of',[31.5,49,5.6,5.8],(t,l,s)=>{bg(.9);txt('170 A DAY  ≈  5,000 A MONTH',W/2,H/2,{size:84,align:'center',a:A(t,s.t0+.2),color:C.amber,ls:4});txt('Northbound estimate from General Staff daily figures',W/2,H/2+80,{size:24,font:'Inter',weight:600,align:'center',a:A(t,s.t0+.6),color:'rgba(220,228,240,.8)'});});
S('Glide bombs are dropped from',[37.0,48.6,6.6,6.8],(t,l,s)=>{hl('804',t,s.t0-1,C.amber,'',{fa:.12});strike([39.4,48.2],[37.6,48.85],t,s.t0+.3,2.4,{png:'bm',L:60,col:C.red,bend:.05});pin([39.4,48.2],t,s.t0+.2,C.red,50);chip('RELEASED FAR BEHIND THE LINE',0,330,t,s.t0+.3,C.red);APX('Illustrative');});
S('Front-line cities like Zaporizhzhia, Kharkiv,',[36.4,48.9,6.7,6.9],(t,l,s)=>{[[Q3.zap,'ZAPORIZHZHIA',[0,-.22]],[Q3.khar,'KHARKIV',[0,.22]],[Q3.slov,'SLOVIANSK',[.9,.12]],[Q3.kram,'KRAMATORSK',[.95,-.12]]].forEach(([p,n,o],i)=>{ping(p,t,s.t0+.2+i*.35,C.red,60);cname([p[0]+o[0],p[1]+o[1]],n,t,s.t0+.3+i*.35,{size:26});});});
S('On Wednesday, one guided bomb',[31.5,49,5.6,5.8],(t,l,s)=>{FT('Zaporizhzhia house after glide bomb, no gore (C7)',t,s);});
S('Explosive like the kind made',[43.40,56.245,11.4,11.7],(t,l,s)=>{night(.4);fireG(...pr(Q3.dz),70,t,.8);site(Q3.dz,'DZERZHINSK','',t,s.t0+.2,{col:C.red});});
// ---------------- THE PLANT ----------------
S('So what is the Sverdlov',[43.40,56.245,12.0,12.3],(t,l,s)=>{dim(.35);kin('THE SVERDLOV PLANT',W/2,H/2-30,t,s.t0+.2,s.t1+.3,120,C.white,{ls:8});},{sx:[[0,'whoosh_long',-20]]});
S('It is a state-owned defence',[40.6,56.0,5.6,5.8],(t,l,s)=>{pin(Q3.mos,t,s.t0+.2,C.white,60);cname([37.62,55.45],'MOSCOW',t,s.t0+.2,{size:30});ruler(Q3.mos,Q3.dz,'~400 KM',t,s.t0+.5,C.amber);site(Q3.dz,'DZERZHINSK','',t,s.t0+1.2,{col:C.red});});
S('According to Ukrainian reports, it',[31.5,49,5.6,5.8],(t,l,s)=>stmt('img_ss_sverdlov',null,null,'','',t,s,C.red,{src:'UKRINFORM'}));
S('Ukrainian outlets also say it',[31.5,49,5.6,5.8],(t,l,s)=>{bg(.9);['ISKANDER','KINZHAL','ZIRCON'].forEach((n,i)=>txt(n,W/2+(i-1)*480,H/2,{size:80,align:'center',a:A(t,s.t0+.3+i*.4),color:C.white,ls:6}));chip('UKRAINIAN MEDIA CLAIM · NOT CONFIRMED',0,330,t,s.t0+.2,C.amber);});
S('Those claims have not been',[43.40,56.245,12.0,12.2],(t,l,s)=>{night(.3);chip('NOT INDEPENDENTLY CONFIRMED',0,330,t,s.t0+.1,C.amber);});
S('The arsenal at Yuganets matters',[43.25,56.28,11.2,11.5],(t,l,s)=>{night(.3);site(Q3.yug,'53rd GRAU ARSENAL','Yuganets (approx. location)',t,s.t0+.2,{col:C.amber,dx:-220,dy:-120});});
S('It belongs to the Russian',[43.25,56.28,11.5,11.7],(t,l,s)=>{night(.3);site(Q3.yug,'53rd GRAU ARSENAL','Defence Ministry · missiles & artillery',t,s.t0-1,{col:C.amber,dx:-220,dy:-120});});
S('Ukrainian outlets say it stores',[31.5,49,5.6,5.8],(t,l,s)=>stmt('img_ss_arsenal',null,null,'','',t,s,C.amber,{src:'H.UA'}));
S('Those are the same kinds',[31.5,49,5.6,5.8],(t,l,s)=>{FT('Glide bomb impact site, buildings only (C7)',t,s);});
S('Ukraine has not officially claimed',[43.40,56.245,11.8,12.0],(t,l,s)=>{night(.35);chip('NO OFFICIAL CLAIM YET',0,330,t,s.t0+.1,C.amber);});
S('Russian officials in the region',[43.9,56.3,7.4,7.6],(t,l,s)=>{oblast('NizhnyNovgorod',t,s.t0,C.red,.2);chip('NO DAMAGE STATEMENT',0,330,t,s.t0+.2,C.red);});
S('Local channels reported a fire',[43.40,56.245,12.2,12.4],(t,l,s)=>{night(.4);fireG(...pr(Q3.dz),90,t,1);[0,.5,1.1].forEach(d=>ping(Q3.dz,t,s.t0+d,C.amber,70));APX('Illustration — reported fire');});
S('Flights were restricted at the',[43.78,56.23,10.6,10.8],(t,l,s)=>{site(Q3.nnair,'NIZHNY NOVGOROD AIRPORT','Flights restricted',t,s.t0+.2,{col:C.amber});});
S('And we have not yet',[43.40,56.245,12.6,12.8],(t,l,s)=>{dim(.2);chip('SATELLITE IMAGES: NOT YET',0,330,t,s.t0+.2,C.amber);APX('Sentinel-2 cloudless 2020 (EOX) · not current');});
S('So for now, this is',[43.40,56.245,12.0,12.1],(t,l,s)=>{night(.35);kin('REPORTED — NOT CONFIRMED',W/2,H/2,t,s.t0+.2,s.t1+.3,90,C.amber,{ls:4});});
S('But the target is not',[43.40,56.245,11.0,11.2],(t,l,s)=>{night(.3);site(Q3.dz,'SVERDLOV PLANT','Also hit · Oct 2024',t,s.t0+.2,{col:C.red});});
S('In October 2024, Ukraine\'s General',[31.5,49,5.6,5.8],(t,l,s)=>stmt('img_ss_2024',null,null,'','',t,s,C.amber,{src:'AL JAZEERA · 20 OCT 2024'}));
S('Coming back to the same',[43.40,56.245,11.6,11.8],(t,l,s)=>{night(.3);chip('2024 → 2026: SAME TARGET',0,330,t,s.t0+.2,C.amber);});
S('And Dzerzhinsk was not alone.',[39.0,51.5,4.5,4.7],(t,l,s)=>{hl('643',t,s.t0-1,C.red,'',{fa:.1});[Q3.dz,Q3.temr,Q3.belbek,Q3.moroz].forEach((p,i)=>ping(p,t,s.t0+.2+i*.3,C.amber,60));});
S('On the same night, eyewitness',[37.38,45.28,9.4,9.7],(t,l,s)=>{site(Q3.temr,'TEMRYUK PORT','Sea of Azov · ship reportedly damaged',t,s.t0+.2,{col:C.amber});});
S('Explosions were also reported near',[33.56,44.72,9.2,9.4],(t,l,s)=>{site(Q3.belbek,'BELBEK','Air base · explosions reported',t,s.t0+.2,{col:C.amber,dx:-240,dy:-60});site(Q3.kacha,'KACHA','Air base · explosions reported',t,s.t0+.6,{col:C.amber,dx:200,dy:-120});});
S('Russia\'s governor in Sevastopol said',[33.52,44.6,9.6,9.8],(t,l,s)=>{pin(Q3.sev,t,s.t0+.2,C.red,60);chip('SEVASTOPOL GOVERNOR: “REPELLED”',0,330,t,s.t0+.3,C.red);});
S('A few days earlier, Ukraine\'s',[31.04,59.97,8.0,8.3],(t,l,s)=>{site(Q3.moroz,'MOROZOV PLANT','Leningrad region · Iskander-M parts (SSO claim)',t,s.t0+.2,{col:C.amber});});
// ---------------- TWO WARS ----------------
S('This is where the two',[38,51,4.3,4.5],(t,l,s)=>{hl('804',t,s.t0-.5,C.amber,'',{fa:.18});hl('643',t,s.t0-.5,C.red,'',{fa:.12});kin('TWO WARS THIS WINTER',W/2,H/2-30,t,s.t0+.2,s.t1+.3,110,C.white,{ls:6});},{sx:[[0,'whoosh_long',-20]]});
S('Russia is trying to make',[31.5,49,5.6,5.8],(t,l,s)=>{FT('Blackout city at night (C2)',t,s);});
S('Cut the power, hit the',[32.0,49.0,5.6,5.8],(t,l,s)=>{grid3(t,s.t0,.3);dnipro(t,s.t0+.3);['CUT THE POWER','HIT THE BRIDGES','SLOW THE TRAINS'].forEach((x,i)=>{if(t>s.t0+.2+i*.7&&t<s.t0+.9+i*.7)chip(x,0,330,t,s.t0+.2+i*.7,C.red);});});
S('Ukraine cannot match that missile',[31.5,49,5.6,5.8],(t,l,s)=>{FT('Ukrainian long-range drone launch, official (C9)',t,s);});
S('So it is going after',[40,53,4.6,4.8],(t,l,s)=>{hookRoute(t,s.t0);[Q3.dz,Q3.yug,Q3.moroz,Q3.temr].forEach((p,i)=>ping(p,t,s.t0+.8+i*.4,C.amber,60));chip('PLANTS · ARSENALS · MISSILE PARTS',0,330,t,s.t0+.3,C.amber);APX('Illustrative routes');});
S('The logic is simple.',[31.5,49,5.6,5.8],(t,l,s)=>{bg(.92);kin('THE LOGIC',W/2,H/2-20,t,s.t0+.1,s.t1+.3,110,C.white,{ls:8});});
S('A glide bomb that is',[31.5,49,5.6,5.8],(t,l,s)=>{bg(.92);q2('NEVER BUILT = NEVER DROPPED',' ',t,s,C.amber,84);});
S('A warhead that burns in',[43.40,56.245,11.8,12.0],(t,l,s)=>{night(.35);fireG(...pr(Q3.dz),80,t,1);APX('Illustration');});
S('But there is a limit.',[31.5,49,5.6,5.8],(t,l,s)=>{FT('Russian MoD: Su-34 / bombs being loaded (C8, labelled)',t,s);});
S('One strike, even a good',[40,54,4.4,4.6],(t,l,s)=>{hl('643',t,s.t0-1,C.red,'',{fa:.1});chip('ONE STRIKE ≠ NO WAR ECONOMY',0,330,t,s.t0+.2,C.red);});
S('Russia has many plants, and',[43.40,56.245,11.2,11.4],(t,l,s)=>{night(.3);site(Q3.dz,'SVERDLOV PLANT','Hit in 2024 · still working',t,s.t0+.2,{col:C.amber});});
S('To change what happens over',[31.5,49,5.6,5.8],(t,l,s)=>{bg(.9);txt('AGAIN · AND AGAIN · FASTER THAN REPAIRS',W/2,H/2,{size:64,align:'center',a:A(t,s.t0+.2),color:C.white,ls:4});});
S('And the clock favours Russia',[31.5,49,5.6,5.8],(t,l,s)=>{FT('Cold street / snow, Ukraine (C2)',t,s);});
S('Every week of cold makes',[31.5,49,5.6,5.8],(t,l,s)=>{FT('Generator / people in the dark (C2)',t,s);});
S('Ukraine\'s engineers are working around',[31.5,49,5.6,5.8],(t,l,s)=>{FT('Repair crews at night (C1)',t,s);});
S('But you cannot import your',[32,49,5.6,5.8],(t,l,s)=>{grid3(t,s.t0,.35);counter(40,W/2,H/2,t,s.t0+.2,s.t0+1.2,{size:130,color:C.red,suf:' STRIKES · 3 DAYS'});});
S('That is why the air',[31.5,49,5.6,5.8],(t,l,s)=>{FT('Ukrainian F-16 take-off (C6)',t,s);kin('THE AIR WAR',W/2,H/2-30,t,s.t0+.2,s.t1+.3,120,C.white,{ls:8});},{sx:[[0,'whoosh_long',-20]]});
S('Ukraine needs every interceptor it',[31.5,49,5.6,5.8],(t,l,s)=>{FT('Air defence / interceptor drones (C6)',t,s);});
S('And its F-16s are now',[31.5,49,5.6,5.8],(t,l,s)=>{FT('F-16 in flight (C6)',t,s);});
S('Every jet sent after a',[31.5,49,5.6,5.8],(t,l,s)=>{FT('F-16 on the ground / pilot (C6)',t,s);});
S('For Russia, the question is',[37.62,55.75,5.8,6.0],(t,l,s)=>{hl('643',t,s.t0-1,C.red,'',{fa:.1});chip('CHEAP DRONES · CHEAP BOMBS · HUGE NUMBERS',0,330,t,s.t0+.2,C.red);});
S('If Ukraine can make that',[40,53,4.6,4.8],(t,l,s)=>{hookRoute(t,s.t0);chip('UKRAINE’S BET',0,330,t,s.t0+.3,C.amber);APX('Illustrative routes');});
// ---------------- WATCH LIST ----------------
S('Here is what will tell',[31.5,49,5.6,5.8],(t,l,s)=>{FT('Ukrainian city at dusk (C2)',t,s);},{sx:[[0,'whoosh_long',-20]]});
S('First, Dzerzhinsk.',[43.40,56.245,11.0,11.3],(t,l,s)=>{tag('1 · DZERZHINSK',t,s.t0,C.amber);night(.3);site(Q3.dz,'SVERDLOV PLANT','',t,s.t0+.2,{col:C.red});site(Q3.yug,'YUGANETS','',t,s.t0+.5,{col:C.amber,dx:-160,dy:-90});});
S('If they show little, Moscow',[40,54,4.4,4.6],(t,l,s)=>{hl('643',t,s.t0-1,C.red,'',{fa:.1});chip('MOSCOW: “THE DRONES FAILED”?',0,330,t,s.t0+.2,C.red);});
S('Second, Ukraine\'s power schedule.',[31.8,48.9,5.6,5.8],(t,l,s)=>{tag('2 · THE POWER SCHEDULE',t,s.t0,C.amber);alerts(t,s.t0+.1,C.amber);});
S('If the cuts shrink as',[31.5,49,5.6,5.8],(t,l,s)=>{FT('Lights coming back on / repair crew (C1)',t,s);});
S('And third, the skies over',[31.5,49,5.6,5.8],(t,l,s)=>{tag('3 · THE SKIES',t,s.t0,C.amber);FT('F-16 / interceptor at night (C6)',t,s);});
S('And watch Moscow\'s answer.',[37.62,55.75,6.2,6.4],(t,l,s)=>{hl('643',t,s.t0-1,C.red,'',{fa:.1});pin(Q3.mos,t,s.t0+.2,C.red,70);});
S('When Ukraine hit the Crimean',[34.5,45.3,7.2,7.4],(t,l,s)=>{site([36.5,45.3],'CRIMEAN BRIDGE','Hit by Ukraine · 17 Nov',t,s.t0+.2,{col:C.amber});chip('PUTIN VOWED TO RETALIATE',0,330,t,s.t0+.4,C.red);});
S('For now, the lights are',[31.5,49,5.6,5.8],(t,l,s)=>{FT('Blackout city at night (C2)',t,s);});
S('Both sides are trying to',[38,52,4.3,4.5],(t,l,s)=>{hl('804',t,s.t0-.5,C.amber,'',{fa:.16});hl('643',t,s.t0-.5,C.red,'',{fa:.1});fireG(...pr(Q3.dz),40,t,.8);alerts(t,s.t0+.2,C.red,.8);});
S('This is Northbound.',[38,52,4.3,4.4],(t,l,s)=>{endcard(t,s.t0+.2);},{endcard:true});
