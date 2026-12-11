// ======================= NB22 MAPS =======================
const NB='#3d8bff',RUC='#ff2a1f';
Object.assign(P9,{tag:[38.90,47.22],ros:[39.72,47.23],kyiv:[30.52,50.45],cher:[31.29,51.50],vie:[16.37,48.21],don:[37.80,48.00],zap:[35.14,47.84],odesa:[30.73,46.48],mali:[-2.0,17.5],kerch:[36.47,45.35]});
(function(){const r=byId['643'],u=byId['804'];if(!r||!u||r._cf)return;const isC=p=>{let x=0,y=0;p[0].forEach(q=>{x+=q[0];y+=q[1];});x/=p[0].length;y/=p[0].length;return x>32.3&&x<36.8&&y>44.2&&y<46.3;};const RP=r.geometry.type==='Polygon'?[r.geometry.coordinates]:r.geometry.coordinates;const cr=RP.filter(isC);if(!cr.length)return;byId['643']={...r,_cf:1,geometry:{type:'MultiPolygon',coordinates:RP.filter(p=>!isC(p))}};const UP=u.geometry.type==='Polygon'?[u.geometry.coordinates]:u.geometry.coordinates;byId['804']={...u,geometry:{type:'MultiPolygon',coordinates:UP.concat(cr)}};})();
// rough illustrative launch areas in Ukraine-held territory
const LA=[[35.6,48.6],[36.2,49.3],[34.8,48.1]];
function ua(t,t0,o={}){liftId('804',t,t0,'#ffd500',{h:8,fa:o.fa??.6,lw:3});}
function ru(t,t0,o={}){liftId('643',t,t0,RUC,{h:10,fa:o.fa??.55,lw:3});}
function strike(t,t0,to,o={}){(o.from||LA).forEach((f,i)=>{neon([f,[(f[0]+to[0])/2,(f[1]+to[1])/2+.35],to],t,t0+i*.25,1.3,'#ffd23c',{w:5});});if(t>t0+1.6){const [x,y]=pr(to);boom(x,y,t,t0+1.6);}}
const X=(t,l,s)=>{dim(0);};
// ---- HOOK ----
S('Then the sirens started.',[38.9,47.25,8.2,8.6],(t,l,s)=>{ru(t,s.t0,{fa:.4});pin9(P9.tag,'TAGANROG',t,s.t0+.2,RUC,{dy:70});ring9(P9.tag,120,t,s.t0+.5,'#ff3b2f',{dash:[16,10]});},{sx:[[0,'whoosh_long',-20]]});
S('Within minutes, three or four missiles',[37.4,47.9,6.6,7.0],(t,l,s)=>{ua(t,s.t0);ru(t,s.t0+.1);pin9(P9.tag,'TAGANROG',t,s.t0+.2,RUC,{dy:70});strike(t,s.t0+.6,P9.tag);if(t>s.t0+2.6)tagLbl('3–4 MISSILES · ONE FACTORY',W/2,H-150,'#ffd23c',A(t,s.t0+2.6,.3));});
S('Forty-five minutes later, the city',[30,52,4,4],X);
S('And just one day later, Vladimir Putin',[28,53.5,4.2,4.5],(t,l,s)=>{ru(t,s.t0);liftKal(t,s.t0+.3,{h:22});['616','440','826','250','276'].forEach((id,i)=>liftId(id,t,s.t0+.6+i*.15,NB,{h:8,fa:.6}));neon([P9.mos,[30,56],[24.5,55.3],[21.3,54.85]],t,s.t0+1.4,1.4,'#ff3b2f',{w:6});});
S('And about moving more of',[30,52,4,4],X);
// ---- PART 1: THE FACTORY ----
S('The factory belongs to a company called Atlant Aero.',[38.3,47.4,7.0,7.4],(t,l,s)=>{ru(t,s.t0,{fa:.4});ua(t,s.t0+.1,{fa:.45});pin9(P9.tag,'TAGANROG',t,s.t0+.3,RUC,{dy:70});pin9(P9.ros,'ROSTOV-ON-DON',t,s.t0+.6,'#ffffff',{dy:-60});if(t>s.t0+1.2)tagLbl('ATLANT AERO · SEA OF AZOV',W/2,H-150,'#ff3b2f',A(t,s.t0+1.2,.3));},{sx:[[0,'whoosh_long',-20]]});
S('about one hundred and seventy kilometres from the front line.',[37.6,47.7,6.8,7.1],(t,l,s)=>{ua(t,s.t0-2);ru(t,s.t0-2);pin9(P9.tag,'TAGANROG',t,s.t0-2,RUC,{dy:70});neon([P9.don,P9.tag],t,s.t0+.3,1.2,'#ffffff',{w:5,dash:[14,10]});if(t>s.t0+1.4)tagLbl('~170 KM FROM THE FRONT',W/2,H-150,'#ffd23c',A(t,s.t0+1.4,.3));});
S('Taganrog is not a small town.',[38.9,47.22,8.6,9.0],(t,l,s)=>{ru(t,s.t0,{fa:.35});pin9(P9.tag,'ATLANT AERO',t,s.t0+.3,'#ff3b2f',{dy:70,dx:-80});pin9([38.95,47.26],'BERIEV PLANT',t,s.t0+.8,'#ffffff',{dy:-60,dx:80});if(t>s.t0+1.5)tagLbl('~250,000 PEOPLE',W/2,H-150,'#ffffff',A(t,s.t0+1.5,.3));});
S('It is also home to',[30,52,4,4],X);
S('Its reach has spread far beyond Ukraine.',[15,33,2.6,2.9],(t,l,s)=>{ru(t,s.t0,{fa:.5});liftId('466',t,s.t0+.6,'#ffd23c',{h:8,fa:.7});neon([P9.tag,[25,38],[8,25],P9.mali],t,s.t0+.8,2.0,'#ff3b2f',{w:5});icon3('flagw_geran3',P9.mali,90,t,s.t0+2.6,{lab:'MALI',col:'#ffd23c'});});
S('Ukraine\'s General Staff says this one plant',[37.2,48.0,6.4,6.8],(t,l,s)=>{ua(t,s.t0);ru(t,s.t0+.1);pin9(P9.tag,'ATLANT AERO',t,s.t0+.2,RUC,{dy:70});[[37.9,47.9],[37.5,48.2],[36.8,47.9],[37.2,47.6]].forEach((p,i)=>mover('flagw_geran3',[P9.tag,p],t,s.t0+.8+i*.35,2.0,'#ff3b2f',{L:60}));});
S('And here is a detail',[30,52,4,4],X);
// ---- PART 1b: THREE STRIKES BEFORE ----
S('This was not the first time.',[38.2,47.6,6.9,7.2],(t,l,s)=>{ua(t,s.t0);ru(t,s.t0);pin9(P9.tag,'ATLANT AERO',t,s.t0+.2,RUC,{dy:70});[['JAN',.6],['APR',1.6],['SEP',2.6],['DEC',3.6]].forEach(([m,d],i)=>{strike(t,s.t0+d,P9.tag,{from:[LA[i%3]]});if(t>s.t0+d+1.6)tagLbl(m,W/2-300+i*200,H-150,i==3?'#ff3b2f':'#ffd23c',A(t,s.t0+d+1.6,.3));});},{sx:[[0,'whoosh_long',-20]]});
S('In April, the Ukrainian Navy',[30,52,4,4],X);
S('Think about what that tells you.',[37.8,47.9,6.6,6.9],(t,l,s)=>{ua(t,s.t0-2);ru(t,s.t0-2);pin9(P9.tag,'ATLANT AERO',t,s.t0-2,RUC,{dy:70});ring9(P9.tag,150,t,s.t0+.4,'#ffd23c',{dash:[18,12]});strike(t,s.t0+2.5,P9.tag);if(t>s.t0+4.4)tagLbl('ALERT LIFTED AFTER 45 MIN',W/2,H-150,'#ffd23c',A(t,s.t0+4.4,.3));});
S('It sits within range of',[30,52,4,4],X);
// ---- PART 2: THE COST ----
S('The war did not pause for any of this.',[34.8,49.4,5.6,5.9],(t,l,s)=>{ua(t,s.t0);ru(t,s.t0+.1);pin9(P9.tag,'TAGANROG',t,s.t0+.3,RUC,{dy:70});pin9(P9.cher,'CHERNIHIV',t,s.t0+1.2,'#ffd500',{dy:-60});mover('flagw_geran3',[[34.5,53.6],[32.6,52.6],P9.cher],t,s.t0+1.6,2.2,'#ff3b2f',{L:70});if(t>s.t0+3.8){const [x,y]=pr(P9.cher);boom(x,y,t,s.t0+3.8);}if(t>s.t0+4.2)tagLbl('SAME DAY · CHERNIHIV MALL HIT',W/2,H-150,'#ff3b2f',A(t,s.t0+4.2,.3));},{sx:[[0,'whoosh_long',-20]]});
S('On both sides of the',[30,52,4,4],X);
S('At the OSCE in Vienna',[26,51.5,4.3,4.6],(t,l,s)=>{ru(t,s.t0,{fa:.4});liftId('040',t,s.t0+.2,'#ffffff',{h:8,fa:.7});pin9(P9.vie,'VIENNA · OSCE',t,s.t0+.4,'#ffd23c',{dy:-60});neon([P9.mos,[28,52],P9.vie],t,s.t0+.6,1.4,'#ff3b2f',{w:5});});
S('This is no news for',[30,52,4,4],X);
// ---- PART 3: PUTIN'S ANSWER ----
S('He brought up a transcript',[8,53,4.3,4.6],(t,l,s)=>{liftId('826',t,s.t0,'#ffffff',{h:10});liftId('250',t,s.t0+.2,'#ffffff',{h:10});liftKal(t,s.t0+.4,{h:20});neon([P9.lon,[8,55.5],[19.8,54.8]],t,s.t0+.8,1.6,'#ff3b2f',{w:5,dash:[14,10]});neon([P9.par,[12,52.5],[19.8,54.6]],t,s.t0+1.1,1.6,'#ff3b2f',{w:5,dash:[14,10]});if(t>s.t0+2.4)tagLbl('THE "CALL" · BOTH LEADERS DENY IT',W/2,H-150,'#ffd23c',A(t,s.t0+2.4,.3));},{sx:[[0,'whoosh_long',-20]]});
S('Both leaders have denied that',[30,52,4,4],X);
S('He announced that Russia will strengthen the military defense of Kaliningrad',[21.0,54.8,7.6,8.0],(t,l,s)=>{liftId('616',t,s.t0,NB,{h:8,fa:.7});liftId('440',t,s.t0+.1,NB,{h:8,fa:.7});liftKal(t,s.t0+.3,{h:22});bigLbl('KALININGRAD',P9.kal,t,s.t0+.6,{dy:75,size:50});[['flagw_launcher_truck',[20.3,54.9],150],['flagw_radar_dish',[21.4,54.75],110],['flagw_warship',[19.8,54.7],90]].forEach(([k,p,w],i)=>icon3(k,p,w,t,s.t0+1.4+i*.4));});
S('Kaliningrad already hosts Russia\'s Baltic',[30,52,4,4],X);
S('Then came the nuclear reminder.',[29,54,4.0,4.3],(t,l,s)=>{ru(t,s.t0,{fa:.7});liftKal(t,s.t0+.1,{h:22});[P9.lon,P9.par,P9.ber,P9.war,P9.vil].forEach((c,i)=>ring9(c,60,t,s.t0+1.0+i*.25,'#ff3b2f',{dash:[10,8]}));if(t>s.t0+2.4)tagLbl('"40× HIROSHIMA"',W/2,H-150,'#ff3b2f',A(t,s.t0+2.4,.3));});
S('And he claimed that the',[30,52,4,4],X);
S('Because Putin knows where Ukraine\'s long-range strength comes from.',[22,50.5,4.1,4.4],(t,l,s)=>{ua(t,s.t0);['826','250','276','616','208','752'].forEach((id,i)=>liftId(id,t,s.t0+.3+i*.15,NB,{h:8,fa:.65}));[P9.ber,P9.par,P9.lon,P9.war].forEach((c,i)=>neon([c,P9.kyiv],t,s.t0+1.4+i*.25,1.2,'#39ff6a',{w:5}));});
S('Making Europe feel the risk',[30,52,4,4],X);
// ---- CLOSE ----
S('Ukraine has shown it can reach deep into Russia',[37.0,49.0,5.8,6.2],(t,l,s)=>{ua(t,s.t0);ru(t,s.t0+.1);strike(t,s.t0+.5,P9.tag);mover('flagw_geran3',[[34.5,53.6],[32.6,52.6],P9.cher],t,s.t0+2.6,2.2,'#ff3b2f',{L:70});},{sx:[[0,'whoosh_long',-20]]});
S('Russia has shown it will',[30,52,4,4],X);
S('So here is the question.',[18,53,4.6,4.9],(t,l,s)=>{['616','440','276','250','826'].forEach((id,i)=>liftId(id,t,s.t0+i*.12,NB,{h:8,fa:.6}));liftKal(t,s.t0+.6,{h:22});ring9(P9.kal,140,t,s.t0+1.2,'#ff3b2f',{w:8});ua(t,s.t0+1.6,{fa:.45});});
S('Tell us what you think',[30,52,4,4],X);
