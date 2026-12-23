import * as THREE from 'three';
export const W=1920,H=1080;
export const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),lin=(t,a,d)=>cl((t-a)/d),mix=(a,b,p)=>a+(b-a)*p;
export const qo=x=>1-Math.pow(1-x,4),co=x=>1-Math.pow(1-x,3),ss=x=>x*x*(3-2*x),io=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
export const back=x=>{const c=1.25;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2);};
export const P=(t,a,d,f=qo)=>f(lin(t,a,d));
const K=1000,OX=.55,OZ=.29,EX={x0:.3125,y0:.15625,x1:.71875,y1:.421875};
export const wp=(lo,la,y=0)=>{const s=Math.sin(la*Math.PI/180);return new THREE.Vector3(((lo+180)/360-OX)*K,y,((.5-Math.log((1+s)/(1-s))/(4*Math.PI))-OZ)*K);};
export const mw=(x,y,h=0)=>new THREE.Vector3((x-OX)*K,h,(y-OZ)*K);
const HS=1.55/2400; // height exaggeration
export const R=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true,powerPreference:'high-performance'});R.setPixelRatio(1);R.setSize(W,H);R.autoClear=true;R.outputColorSpace=THREE.LinearSRGBColorSpace;
export const S=new THREE.Scene(),C=new THREE.PerspectiveCamera(32,W/H,.5,2500);
const get=async u=>(await fetch(u)).arrayBuffer();
const tex=async u=>{const b=await createImageBitmap(await (await fetch(u)).blob(),{imageOrientation:'none'});const t=new THREE.Texture(b);t.flipY=false;t.anisotropy=16;t.minFilter=THREE.LinearMipmapLinearFilter;t.generateMipmaps=true;t.wrapS=t.wrapT=THREE.ClampToEdgeWrapping;t.needsUpdate=true;return t;};
const bin=async u=>{const t=new THREE.DataTexture(new Uint8Array(await get(u)),4992,3264,THREE.RGBAFormat);t.minFilter=THREE.LinearMipmapLinearFilter;t.magFilter=THREE.LinearFilter;t.generateMipmaps=true;t.anisotropy=8;t.needsUpdate=true;return t;};
export const KEYS=['FI','SE','NO','DK','RU','DE','FR','GB'];
export const bb=await (await fetch('a/bb.json')).json();
const hraw=new Float32Array(await get('a/h.bin')),HW=1664,HH=1088;
export const hAt=(wx,wz)=>{const u=(wx/K+OX-EX.x0)/(EX.x1-EX.x0)*HW-.5,v=(wz/K+OZ-EX.y0)/(EX.y1-EX.y0)*HH-.5;const i=cl(Math.floor(u),0,HW-2),j=cl(Math.floor(v),0,HH-2),a=cl(u-i),b=cl(v-j),q=j*HW+i;return (mix(mix(hraw[q],hraw[q+1],a),mix(hraw[q+HW],hraw[q+HW+1],a),b))*HS;};
const rect=async n=>{const j=await (await fetch(`a/${n}.json`)).json();return new THREE.Vector4(j.x0,j.y0,j.x1-j.x0,j.y1-j.y0);};
const arr=(n,f)=>Array.from({length:n},f);
export const U={tW:{value:await tex('a/w6_n.jpg')},tN:{value:await tex('a/n7_n.jpg')},tS:{value:await tex('a/s8_n.jpg')},rW:{value:await rect('w6')},rN:{value:await rect('n7')},rS:{value:await rect('s8')},
 d0:{value:await bin('a/sd0.bin')},d1:{value:await bin('a/sd1.bin')},d2:{value:await bin('a/sd2.bin')},
 fc:{value:arr(8,()=>new THREE.Vector4())},fo:{value:arr(8,()=>new THREE.Vector4())},// colour+alpha ; reveal origin xz, radius, feather
 lift:{value:new Float32Array(8)},un:{value:0},unc:{value:new THREE.Vector3()},line:{value:new Float32Array(8).fill(1)},
 bor:{value:0},borc:{value:new THREE.Vector3(1,.25,.2)},rip:{value:arr(3,()=>new THREE.Vector4(0,0,0,0))},ripc:{value:new THREE.Vector3(1,.45,.35)},
 mrg:{value:0},shoff:{value:new THREE.Vector2()},day:{value:.62},fogc:{value:new THREE.Vector3(.33,.43,.55)},fogd:{value:new THREE.Vector2(150,520)},time:{value:0},sweep:{value:new THREE.Vector4(0,0,0,0)},tC:{value:null},cl:{value:.3}};
{const b=await createImageBitmap(await (await fetch('a/cloud.png')).blob(),{premultiplyAlpha:'none'});const t=new THREE.Texture(b);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.generateMipmaps=true;t.minFilter=THREE.LinearMipmapLinearFilter;t.needsUpdate=true;U.tC.value=t;}
const VS=`varying vec2 vM;varying vec3 vP;uniform float up;attribute float hh;void main(){vec3 p=position;vM=vec2(p.x/${K}.+${OX},p.z/${K}.+${OZ});p.y=hh+up;vec4 w=modelMatrix*vec4(p,1.);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`;
const CM=`precision highp float;varying vec2 vM;varying vec3 vP;uniform sampler2D tW,tN,tS,d0,d1,d2,tC;uniform vec4 rW,rN,rS;uniform vec4 fc[8];uniform vec4 fo[8];uniform float lift[8];uniform float line[8];uniform float un,bor,day,time,cl;uniform vec3 unc,borc,ripc,fogc;uniform vec4 rip[3];uniform vec2 fogd;uniform vec4 sweep;uniform vec2 shoff;
const float RR=24.;float sq(float x){return x*x;}const vec4 EE=vec4(${EX.x0},${EX.y0},${EX.x1-EX.x0},${EX.y1-EX.y0});
float bx(vec2 u,float f){vec2 a=smoothstep(vec2(0.),vec2(f),u)*smoothstep(vec2(0.),vec2(f),1.-u);return a.x*a.y;}
vec3 sat(){vec3 c=texture2D(tW,(vM-rW.xy)/rW.zw).rgb;vec2 u=(vM-rN.xy)/rN.zw;vec3 n=texture2D(tN,u).rgb;float k=bx(u,.06);c=mix(c,n,k);u=(vM-rS.xy)/rS.zw;vec3 s=texture2D(tS,u).rgb;return mix(c,s,bx(u,.05));}
vec3 fog(vec3 c){float d=distance(vP,cameraPosition);float f=smoothstep(fogd.x,fogd.y,d);vec2 u=(vM-EE.xy)/EE.zw;f=max(f,1.-bx(u,.07));return mix(c,fogc,f*.97);}
vec3 rings(){vec3 o=vec3(0.);for(int i=0;i<3;i++){float r=distance(vP.xz,rip[i].xy);float w=max(.25,rip[i].z*.045);float e=exp(-sq((r-rip[i].z)/w))+.20*exp(-max(0.,rip[i].z-r)/(rip[i].z*.35+.01))*step(r,rip[i].z);o+=ripc*e*rip[i].w;}return o;}
float gsw(){return sweep.w*exp(-sq((dot(vP.xz,normalize(sweep.xy+vec2(1e-4,0.)))-sweep.z)/5.));}
`;
const FS=CM+`uniform int only;
vec3 one(vec3 c,float L,float q,vec4 f,vec4 o,float li,float w){float d=(q*2.-1.)*RR;

  float r=o.z;float dist=distance(vP.xz,o.xy);float rv=1.-smoothstep(r-o.w,r,dist);
  float ins=smoothstep(-.6,.6,d/w);float A=f.a*rv;
  // soft shadow and glow outside
  c*=1.-.45*A*(1.-ins)*exp(d/5.);
  vec3 t=f.rgb*(.42+1.15*smoothstep(.02,.62,L));t+=f.rgb*.55*exp(-max(d,0.)/3.2);
  c=mix(c,t,ins*A*.90);
  c+=f.rgb*1.6*ins*f.a*exp(-sq((dist-r+o.w*.5)/(o.w*.55)))*step(.5,o.w)*(1.-smoothstep(60.,90.,r));
  c+=f.rgb*.55*A*(1.-ins)*exp(d/2.2);
  float ln=1.-smoothstep(.7,1.7,abs(d)/w);c=mix(c,vec3(.97,.985,1.),ln*A*.92*li);return c;}
void main(){vec2 u=(vM-EE.xy)/EE.zw;vec4 a=texture2D(d0,u),b=texture2D(d1,u),e=texture2D(d2,u);
 vec3 s=sat();float L=dot(s,vec3(.3,.59,.11));vec3 c=s*day;
 float sd[8];sd[0]=a.r;sd[1]=a.g;sd[2]=a.b;sd[3]=a.a;sd[4]=b.r;sd[5]=b.g;sd[6]=b.b;sd[7]=b.a;
 float fw0=fwidth(sd[0])*2.*RR+1e-4;float fw1=fwidth(sd[1])*2.*RR+1e-4;float fw2=fwidth(sd[2])*2.*RR+1e-4;float fw3=fwidth(sd[3])*2.*RR+1e-4;float fw4=fwidth(sd[4])*2.*RR+1e-4;float fw5=fwidth(sd[5])*2.*RR+1e-4;float fw6=fwidth(sd[6])*2.*RR+1e-4;float fw7=fwidth(sd[7])*2.*RR+1e-4;
 // quiet borders of everyone else
 float m=e.b*RR;float fm=fwidth(m)+1e-4;c=mix(c,vec3(.92,.95,.98),.30*(1.-smoothstep(.35,1.35,m/fm)));
 {vec2 su=u-shoff;vec4 p=texture2D(d0,su),q=texture2D(d1,su);float sh=0.;if(lift[0]>.01)sh=max(sh,smoothstep(-2.2,2.2,(p.r*2.-1.)*RR)*min(1.,lift[0]*2.));if(lift[1]>.01)sh=max(sh,smoothstep(-2.2,2.2,(p.g*2.-1.)*RR)*min(1.,lift[1]*2.));if(lift[2]>.01)sh=max(sh,smoothstep(-2.2,2.2,(p.b*2.-1.)*RR)*min(1.,lift[2]*2.));if(lift[3]>.01)sh=max(sh,smoothstep(-2.2,2.2,(p.a*2.-1.)*RR)*min(1.,lift[3]*2.));if(lift[4]>.01)sh=max(sh,smoothstep(-2.2,2.2,(q.r*2.-1.)*RR)*min(1.,lift[4]*2.));if(lift[5]>.01)sh=max(sh,smoothstep(-2.2,2.2,(q.g*2.-1.)*RR)*min(1.,lift[5]*2.));if(lift[6]>.01)sh=max(sh,smoothstep(-2.2,2.2,(q.b*2.-1.)*RR)*min(1.,lift[6]*2.));if(lift[7]>.01)sh=max(sh,smoothstep(-2.2,2.2,(q.a*2.-1.)*RR)*min(1.,lift[7]*2.));c*=1.-.55*sh;if(lift[0]>.01)c*=1.-.34*min(1.,lift[0]*2.)*exp(min(0.,(sd[0]*2.-1.)*RR)/4.);if(lift[1]>.01)c*=1.-.34*min(1.,lift[1]*2.)*exp(min(0.,(sd[1]*2.-1.)*RR)/4.);if(lift[2]>.01)c*=1.-.34*min(1.,lift[2]*2.)*exp(min(0.,(sd[2]*2.-1.)*RR)/4.);if(lift[3]>.01)c*=1.-.34*min(1.,lift[3]*2.)*exp(min(0.,(sd[3]*2.-1.)*RR)/4.);if(lift[4]>.01)c*=1.-.34*min(1.,lift[4]*2.)*exp(min(0.,(sd[4]*2.-1.)*RR)/4.);if(lift[5]>.01)c*=1.-.34*min(1.,lift[5]*2.)*exp(min(0.,(sd[5]*2.-1.)*RR)/4.);if(lift[6]>.01)c*=1.-.34*min(1.,lift[6]*2.)*exp(min(0.,(sd[6]*2.-1.)*RR)/4.);if(lift[7]>.01)c*=1.-.34*min(1.,lift[7]*2.)*exp(min(0.,(sd[7]*2.-1.)*RR)/4.);}
 if(fc[0].a>.001)c=one(c,L,sd[0],fc[0],fo[0],line[0],fw0);
 if(fc[1].a>.001)c=one(c,L,sd[1],fc[1],fo[1],line[1],fw1);
 if(fc[2].a>.001)c=one(c,L,sd[2],fc[2],fo[2],line[2],fw2);
 if(fc[3].a>.001)c=one(c,L,sd[3],fc[3],fo[3],line[3],fw3);
 if(fc[4].a>.001)c=one(c,L,sd[4],fc[4],fo[4],line[4],fw4);
 if(fc[5].a>.001)c=one(c,L,sd[5],fc[5],fo[5],line[5],fw5);
 if(fc[6].a>.001)c=one(c,L,sd[6],fc[6],fo[6],line[6],fw6);
 if(fc[7].a>.001)c=one(c,L,sd[7],fc[7],fo[7],line[7],fw7);
 if(un>0.){float d=(e.r*2.-1.)*RR;float ins=step(0.,d);c+=unc*un*(1.-ins)*(.9*exp(d/2.2)+.45*exp(d/8.));}
 if(bor>0.){float d=e.g*RR;float w=fwidth(d)+1e-4;c+=borc*bor*(1.1*exp(-d/2.0)+.45*exp(-d/6.));c=mix(c,vec3(1.,.96,.93),bor*(1.-smoothstep(1.5,2.8,d/w)));}
 // drifting cloud shadows
 float q=texture2D(tC,vP.xz*.0105+vec2(time*.0016,0.)+vec2(.012,.018)).a;c*=1.-.30*q*cl;
 c+=rings();
 gl_FragColor=vec4(fog(c),1.);}`;
