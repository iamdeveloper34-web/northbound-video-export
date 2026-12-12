// ======================= NB23 MAPS =======================
const NB='#3d8bff',RUC='#ff2a1f';
Object.assign(P9,{kyiv:[30.52,50.45],zap:[35.14,47.84],was:[-77.04,38.90],bru:[4.35,50.85],dor:[23.88,51.18],usl:[28.32,59.68],bol:[36.00,53.44],vnu:[37.29,55.60],dom:[37.90,55.41],zhu:[38.12,55.56],min:[27.56,53.90],crim:[34.1,45.0]});
(function(){const r=byId['643'],u=byId['804'];if(!r||!u||r._cf)return;const isC=p=>{let x=0,y=0;p[0].forEach(q=>{x+=q[0];y+=q[1];});x/=p[0].length;y/=p[0].length;return x>32.3&&x<36.8&&y>44.2&&y<46.3;};const RP=r.geometry.type==='Polygon'?[r.geometry.coordinates]:r.geometry.coordinates;const cr=RP.filter(isC);if(!cr.length)return;byId['643']={...r,_cf:1,geometry:{type:'MultiPolygon',coordinates:RP.filter(p=>!isC(p))}};const UP=u.geometry.type==='Polygon'?[u.geometry.coordinates]:u.geometry.coordinates;byId['804']={...u,geometry:{type:'MultiPolygon',coordinates:UP.concat(cr)}};})();
function ua(t,t0,o={}){liftId('804',t,t0,'#ffd500',{h:8,fa:o.fa??.55,lw:3});}
function ru(t,t0,o={}){liftId('643',t,t0,RUC,{h:10,fa:o.fa??.5,lw:3});}
function pl(t,t0,o={}){liftId('616',t,t0,NB,{h:8,fa:o.fa??.6,lw:3});}
const X=(t,l,s)=>{dim(0);};
// ---- HOOK ----
S('All of those shocks collided inside a single twenty-four-hour window.',[33,52,4.6,4.9],(t,l,s)=>{ua(t,s.t0);ru(t,s.t0+.1,{fa:.4});pl(t,s.t0+.2);pin9(P9.kyiv,'KYIV · CAR BOMB',t,s.t0+.5,'#ffd500',{dy:-60});pin9(P9.zap,'ZAPORIZHZHIA · BUSES',t,s.t0+1.2,'#ff3b2f',{dy:60});pin9(P9.mos,'MOSCOW · DRONES',t,s.t0+1.9,'#ffffff',{dy:-60});if(t>s.t0+2.6)tagLbl('ONE 24-HOUR WINDOW',W/2,H-150,'#ffd23c',A(t,s.t0+2.6,.3));},{sx:[[0,'whoosh_long',-20]]});
S('on a busy street in',[30,52,4,4],X);
// ---- KYIV ----
S('Start on Velyka Zhytomyrska Street in central Kyiv',[30.52,50.45,10.4,10.8],(t,l,s)=>{pin9(P9.kyiv,'VELYKA ZHYTOMYRSKA ST.',t,s.t0+.3,'#ff3b2f',{dy:-60});ring9(P9.kyiv,90,t,s.t0+.8,'#ff3b2f',{dash:[14,9]});if(t>s.t0+1.4){const [x,y]=pr(P9.kyiv);boom(x,y,t,s.t0+1.4);}},{sx:[[0,'whoosh_long',-20]]});
S('Shortly before noon on Friday,',[30,52,4,4],X);
S('Law enforcement sources say he left Ukraine for Poland',[27.5,51.6,6.0,6.3],(t,l,s)=>{ua(t,s.t0);pl(t,s.t0+.1);liftId('112',t,s.t0+.2,'#ffffff',{h:6,fa:.35});mover('flagw_car',[P9.kyiv,[28.7,50.9],[26.0,51.0],P9.dor],t,s.t0+.6,3.2,'#ffd23c',{L:60});pin9(P9.dor,'POLISH BORDER',t,s.t0+3.6,NB,{dy:-55});if(t>s.t0+4)tagLbl('11 DEC · LEFT FOR POLAND',W/2,H-150,'#ffd23c',A(t,s.t0+4,.3));});
S('President Volodymyr Zelenskyy confirmed the suspect',[26.5,52.3,5.6,5.9],(t,l,s)=>{ua(t,s.t0-2);pl(t,s.t0-2);liftId('112',t,s.t0,'#ffffff',{h:6,fa:.45});neon([P9.kyiv,P9.dor],t,s.t0-2,1,'#ffd23c',{w:5});neon([P9.dor,[22.5,52.2],[24.0,53.2],P9.min],t,s.t0+.6,2.4,'#ff3b2f',{w:5,dash:[14,9]});pin9(P9.min,'BELARUS',t,s.t0+3,'#ff3b2f',{dy:-55});});
S('booby trapped device detonated and',[30,52,4,4],X);
// ---- ZAPORIZHZHIA ----
S('And before the smoke even cleared, tragedy struck Zaporizhzhia.',[34.0,48.6,6.4,6.8],(t,l,s)=>{ua(t,s.t0);ru(t,s.t0+.1,{fa:.45});pin9(P9.zap,'ZAPORIZHZHIA',t,s.t0+.5,'#ff3b2f',{dy:-60});mover('flagw_drone',[[36.6,47.0],[35.8,47.5],P9.zap],t,s.t0+.9,1.8,'#ff3b2f',{L:60});if(t>s.t0+2.7){const [x,y]=pr(P9.zap);boom(x,y,t,s.t0+2.7);}},{sx:[[0,'whoosh_long',-20]]});
S('minibus in the oleksandrivskyi district',[30,52,4,4],X);
S('By Saturday morning, Ukraine\'s State Emergency Service confirmed',[35.14,47.84,8.6,9.0],(t,l,s)=>{pin9(P9.zap,'ZAPORIZHZHIA',t,s.t0-2,'#ff3b2f',{dy:-60});ring9(P9.zap,100,t,s.t0+.3,'#ff3b2f',{w:7});if(t>s.t0+.8)tagLbl('27 KILLED · 50 WOUNDED',W/2,H-150,'#ff3b2f',A(t,s.t0+.8,.3));});
S('with fifty others wounded including',[30,52,4,4],X);
// ---- THE CALL ----
S('And while emergency crews were still working in Zaporizhzhia',[-20,48,2.4,2.7],(t,l,s)=>{liftId('840',t,s.t0,NB,{h:8,fa:.55});ru(t,s.t0+.2,{fa:.55});neon([P9.was,[-30,62],[10,68],P9.mos],t,s.t0+.8,2.2,'#ffd23c',{w:6,dash:[16,10]});if(t>s.t0+3)tagLbl('45-MINUTE CALL · 7TH THIS YEAR',W/2,H-150,'#ffd23c',A(t,s.t0+3,.3));},{sx:[[0,'whoosh_long',-20]]});
S('conversation of the year when',[30,52,4,4],X);
S('Kremlin foreign policy aide Yuri Ushakov',[33,52,4.8,5.1],(t,l,s)=>{ua(t,s.t0);ru(t,s.t0+.1,{fa:.45});[0,1,2].forEach(i=>{mover('flagw_bus',[[37.3,52.0],[32.0,51.2]].map(p=>[p[0],p[1]-i*.8]),t,s.t0+.6+i*.4,3,'#39ff6a',{L:55});});if(t>s.t0+1.8)tagLbl('PRISONER SWAP · 15–16 DEC',W/2,H-150,'#39ff6a',A(t,s.t0+1.8,.3));});
S('Here is the twist that',[30,52,4,4],X);
// ---- DRONES ----
S('Between two o\'clock Friday afternoon and seven-thirty Saturday morning',[34.5,53.8,4.8,5.1],(t,l,s)=>{ua(t,s.t0);ru(t,s.t0,{fa:.45});[[33.0,51.6],[34.5,51.0],[35.6,50.6],[36.5,50.3],[32.0,51.9]].forEach((f,i)=>mover('flagw_drone',[f,[(f[0]+37.6)/2,(f[1]+55.75)/2],P9.mos],t,s.t0+.4+i*.35,3.2,'#ffd23c',{L:50}));ring9(P9.mos,120,t,s.t0+3.4,'#ff3b2f',{dash:[16,10]});if(t>s.t0+3.6)tagLbl('"600+ DRONES" · SOBYANIN CLAIM',W/2,H-150,'#ffd23c',A(t,s.t0+3.6,.3));},{sx:[[0,'whoosh_long',-20]]});
S('Moscow Mayor Sergey Sobyanin claimed',[30,52,4,4],X);
S('Earlier Friday, three major Moscow airports',[37.65,55.55,8.6,8.9],(t,l,s)=>{[[P9.vnu,'VNUKOVO'],[P9.dom,'DOMODEDOVO'],[P9.zhu,'ZHUKOVSKY']].forEach(([p,n],i)=>{icon3('flagw_plane',p,80,t,s.t0+.3+i*.3);pin9(p,n,t,s.t0+.3+i*.3,'#ff3b2f',{dy:-55});});if(t>s.t0+1.6)tagLbl('FLIGHTS HALTED',W/2,H-150,'#ff3b2f',A(t,s.t0+1.6,.3));});
S('and departures amid drone alerts',[30,52,4,4],X);
S('What Ukraine\'s General Staff did confirm',[32,56.5,4.6,4.9],(t,l,s)=>{ua(t,s.t0);ru(t,s.t0,{fa:.45});liftId('233',t,s.t0+.2,NB,{h:6,fa:.5});mover('flagw_drone',[[31.0,51.2],[29.5,55.5],P9.usl],t,s.t0+.6,2.6,'#ffd23c',{L:55});icon3('flagw_refinery',P9.usl,90,t,s.t0+.4,{lab:'UST-LUGA',col:'#ffd23c'});if(t>s.t0+3.2){const [x,y]=pr(P9.usl);boom(x,y,t,s.t0+3.2);}});
S('On top of that, monitoring channels reported',[35.2,52.4,6.2,6.5],(t,l,s)=>{ua(t,s.t0,{fa:.45});ru(t,s.t0,{fa:.45});mover('flagw_cruise',[[34.0,51.0],[35.1,52.4],P9.bol],t,s.t0+.4,2,'#ffd23c',{L:70});icon3('flagw_factory',P9.bol,80,t,s.t0+.2,{lab:'BOLKHOV PLANT',col:'#ffd23c'});if(t>s.t0+2.4){const [x,y]=pr(P9.bol);boom(x,y,t,s.t0+2.4);}if(t>s.t0+2.8)tagLbl('2ND NIGHT IN A ROW',W/2,H-150,'#ffd23c',A(t,s.t0+2.8,.3));});
S('oblast a sanctioned factory linked',[30,52,4,4],X);
// ---- WASHINGTON / BRUSSELS ----
S('Step back from the front line for ten seconds',[-25,48,2.4,2.7],(t,l,s)=>{liftId('840',t,s.t0,NB,{h:8,fa:.55});['056','276','250','380','724','616'].forEach((id,i)=>liftId(id,t,s.t0+.3+i*.1,NB,{h:6,fa:.5}));ru(t,s.t0+.6,{fa:.45});ring9(P9.was,60,t,s.t0+1.2,'#ffffff',{w:6});ring9(P9.bru,60,t,s.t0+1.5,NB,{w:6});},{sx:[[0,'whoosh_long',-20]]});
S('Because two major pillars of',[30,52,4,4],X);
S('On that exact same Friday, European Union ambassadors agreed',[18,52,3.8,4.1],(t,l,s)=>{['056','276','250','380','724','616','620','528','040','203','300','348','642','100','752','246','208','372','233','428','440','703','705','191','470','196','442'].forEach((id,i)=>liftId(id,t,s.t0+i*.04,NB,{h:6,fa:.55}));ru(t,s.t0+.8,{fa:.55});pin9(P9.bru,'BRUSSELS',t,s.t0+.6,'#ffd23c',{dy:-55});if(t>s.t0+1.4)tagLbl('22ND SANCTIONS PACKAGE',W/2,H-150,'#ffd23c',A(t,s.t0+1.4,.3));});
S('It takes direct aim at',[30,52,4,4],X);
S('Put all four pieces on the same table',[-10,48,2.6,2.9],(t,l,s)=>{[[P9.kyiv,'CAR BOMB','#ffd500',{dy:70,dx:40}],[P9.mos,'DRONES','#ff3b2f',{dy:-60,dx:60}],[P9.was,'NO SHUTDOWN','#ffffff',{dy:-55}],[P9.bru,'3-YEAR SANCTIONS',NB,{dy:-60,dx:-150}]].forEach(([p,n,c,o],i)=>{ring9(p,50,t,s.t0+.3+i*.5,c,{w:6});pin9(p,n,t,s.t0+.3+i*.5,c,o);});},{sx:[[0,'whoosh_long',-20]]});
S('Washington avoided a shutdown.',[30,52,4,4],X);
S('Everything now comes down to three hard markers',[-20,48,2.4,2.7],(t,l,s)=>{ua(t,s.t0,{fa:.5});ru(t,s.t0,{fa:.45});liftId('840',t,s.t0,NB,{h:8,fa:.5});[['NEXT WEEK · CONGRESS',P9.was,{dy:-55}],['15–16 DEC · SWAP',P9.kyiv,{dy:70,dx:40}],['NEW YEAR · TRUCE',P9.mos,{dy:-60,dx:60}]].forEach(([n,p,o],i)=>{ring9(p,55,t,s.t0+.5+i*.8,'#ffd23c',{w:6});pin9(p,n,t,s.t0+.5+i*.8,'#ffd23c',o);});});
S('watch how Congress moves on',[30,52,4,4],X);
