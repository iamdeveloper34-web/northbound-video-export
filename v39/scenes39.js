// ======================= NB21 (style test) =======================
const NATOB='#3d8bff';
function base9(t,t0){liftId('616',t,t0,NATOB,{h:8,fa:.38,lw:3});liftId('440',t,t0+.1,NATOB,{h:8,fa:.38,lw:3});lift(KAL(),t,t0+.4,'#ff2a1f',{h:22,fa:.72});}
S('Six NATO spy planes circled Kaliningrad in a single day.',[19.4,55.3,7.0,7.55],(t,l,s)=>{
  base9(t,s.t0+.1);
  badge('flag_ru',[21.1,54.95],40,t,s.t0+.9);badge('flag_pl',[19.6,53.95],34,t,s.t0+1.2);badge('flag_lt',[23.4,55.35],34,t,s.t0+1.35);
  bigLbl('KALININGRAD',P9.kal,t,s.t0+1.0,{dy:70,size:50});
  const O=[['flagw_rc135',[18.75,55.25],.55,.17,.3,'#39ff6a'],['flagw_rc135',[17.9,55.75],.6,.16,-.2,'#ffe14a'],['flagw_awacs',[18.9,56.35],.7,.16,.1,'#4ad8ff'],['flagw_rc135',[19.95,55.55],.45,.12,.2,'#ff9d2f'],['flagw_il20',[17.2,56.55],.55,.15,-.3,'#d77bff'],['flagw_rc135',[16.9,55.0],.45,.15,.4,'#ffffff']];
  O.forEach(([k,c,rx,ry,rot,col],i)=>orbiter(k,c,rx,ry,rot,t,s.t0+1.6+i*.3,col,{L:112,ph:i*.17,sp:.07,w:4.5}));
  if(t>s.t0+3.4){const a=A(t,s.t0+3.4,.3);tagLbl('6 AIRCRAFT · 4 FLAGS · 1 DAY',W/2,H-150,'#39ff6a',a);}
},{sx:[[0,'whoosh_long',-20]]});
S('Now Putin says he will arm it.',[21.0,54.9,7.6,7.9],(t,l,s)=>{
  base9(t,s.t0-1);badge('flag_ru',[21.1,54.95],48,t,s.t0+.1);
  neon([[28,55.6],[24.5,55.2],[21.3,54.85]],t,s.t0+.3,1.4,'#ff3b2f',{w:6});
  if(t>s.t0+1.2){const a=A(t,s.t0+1.2,.3);tagLbl('PUTIN: "WE WILL STRENGTHEN" KALININGRAD',W/2,H-150,'#ff3b2f',a);}
});
S('On Wednesday, flight trackers watched American, British,',[18,56,4.8,5.0],(t,l,s)=>{dim(.0);});