const grid=(b,nx,nz,x0,z0,x1,z1)=>{const g=new THREE.BufferGeometry(),p=new Float32Array(nx*nz*3),h=new Float32Array(nx*nz),ix=new Uint32Array((nx-1)*(nz-1)*6);let k=0;for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){const x=mix(x0,x1,i/(nx-1)),z=mix(z0,z1,j/(nz-1)),q=j*nx+i;p[q*3]=x;p[q*3+2]=z;h[q]=hAt(x,z);}for(let j=0;j<nz-1;j++)for(let i=0;i<nx-1;i++){const q=j*nx+i;ix[k++]=q;ix[k++]=q+nx;ix[k++]=q+1;ix[k++]=q+1;ix[k++]=q+nx;ix[k++]=q+nx+1;}g.setAttribute('position',new THREE.BufferAttribute(p,3));g.setAttribute('hh',new THREE.BufferAttribute(h,1));g.setIndex(new THREE.BufferAttribute(ix,1));return g;};
{const a=mw(EX.x0,EX.y0),b=mw(EX.x1,EX.y1);const g=grid(0,900,590,a.x,a.z,b.x,b.z);const m=new THREE.Mesh(g,new THREE.ShaderMaterial({uniforms:{...U,up:{value:0},only:{value:0}},vertexShader:VS,fragmentShader:FS}));m.frustumCulled=false;m.renderOrder=0;S.add(m);
 const big=new THREE.Mesh(new THREE.PlaneGeometry(6000,6000).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial());big.material.color.setRGB(.33,.43,.55);big.position.y=-1.2;S.add(big);U.big=big;}
