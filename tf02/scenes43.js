// ======================= TF02 MAPS · UST-LUGA =======================
const NB='#3d8bff',RUC='#ff2a1f';
Object.assign(P9,{usl:[28.32,59.68],pri:[28.61,60.36],nvr:[37.77,44.72],nar:[28.19,59.38],auv:[27.90,59.33],kou:[26.70,60.87],vir:[27.70,60.58],rez:[27.33,56.51],var:[24.57,54.22],vil:[25.28,54.69],kau:[23.90,54.90],lov:[26.23,60.46],vnov:[31.27,58.52],kyiv:[30.52,50.45],spb:[30.32,59.94],tag:[38.90,47.22],psk:[28.33,57.82],kabl:[27.70,59.20],ber:[27.10,56.70],rug:[27.70,57.00]});
(function(){const r=byId['643'],u=byId['804'];if(!r||!u||r._cf)return;const isC=p=>{let x=0,y=0;p[0].forEach(q=>{x+=q[0];y+=q[1];});x/=p[0].length;y/=p[0].length;return x>32.3&&x<36.8&&y>44.2&&y<46.3;};const RP=r.geometry.type==='Polygon'?[r.geometry.coordinates]:r.geometry.coordinates;const cr=RP.filter(isC);if(!cr.length)return;byId['643']={...r,_cf:1,geometry:{type:'MultiPolygon',coordinates:RP.filter(p=>!isC(p))}};const UP=u.geometry.type==='Polygon'?[u.geometry.coordinates]:u.geometry.coordinates;byId['804']={...u,geometry:{type:'MultiPolygon',coordinates:UP.concat(cr)}};})();
const RT43=[[32.6,51.9],[31.6,54.4],[30.0,56.9],[29.0,58.6],[28.32,59.68]];
function ua(t,t0,o={}){liftId('804',t,t0,'#ffd500',{h:8,fa:o.fa??.55,lw:3});}
function ru(t,t0,o={}){liftId('643',t,t0,RUC,{h:10,fa:o.fa??.5,lw:3});}
function bal(t,t0,o={}){[['233',0],['428',.1],['440',.2]].forEach(([id,d])=>liftId(id,t,t0+d,NB,{h:8,fa:o.fa??.6,lw:3}));}
function usl(t,t0,lab='UST-LUGA'){icon3('flagw_refinery',P9.usl,90,t,t0,{lab,col:'#ffd23c'});}
const X=(t,l,s)=>{dim(0);};
// ---- HOOK ----
S('Then came the part he could not hide.',[29.5,59.4,6.6,7.0],(t,l,s)=>{ru(t,s.t0,{fa:.45});bal(t,s.t0+.2,{fa:.45});usl(t,s.t0+.4);if(t>s.t0+1.2){const [x,y]=pr(P9.usl);boom(x,y,t,s.t0+1.2);}pin9(P9.spb,'ST PETERSBURG',t,s.t0+.6,'#ffffff',{dy:-55});},{sx:[[0,'whoosh_long',-20]]});
S('So two questions hang over the Gulf of Finland tonight.',[27.0,59.6,4.6,4.9],(t,l,s)=>{ru(t,s.t0,{fa:.4});bal(t,s.t0,{fa:.55});usl(t,s.t0+.2);[P9.auv,P9.kou,P9.rez].forEach((p,i)=>ring9(p,50,t,s.t0+1+i*.3,'#ff3b2f',{w:5}));});
S('kilometres to hit this one',[30,52,4,4],X);
S('Ust-Luga sits on the Gulf of Finland',[29.0,55.0,4.6,5.0],(t,l,s)=>{ua(t,s.t0);ru(t,s.t0+.1,{fa:.45});bal(t,s.t0+.2);usl(t,s.t0+.5);neon([P9.kyiv,[31,55],P9.usl],t,s.t0+.8,1.8,'#ffffff',{w:5,dash:[14,10]});if(t>s.t0+2.4)tagLbl('1,000+ KM FROM UKRAINE',W/2,H-150,'#ffd23c',A(t,s.t0+2.4,.3));});
S('And it sits about thirty kilometres from the border of Estonia',[28.1,59.5,8.6,9.0],(t,l,s)=>{ru(t,s.t0,{fa:.4});liftId('233',t,s.t0+.1,NB,{h:8,fa:.65});usl(t,s.t0+.2);neon([P9.usl,[28.04,59.45]],t,s.t0+.8,1,'#ffffff',{w:5,dash:[12,8]});pin9(P9.nar,'NARVA · ESTONIA',t,s.t0+1.2,NB,{dy:55});if(t>s.t0+1.6)tagLbl('~30 KM TO NATO',W/2,H-150,'#ffd23c',A(t,s.t0+1.6,.3));});
S('ukraine\'s general staff confirmed it',[30,52,4,4],X);
S('Over the past nine months, Ukraine has come back',[30.0,56.4,5.0,5.3],(t,l,s)=>{ua(t,s.t0);ru(t,s.t0,{fa:.45});bal(t,s.t0+.1,{fa:.5});neon(RT43,t,s.t0+.4,2.6,'#ffd23c',{w:6});mover('flagw_drone',RT43,t,s.t0+.6,4.2,'#ffd23c',{L:55});usl(t,s.t0+.3);});
S('sending drones further than almost',[30,52,4,4],X);
// ---- WHAT IT IS ----
S('But in 2025, about one point one five million barrels',[28.9,59.9,7.6,8.0],(t,l,s)=>{ru(t,s.t0,{fa:.4});bal(t,s.t0,{fa:.45});usl(t,s.t0+.2);mover('flagw_tanker',[P9.usl,[27.5,59.85],[25.5,59.75],[23.5,59.6]],t,s.t0+.6,5,'#ffd23c',{L:70});if(t>s.t0+1.2)tagLbl('~1.15M BARRELS / DAY (2025)',W/2,H-150,'#ffd23c',A(t,s.t0+1.2,.3));},{sx:[[0,'whoosh_long',-20]]});
S('through it every day that',[30,52,4,4],X);
S('Together with Primorsk, a little further along the same coast',[33.0,53.0,3.9,4.2],(t,l,s)=>{ru(t,s.t0,{fa:.5});[[P9.usl,'UST-LUGA · 20%'],[P9.pri,'PRIMORSK · 22%'],[P9.nvr,'NOVOROSSIYSK · 17%']].forEach(([p,n],i)=>{icon3('flagw_refinery',p,70,t,s.t0+.4+i*.4);pin9(p,n,t,s.t0+.4+i*.4,'#ffd23c',{dy:-55,dx:i==1?120:0});});if(t>s.t0+2)tagLbl('~60% OF SEABORNE CRUDE (APR 2026)',W/2,H-150,'#ffd23c',A(t,s.t0+2,.3));});
S('most of the oil that',[30,52,4,4],X);
// ---- STRIKES ----
S('Ukraine first went after the Baltic ports in a big way in March 2026.',[28.7,59.95,8.0,8.4],(t,l,s)=>{ru(t,s.t0,{fa:.4});usl(t,s.t0);icon3('flagw_refinery',P9.pri,80,t,s.t0+.2,{lab:'PRIMORSK',col:'#ffd23c'});['22','25','27','29','31'].forEach((d,i)=>{if(t>s.t0+.8+i*.6){const [x,y]=pr(P9.usl);boom(x,y,t,s.t0+.8+i*.6);tagLbl(d+' MAR',W/2-400+i*200,H-150,'#ffd23c',A(t,s.t0+.8+i*.6,.3));}});},{sx:[[0,'whoosh_long',-20]]});
S('russian authorities said ust luga',[30,52,4,4],X);
S('Tanker departures dropped from sixteen or seventeen a week to just two.',[27.0,59.8,7.0,7.3],(t,l,s)=>{bg(.82);bars9([['BEFORE',17,'#3d8bff'],['SPRING 2026',2,'#ff3b2f']],t,s.t0,W/2-260,H-260,{bw:220,hmax:420});txt('TANKER DEPARTURES PER WEEK',W/2,140,{size:50,align:'center',weight:800});});
S('The same researchers estimated',[28.3,59.7,8.2,8.5],(t,l,s)=>{ru(t,s.t0,{fa:.35});usl(t,s.t0);if(t>s.t0+.4)txt('$1.76 BILLION',W/2,H/2-40,{size:130,weight:800,color:'#ff3b2f',align:'center',a:A(t,s.t0+.4,.3)});if(t>s.t0+.9)tagLbl('LOST EXPORT REVENUE · MAR–APR 2026 (KSE)',W/2,H-150,'#ffd23c',A(t,s.t0+.9,.3));});
S('lost oil export revenue not',[30,52,4,4],X);
S('The Novatek terminal was hit again on August 14th.',[28.32,59.68,10.0,10.4],(t,l,s)=>{usl(t,s.t0,'NOVATEK COMPLEX');[['14 AUG',0],['EARLY SEP',1]].forEach(([n,i])=>{if(t>s.t0+.6+i*1.6){const [x,y]=pr([28.31+i*.03,59.68]);boom(x,y,t,s.t0+.6+i*1.6);tagLbl(n,W/2-160+i*320,H-150,'#ffd23c',A(t,s.t0+.6+i*1.6,.3));}});});
S('military intelligence said it had',[30,52,4,4],X);
S('And on the night of November 11th came one of the heaviest strikes yet.',[28.32,59.68,10.6,11.0],(t,l,s)=>{usl(t,s.t0,'NOVATEK COMPLEX');[[28.30,59.69],[28.34,59.675],[28.31,59.67],[28.33,59.69],[28.35,59.68]].forEach((p,i)=>{if(t>s.t0+1+i*.5){const [x,y]=pr(p);boom(x,y,t,s.t0+1+i*.5);}});if(t>s.t0+3.6)tagLbl('5 TANKS · 150,000 M³ · LOADING BERTH',W/2,H-150,'#ff3b2f',A(t,s.t0+3.6,.3));});
S('said its forces hit five',[30,52,4,4],X);
// ---- THE RT43 / NATO ----
S('To reach Ust-Luga from Ukraine, drones have to fly north',[28.5,56.0,4.8,5.1],(t,l,s)=>{ua(t,s.t0);ru(t,s.t0,{fa:.45});liftId('112',t,s.t0+.1,'#ffffff',{h:6,fa:.4});bal(t,s.t0+.2);neon(RT43,t,s.t0+.6,3,'#ffd23c',{w:6});mover('flagw_drone',RT43,t,s.t0+.8,4.5,'#ffd23c',{L:55});},{sx:[[0,'whoosh_long',-20]]});
S('western border on one side',[30,52,4,4],X);
S('And Russia has filled that border region with electronic warfare.',[28.6,57.5,5.6,5.9],(t,l,s)=>{ru(t,s.t0,{fa:.45});bal(t,s.t0);[[29.3,58.4],[29.6,57.4],[30.2,56.3],[28.9,59.2]].forEach((p,i)=>{icon3('flagw_jammer',p,70,t,s.t0+.4+i*.3);ring9(p,70,t,s.t0+.6+i*.3,'#ff3b2f',{dash:[10,8]});});});
S('and push drones off course',[30,52,4,4],X);
S('Imagine a drone that has been flying for hours',[27.8,57.6,5.8,6.1],(t,l,s)=>{ru(t,s.t0,{fa:.4});bal(t,s.t0);mover('flagw_drone',[[30.5,56.0],[29.6,57.3],[28.6,57.8],[27.4,57.4],[26.4,57.1]],t,s.t0+.4,6,'#ff3b2f',{L:55});neon([[29.6,57.3],[28.6,57.8],[27.4,57.4],[26.4,57.1]],t,s.t0+2.2,3,'#ff3b2f',{w:5,dash:[12,8]});});
S('its navigation signal is jammed',[30,52,4,4],X);
S('In March, a Ukrainian drone crashed in Lithuania.',[25.8,57.0,5.4,5.7],(t,l,s)=>{bal(t,s.t0);ru(t,s.t0,{fa:.4});[[P9.var,'LITHUANIA · 23 MAR',0],[[27.0,55.9],'LATVIA · 25 MAR',1],[P9.auv,'ESTONIA · AUVERE · 25 MAR',2]].forEach(([p,n,i])=>{if(t>s.t0+.5+i*1.1){const [x,y]=pr(p);boom(x,y,t,s.t0+.5+i*1.1);}pin9(p,n,t,s.t0+.6+i*1.1,'#ff3b2f',{dy:-55});});},{sx:[[0,'whoosh_long',-20]]});
S('estonia one of them hit',[30,52,4,4],X);
S('On March 29th, two drones fell near Kouvola in Finland.',[27.4,60.3,6.8,7.2],(t,l,s)=>{liftId('246',t,s.t0,NB,{h:8,fa:.6});ru(t,s.t0,{fa:.4});mover('flagw_drone',[[29.0,60.0],[27.8,60.5],P9.kou],t,s.t0+.3,2,'#ff3b2f',{L:55});pin9(P9.kou,'KOUVOLA · LIVE WARHEAD',t,s.t0+2.4,'#ff3b2f',{dy:-55});});
S('model police later said it',[30,52,4,4],X);
S('A stray drone exploded at an oil storage facility in Rēzekne',[27.3,56.6,7.4,7.8],(t,l,s)=>{liftId('428',t,s.t0,NB,{h:8,fa:.6});ru(t,s.t0,{fa:.4});mover('flagw_drone',[[29.0,56.8],P9.rez],t,s.t0+.3,1.8,'#ff3b2f',{L:55});if(t>s.t0+2.1){const [x,y]=pr(P9.rez);boom(x,y,t,s.t0+2.1);}pin9(P9.rez,'RĒZEKNE · 7 MAY',t,s.t0+2.3,'#ff3b2f',{dy:-55});});
S('empty tanks latvia\'s defence minister',[30,52,4,4],X);
S('Twelve days later, on May 19th, a Romanian F-16',[27.2,59.0,7.0,7.4],(t,l,s)=>{liftId('233',t,s.t0,NB,{h:8,fa:.6});ru(t,s.t0,{fa:.4});mover('flagw_drone',[[28.4,58.8],P9.kabl],t,s.t0+.3,2.4,'#ff3b2f',{L:55});mover('flagw_fighter_jet',[[24.5,59.4],[26.6,59.25],P9.kabl],t,s.t0+.6,2.1,'#3d8bff',{L:70});if(t>s.t0+2.8){const [x,y]=pr(P9.kabl);boom(x,y,t,s.t0+2.8);}if(t>s.t0+3.1)tagLbl('FIRST NATO SHOOT-DOWN OVER ESTONIA',W/2,H-150,'#3d8bff',A(t,s.t0+3.1,.3));});
S('shot down a suspected ukrainian',[30,52,4,4],X);
S('In June, a French Rafale shot down a drone over Latvia',[26.6,56.4,6.0,6.3],(t,l,s)=>{bal(t,s.t0);ru(t,s.t0,{fa:.4});[[P9.ber,'JUNE · RAFALE'],[P9.rug,'AUG · EUROFIGHTER']].forEach(([p,n],i)=>{mover('flagw_fighter_jet',[[23.5,56.8+i*.3],p],t,s.t0+.4+i*1.4,1.6,'#3d8bff',{L:65});if(t>s.t0+2+i*1.4){const [x,y]=pr(p);boom(x,y,t,s.t0+2+i*1.4);}pin9(p,n,t,s.t0+2.1+i*1.4,'#3d8bff',{dy:-55});});});
S('by electronic warfare in august',[30,52,4,4],X);
S('During the Ust-Luga strike, air raid alerts went off',[26.0,57.2,5.4,5.7],(t,l,s)=>{bal(t,s.t0,{fa:.7});ru(t,s.t0,{fa:.4});usl(t,s.t0+.2);[P9.vil,P9.kau,[24.1,56.95],[24.75,59.44]].forEach((p,i)=>ring9(p,60,t,s.t0+.6+i*.3,'#ff3b2f',{w:6}));pin9(P9.vil,'VILNIUS ✈ CLOSED',t,s.t0+2,'#ff3b2f',{dy:-55});pin9(P9.kau,'KAUNAS ✈ CLOSED',t,s.t0+2.3,'#ff3b2f',{dy:55});},{sx:[[0,'whoosh_long',-20]]});
S('lithuania temporarily closed the airports',[30,52,4,4],X);
S('Ten days after that, a Russian cargo ship called Sparta II',[26.6,60.0,7.2,7.6],(t,l,s)=>{liftId('246',t,s.t0,NB,{h:8,fa:.6});liftId('233',t,s.t0,NB,{h:8,fa:.5});ru(t,s.t0,{fa:.4});mover('flagw_cargo_ship',[[28.0,60.1],[26.6,60.2],P9.lov],t,s.t0+.3,3,'#ffd23c',{L:70});if(t>s.t0+3.2){const [x,y]=pr(P9.lov);boom(x,y,t,s.t0+3.2);}pin9(P9.lov,'SPARTA II · NEAR LOVIISA',t,s.t0+3.4,'#ff3b2f',{dy:-55});});
S('drifted into finnish waters finland\'s',[30,52,4,4],X);
// ---- REACTIONS ----
S('So far, NATO\'s eastern members have not turned against Ukraine.',[22,58,4.6,4.9],(t,l,s)=>{ua(t,s.t0,{fa:.6});bal(t,s.t0+.3,{fa:.7});['578','752','208','352'].forEach((id,i)=>liftId(id,t,s.t0+.8+i*.1,NB,{h:6,fa:.5}));});
S('for the incidents while accepting',[30,52,4,4],X);
S('Russia has suggested that the Baltic states are letting Ukraine use their airspace',[31.5,57.0,4.6,4.9],(t,l,s)=>{ru(t,s.t0,{fa:.5});bal(t,s.t0+.2,{fa:.6});pin9([37.62,55.75],'MOSCOW',t,s.t0+.3,RUC,{dy:-55});neon([[37.62,55.75],[26.5,57.0]],t,s.t0+.8,1.4,RUC,{w:5,dash:[14,10]});if(t>s.t0+2.2)tagLbl('"AIRSPACE FOR UKRAINE"',W/2,H-150,'#ff3b2f',A(t,s.t0+2.2,.3));});
S('kremlin spokesman dmitry peskov warned',[30,52,4,4],X);
S('And the tension is not only in the air.',[28.2,59.35,9.2,9.6],(t,l,s)=>{liftId('233',t,s.t0,NB,{h:8,fa:.6});ru(t,s.t0,{fa:.4});usl(t,s.t0+.2);pin9(P9.nar,'NARVA · BORDER CLOSED 1 DEC',t,s.t0+.6,'#ff3b2f',{dy:55});neon([P9.nar,P9.usl],t,s.t0+1,1.2,'#ffffff',{w:4,dash:[10,8]});},{sx:[[0,'whoosh_long',-20]]});
S('for at least six months',[30,52,4,4],X);
S('On the same night as the latest Ust-Luga strike',[33.0,54.0,4.4,4.7],(t,l,s)=>{ua(t,s.t0);ru(t,s.t0,{fa:.45});[[P9.usl,'UST-LUGA'],[P9.vnov,'VELIKY NOVGOROD · AKRON'],[P9.tag,'TAGANROG']].forEach(([p,n],i)=>{if(t>s.t0+.6+i*.7){const [x,y]=pr(p);boom(x,y,t,s.t0+.6+i*.7);}pin9(p,n,t,s.t0+.7+i*.7,'#ffd23c',{dy:-55});});if(t>s.t0+3)tagLbl('NOT A RAID — A SYSTEM',W/2,H-150,'#ffd23c',A(t,s.t0+3,.3));});
S('plant in veliky novgorod which',[30,52,4,4],X);
S('Russia, for its part, now has to defend this coast too.',[29.3,59.6,6.4,6.7],(t,l,s)=>{ru(t,s.t0,{fa:.45});usl(t,s.t0+.2);[P9.usl,P9.pri,P9.spb].forEach((p,i)=>{icon3('flagw_radar_dish',p,60,t,s.t0+.5+i*.3);ring9(p,55,t,s.t0+.7+i*.3,RUC,{dash:[10,8]});});if(t>s.t0+1.8)tagLbl('69 DRONES DOWNED · 11 DEC',W/2,H-150,'#ffd23c',A(t,s.t0+1.8,.3));});
S('region\'s governor reported sixty nine',[30,52,4,4],X);
S('So where does this leave us?',[28.0,57.5,5.0,5.3],(t,l,s)=>{ua(t,s.t0,{fa:.45});ru(t,s.t0,{fa:.45});bal(t,s.t0+.2);neon(RT43,t,s.t0+.4,2,'#ffd23c',{w:6});usl(t,s.t0+.3);ring9([27.0,58.0],260,t,s.t0+2.4,'#3d8bff',{dash:[18,12]});});
S('each strike costs russia money',[30,52,4,4],X);
S('So here is the question.',[27.4,58.9,6.0,6.3],(t,l,s)=>{bal(t,s.t0,{fa:.65});ru(t,s.t0,{fa:.4});usl(t,s.t0+.2);[P9.auv,P9.kou,P9.rez,P9.var].forEach((p,i)=>ring9(p,55,t,s.t0+.6+i*.3,'#ff3b2f',{w:6}));});
S('when the drones fly so',[30,52,4,4],X);