// ---- countries that stand up out of the map ----
const TOP=CM+`uniform sampler2D sd;uniform int ch;uniform vec3 col;uniform float al,shade,isTop,mrg,fa;uniform sampler2D tF;uniform vec4 fb;
void main(){vec2 u=(vM-EE.xy)/EE.zw;vec4 q=texture2D(sd,u);float d=((ch==0?q.r:ch==1?q.g:ch==2?q.b:q.a)*2.-1.)*RR;float w=fwidth(d)+1e-4;float ins=smoothstep(-.7,.7,d/w);if(ins<.02)discard;
 vec3 c;if(isTop>.5){vec3 s=sat();float L=dot(s,vec3(.3,.59,.11));vec3 f=texture2D(tF,(vM-fb.xy)/fb.zw).rgb;f=mix(f,vec3(dot(f,vec3(.33))),.06);vec3 g=f*(.60+.62*smoothstep(.03,.50,L))*.96;g=mix(g,g*(.55+1.5*s),.35);c=mix(s*1.02,g,fa);c*=1.-.22*exp(-max(d,0.)/3.);float ed=1.-smoothstep(max(1.6*w,.42),max(2.6*w,.42+w),d);c=mix(c,vec3(.97),ed);c+=rings()*.7;c+=vec3(.8,.92,1.)*gsw()*.75;}else c=col*shade;
 gl_FragColor=vec4(fog(c),ins*al);}`;
export const SL={};const GEO=await (await fetch('a/geo.json')).json();
const WV=`varying vec2 vM;varying vec3 vP;varying float vT;varying vec3 vN;uniform float up;attribute float hh;attribute float tp;void main(){vec3 p=position;vM=vec2(p.x/${K}.+${OX},p.z/${K}.+${OZ});p.y=hh*tp+up*tp-.05;vT=tp;vN=normal;vP=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`;
const WF=CM+`varying float vT;varying vec3 vN;uniform vec3 col;uniform float al;void main(){float l=.5+.5*dot(normalize(vN),normalize(vec3(-.55,0.,.80)));vec3 c=col*(.10+.52*l)*(.45+.65*vT)+col*.30*smoothstep(.80,1.,vT);gl_FragColor=vec4(fog(c),al);}`;
for(let i=0;i<KEYS.length;i++){const k=KEYS[i];const b=bb[k],p=.0009,a=mw(b[0]-p,b[1]-p),e=mw(b[2]+p,b[3]+p);const nx=Math.round((e.x-a.x)/(k==='RU'?.6:.42))+2,nz=Math.round((e.z-a.z)/(k==='RU'?.6:.42))+2;const g=grid(0,nx,nz,a.x,a.z,e.x,e.z);const o={g:new THREE.Group()};const col={value:new THREE.Vector3(.86,.87,.88)},al={value:0},up={value:0},tF={value:await tex(`a/flag_${k.toLowerCase()}.png`)},fa={value:.80},fb={value:new THREE.Vector4(b[0],b[1],b[2]-b[0],b[3]-b[1])};o.fa=fa;if(k==='RU'){const yy=la=>{const s=Math.sin(la*Math.PI/180);return .5-Math.log((1+s)/(1-s))/(4*Math.PI);};fb.value.set(b[0],yy(66.9),b[2]-b[0],yy(57.6)-yy(66.9));}
 const mt=new THREE.ShaderMaterial({uniforms:{...U,sd:i<4?U.d0:U.d1,ch:{value:i%4},col,al,up,shade:{value:.5},isTop:{value:1},mrg:U.mrg,tF,fa,fb},vertexShader:VS,fragmentShader:TOP,transparent:true});const m=new THREE.Mesh(g,mt);m.renderOrder=20;m.frustumCulled=false;o.g.add(m);
 const ps=[],ns=[],hs=[],ts=[];for(const poly of GEO[k])for(const ring of poly){let q=[ring[0]];for(const c of ring)if(Math.hypot(c[0]-q[q.length-1][0],c[1]-q[q.length-1][1])>.55)q.push(c);if(q.length<4)continue;q.push(q[0]);let A=0;for(let n=0;n<q.length-1;n++)A+=q[n][0]*q[n+1][1]-q[n+1][0]*q[n][1];const sg=A>0?1:-1;for(let n=0;n<q.length-1;n++){const u=mw(q[n][0]/1e4,q[n][1]/1e4),v=mw(q[n+1][0]/1e4,q[n+1][1]/1e4);const dx=v.x-u.x,dz=v.z-u.z,l=Math.hypot(dx,dz)||1,N=[dz/l*sg,0,-dx/l*sg];for(const [w,t] of [[u,0],[v,0],[v,1],[u,0],[v,1],[u,1]]){ps.push(w.x,0,w.z);ns.push(...N);hs.push(hAt(w.x,w.z));ts.push(t);}}}
 const wg=new THREE.BufferGeometry();wg.setAttribute('position',new THREE.Float32BufferAttribute(ps,3));wg.setAttribute('normal',new THREE.Float32BufferAttribute(ns,3));wg.setAttribute('hh',new THREE.Float32BufferAttribute(hs,1));wg.setAttribute('tp',new THREE.Float32BufferAttribute(ts,1));const wm=new THREE.Mesh(wg,new THREE.ShaderMaterial({uniforms:{...U,col,al,up},vertexShader:WV,fragmentShader:WF,transparent:true,side:THREE.DoubleSide}));wm.renderOrder=15;wm.frustumCulled=false;o.g.add(wm);
 o.col=col.value;o.al=al;o.g.visible=false;S.add(o.g);SL[k]=o;o.set=(h,c,alp=1)=>{o.g.visible=h>.02&&alp>.01;o.h=h;if(c)o.col.set(...c);al.value=alp;up.value=h;U.lift.value[i]=o.g.visible?alp:0;};}
// ---- clouds ----
{const g=new THREE.PlaneGeometry(420,280).rotateX(-Math.PI/2);const m=new THREE.Mesh(g,new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{...U},vertexShader:`varying vec3 vP;void main(){vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:`varying vec3 vP;uniform sampler2D tC;uniform float cl,time;uniform vec3 fogc;uniform vec2 fogd;void main(){float q=texture2D(tC,vP.xz*.0105+vec2(time*.0016,0.)).a;float d=distance(vP,cameraPosition);float f=smoothstep(fogd.x,fogd.y,d);float e=smoothstep(200.,130.,abs(vP.x))*smoothstep(135.,90.,abs(vP.z));gl_FragColor=vec4(mix(vec3(.80,.87,.95),fogc,f),q*cl*smoothstep(8.,34.,d)*e);}`}));m.position.y=3.4;m.renderOrder=40;S.add(m);U.clouds=m;}
// ---- light for the aircraft ----
S.add(new THREE.HemisphereLight(0xcfe4ff,0x1a2a40,1.5));{const d=new THREE.DirectionalLight(0xfff2dc,3.1);d.position.set(-60,90,-35);S.add(d);const r=new THREE.DirectionalLight(0x6fb4ff,1.2);r.position.set(50,20,-70);S.add(r);}
// ---- names lying on the ground ----
export function ground(text,{w=20,size=200,weight=800,tr=10,col='#fff',sh=1}={}){const c=document.createElement('canvas'),g=c.getContext('2d');const f=`${weight} ${size}px OS`;g.font=f;let x=0;const w0=g.measureText('0').width,cw=ch=>/[0-9\u2007]/.test(ch)?w0:g.measureText(ch).width;const xs=[...text].map(ch=>{const o=x;x+=cw(ch)+tr;return o;});x-=tr;const pad=size*.35;c.width=Math.ceil(x+pad*2);c.height=Math.ceil(size*1.55);const t=new THREE.CanvasTexture(c);t.anisotropy=16;t.minFilter=THREE.LinearMipmapLinearFilter;t.generateMipmaps=true;
 const pw=w*c.width/x,ph=pw*c.height/c.width;const m=new THREE.Mesh(new THREE.PlaneGeometry(pw,ph).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({map:t,transparent:true,depthTest:false,depthWrite:false}));m.renderOrder=60;m.visible=false;S.add(m);
 let last=-1;return {m,at(lo,la,h=0,rot=0){const p=wp(lo,la);m.position.set(p.x,hAt(p.x,p.z)*.6+h+.15,p.z);m.rotation.y=rot*Math.PI/180;return this;},show(p,a=1,txt){m.visible=p>0&&a>0;m.material.opacity=a;const key=p.toFixed(3)+(txt||'');if(!m.visible||key===last)return this;last=key;g.clearRect(0,0,c.width,c.height);g.font=f;g.textBaseline='alphabetic';const s=txt||text,n=s.length;[...s].forEach((ch,i)=>{const q=cl(p*(n+3)/3.2-i/3.2);if(q<=0)return;const e=co(q);g.save();g.globalAlpha=Math.min(1,e*1.3);const X=pad+xs[i]+(cw(ch)-g.measureText(ch).width)/2,Y=size*1.12+(1-e)*size*.32;g.lineJoin='round';g.lineWidth=size*.17;g.strokeStyle='rgba(0,0,0,.72)';g.strokeText(ch,X,Y);g.restore();g.save();g.globalAlpha=Math.min(1,e*1.3);g.fillStyle=col;g.fillText(ch,X,Y);g.restore();});t.needsUpdate=true;return this;}};}
// ---- aircraft ----
function plate(q,th){// quad [LEroot,LEtip,TEtip,TEroot] as [x,y,z]; ridge gives two facets a side
 const v=q.map(p=>new THREE.Vector3(...p));const a=v[1].clone().sub(v[0]),b=v[3].clone().sub(v[0]);const n=a.cross(b).normalize();const r0=v[0].clone().lerp(v[3],.38),r1=v[1].clone().lerp(v[2],.38);const o=[];for(const s of [1,-1]){const A=r0.clone().addScaledVector(n,th*s),B=r1.clone().addScaledVector(n,th*.3*s);const T=(x,y,z)=>s>0?o.push(x,y,z):o.push(x,z,y);T(v[0],v[1],B);T(v[0],B,A);T(A,B,v[2]);T(A,v[2],v[3]);T(v[1],v[2],B);}return o;}
function loft(st,n=26,ez=1){const o=[],ring=s=>Array.from({length:n},(_,i)=>{const a=i/n*2*Math.PI,c=Math.cos(a),d=Math.sin(a),p=.72;return new THREE.Vector3(s[0],(s[3]||0)+Math.sign(d)*Math.pow(Math.abs(d),p)*s[2],(s[4]||0)+Math.sign(c)*Math.pow(Math.abs(c),p)*s[1]);});for(let k=0;k<st.length-1;k++){const A=ring(st[k]),B=ring(st[k+1]);for(let i=0;i<n;i++){const j=(i+1)%n;o.push(A[i],B[i],B[j],A[i],B[j],A[j]);}}return o;}
const mir=t=>{const o=[];for(let i=0;i<t.length;i+=3){const f=p=>new THREE.Vector3(p.x,p.y,-p.z);o.push(f(t[i]),f(t[i+2]),f(t[i+1]));}return o;};
const geom=(parts)=>{const p=[],c=[];for(const [t,col] of parts)for(const v of t){p.push(v.x,v.y,v.z);c.push(...col);}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));g.computeVertexNormals();
 // round bodies get smooth shading, wings keep their crisp facets
 const na=g.attributes.normal.array;let o=0;for(const [t] of parts){if(t.length>200){const M=new Map();const key=i=>`${p[i*3].toFixed(4)},${p[i*3+1].toFixed(4)},${p[i*3+2].toFixed(4)}`;for(let i=o;i<o+t.length;i++){const k=key(i),v=M.get(k)||[0,0,0];v[0]+=na[i*3];v[1]+=na[i*3+1];v[2]+=na[i*3+2];M.set(k,v);}for(let i=o;i<o+t.length;i++){const v=M.get(key(i)),l=Math.hypot(...v)||1;na[i*3]=v[0]/l;na[i*3+1]=v[1]/l;na[i*3+2]=v[2]/l;}}o+=t.length;}return g;};
const canopy=(x,y,l,w,h,col)=>[loft([[x+l,.001,.001,y],[x+l*.7,w*.62,h*.55,y],[x+l*.25,w*.95,h*.95,y+.003],[x-l*.2,w,h,y+.003],[x-l*.7,w*.7,h*.6,y],[x-l,.001,.001,y]]),col];
export const JG={
 f35(){const g=[.50,.54,.58],d=[.40,.44,.48];const wing=plate([[.13,.005,.075],[-.095,-.004,.345],[-.165,-.004,.345],[-.215,.002,.075]],.012),tail=plate([[-.27,0,.075],[-.385,0,.225],[-.455,0,.225],[-.445,0,.075]],.007),fin=plate([[-.17,.035,.075],[-.315,.165,.135],[-.385,.165,.135],[-.36,.035,.078]],.007);return geom([[loft([[.5,.001,.001],[.455,.016,.014],[.36,.040,.032],[.25,.060,.046,.004],[.14,.088,.052,.004],[0,.098,.054],[-.18,.094,.052],[-.30,.070,.046],[-.40,.042,.040],[-.47,.034,.032]]),g],[loft([[-.47,.033,.031],[-.44,.02,.02]]),[.05,.05,.06]],[wing,g],[mir(wing),g],[tail,d],[mir(tail),d],[fin,d],[mir(fin),d],canopy(.275,.036,.085,.026,.026,[.16,.13,.07])]);},
 gripen(){const g=[.54,.58,.61],d=[.44,.48,.52];const wing=plate([[.075,.0,.045],[-.285,-.004,.295],[-.345,-.004,.295],[-.345,.0,.045]],.011),can=plate([[.205,.018,.05],[.095,.026,.155],[.055,.026,.155],[.085,.018,.05]],.006),fin=plate([[-.10,.04,0],[-.36,.215,0],[-.435,.215,0],[-.40,.035,0]],.007);return geom([[loft([[.5,.001,.001],[.45,.014,.013],[.35,.030,.028],[.24,.044,.042],[.12,.062,.046],[0,.064,.048],[-.18,.058,.048],[-.34,.044,.044],[-.44,.034,.034]]),g],[loft([[-.44,.033,.033],[-.41,.02,.02]]),[.05,.05,.06]],[wing,g],[mir(wing),g],[can,d],[mir(can),d],[fin,d],canopy(.255,.032,.095,.021,.028,[.10,.13,.17])]);},
 su(){const g=[.36,.42,.52],d=[.28,.33,.42];const wing=plate([[.15,.0,.06],[-.10,-.002,.335],[-.185,-.002,.335],[-.20,.0,.06]],.012),tail=plate([[-.28,0,.09],[-.40,0,.225],[-.47,0,.225],[-.44,0,.09]],.007),fin=plate([[-.17,.03,.09],[-.34,.20,.10],[-.42,.20,.10],[-.38,.03,.09]],.007);const nac=loft([[.10,.02,.02,-.012,.055],[.04,.036,.036,-.012,.056],[-.2,.036,.036,-.004,.056],[-.42,.028,.028,0,.052]]);return geom([[loft([[.5,.001,.001],[.44,.018,.018,-.004],[.32,.035,.036],[.2,.045,.046,.004],[.05,.075,.034,.004],[-.15,.08,.028,.004],[-.36,.02,.02,.002],[-.46,.006,.008]]),g],[nac,d],[mir(nac),d],[wing,g],[mir(wing),g],[tail,d],[mir(tail),d],[fin,d],[mir(fin),d],canopy(.27,.036,.10,.024,.028,[.08,.10,.14])]);},
 missile(){const g=[.9,.92,.94];const f=[0,1,2,3].flatMap(i=>{const a=i*Math.PI/2+Math.PI/4,c=Math.cos(a),s=Math.sin(a);return plate([[-.30,c*.03,s*.03],[-.42,c*.13,s*.13],[-.48,c*.13,s*.13],[-.48,c*.03,s*.03]],.004);});return geom([[loft([[.5,.001,.001],[.4,.026,.026],[-.48,.03,.03]],10),g],[f,[.6,.62,.66]]]);}};
export const JM=new THREE.MeshStandardMaterial({vertexColors:true,metalness:.35,roughness:.40,side:THREE.DoubleSide});
export function plane(k,size,rim=[.0,.0,.0]){const m=new THREE.Mesh(JG[k](),JM.clone());m.material.emissive=new THREE.Color(...rim);const g=new THREE.Group();m.scale.setScalar(size);g.add(m);m.renderOrder=50;const sh=new THREE.Mesh(m.geometry,new THREE.MeshBasicMaterial({color:0,transparent:true,opacity:.34,depthWrite:false,side:THREE.DoubleSide}));sh.scale.set(size,.0001,size);sh.renderOrder=45;S.add(g,sh);g.visible=sh.visible=false;
 return {g,m,sh,pose(p,dir,bank=0,pitch=0){g.visible=sh.visible=true;g.position.copy(p);g.rotation.set(0,0,0,'YZX');g.rotation.y=dir;g.rotation.z=pitch;g.rotation.x=bank;sh.position.set(p.x+p.y*.30,hAt(p.x,p.z)+.12,p.z+p.y*.24);sh.rotation.y=dir;},hide(){g.visible=sh.visible=false;}};}
// ---- photo cut-outs seen from above, flying flat over the map ----
export const PT={};for(const k of ['f35','gripen','hornet','su30','mig31','tu160','meteor','drone']){const b=await createImageBitmap(await (await fetch(`a/top_${k}.png`)).blob(),{premultiplyAlpha:'none',colorSpaceConversion:'none'});const t=new THREE.Texture(b);t.flipY=false;t.anisotropy=16;t.minFilter=THREE.LinearMipmapLinearFilter;t.generateMipmaps=true;t.needsUpdate=true;const g=new THREE.PlaneGeometry(1,b.width/b.height).rotateX(-Math.PI/2);{const p=g.attributes.position,u=g.attributes.uv,w=b.width/b.height;for(let i=0;i<p.count;i++)u.setXY(i,p.getZ(i)/w+.5,.5-p.getX(i));}PT[k]={t,g,mat:()=>new THREE.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,side:THREE.DoubleSide}),shm:o=>new THREE.MeshBasicMaterial({map:t,color:0,transparent:true,opacity:o,depthWrite:false,side:THREE.DoubleSide})};}
export function photo(k,size,tint){const q=PT[k],m=new THREE.Mesh(q.g,q.mat()),g=new THREE.Group(),sh=new THREE.Mesh(q.g,q.shm(.45));m.scale.setScalar(size);if(tint)m.material.color.setRGB(...tint);const base=m.material.color.clone();g.add(m);m.renderOrder=52;sh.renderOrder=45;sh.scale.setScalar(size);S.add(g,sh);g.visible=sh.visible=false;
 return {g,m,sh,pose(p,dir,bank=0,pitch=0){g.visible=sh.visible=true;g.position.copy(p);g.rotation.set(0,0,0,'YZX');g.rotation.y=dir;g.rotation.z=pitch;g.rotation.x=bank*1.6;m.material.color.copy(base).multiplyScalar(1+Math.sin(bank)*.8);sh.position.set(p.x+p.y*.34,hAt(p.x,p.z)+.14,p.z+p.y*.42);sh.rotation.y=dir;},hide(){g.visible=sh.visible=false;}};}
// ---- camera ----
export function look(lo,la,dist,pitch,head,h=0){const t=wp(lo,la,h),p=pitch*Math.PI/180,a=head*Math.PI/180;C.position.set(t.x-Math.sin(a)*Math.cos(p)*dist,t.y+Math.sin(p)*dist,t.z+Math.cos(a)*Math.cos(p)*dist);C.up.set(0,1,0);C.lookAt(t);C.updateMatrixWorld();C.updateProjectionMatrix();}
// smooth path through keys [t,lon,lat,dist,pitch,heading]
export function path(keys){return t=>{const n=keys.length;if(t<=keys[0][0])t=keys[0][0];if(t>=keys[n-1][0])t=keys[n-1][0]-1e-6;let i=0;while(i<n-2&&t>=keys[i+1][0])i++;const a=keys[i],b=keys[i+1],h=b[0]-a[0],u=(t-a[0])/h;const g=(k,c)=>c===3?Math.log(keys[k][c]):keys[k][c];const sl=(k,c)=>{if(k===0)return (g(1,c)-g(0,c))/(keys[1][0]-keys[0][0]);if(k===n-1)return (g(n-1,c)-g(n-2,c))/(keys[n-1][0]-keys[n-2][0])*.4;const l=(g(k,c)-g(k-1,c))/(keys[k][0]-keys[k-1][0]),r=(g(k+1,c)-g(k,c))/(keys[k+1][0]-keys[k][0]);return l*r<=0?0:2*l*r/(l+r);};
 return [1,2,3,4,5].map(c=>{const p0=g(i,c),p1=g(i+1,c),m0=sl(i,c)*h,m1=sl(i+1,c)*h,u2=u*u,u3=u2*u;const v=(2*u3-3*u2+1)*p0+(u3-2*u2+u)*m0+(-2*u3+3*u2)*p1+(u3-u2)*m1;return c===3?Math.exp(v):v;});};}
export const scr=v=>{const q=v.clone().project(C);return [(q.x+1)*W/2,(1-q.y)*H/2,q.z<1];};
export {THREE};
