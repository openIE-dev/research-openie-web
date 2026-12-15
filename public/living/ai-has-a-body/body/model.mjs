import * as T from './three.160.1.mjs';
export function start($,select){
const container=$('viewport'), renderer=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:'high-performance',preserveDrawingBuffer:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,2));
renderer.outputColorSpace=T.SRGBColorSpace;
renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.32;
container.appendChild(renderer.domElement);
const S=new T.Scene(), camera=new T.PerspectiveCamera(34,1,.1,65);
const root=new T.Group();S.add(root);
const vec=(x,y,z)=>new T.Vector3(x,y,z);
const tau=Math.PI*2;
const mat=(color,metalness=.55,roughness=.32)=>new T.MeshStandardMaterial({color,metalness,roughness});
const light=c=>new T.MeshBasicMaterial({color:c,toneMapped:false});
const porcelain=mat(0xc3d5dc,.47,.26),silver=mat(0x8da2b5,.74,.26),gun=mat(0x243445,.66,.34),onyx=mat(0x071324,.48,.29),brass=mat(0xe19849,.66,.29),ceramic=mat(0x364963,.48,.32),glass=mat(0x040d1b,.44,.12),aqua=light(0x5cf6e7),white=light(0xd5ffff),amber=light(0xffbe68),ink=light(0x0b1930);
const specs=[],plates=[],lit=[],steel=mat(0x55677a,.72,.22);
const axis=vec(0,1,0),geos=new Map();
function mesh(geo,m,id,shell=false){
 const o=new T.Mesh(geo,m);o.userData={id,m};root.add(o);specs.push(o);
 if(shell)plates.push(o);return o;
}
function orb(x,y,z,a,b,c,m,id,shell=false){
 const k='sphere';if(!geos.has(k))geos.set(k,new T.SphereGeometry(1,32,22));
 const o=mesh(geos.get(k),m,id,shell);o.position.set(x,y,z);o.scale.set(a,b,c);return o;
}
function rod(a,b,r,m,id,r2=r,shell=false,N=20){
 const start=vec(...a),end=vec(...b),v=end.clone().sub(start);
 const k=[r2,r,N].join();
 if(!geos.has(k))geos.set(k,new T.CylinderGeometry(r2,r,1,N));
 const o=mesh(geos.get(k),m,id,shell);
 o.position.copy(start).lerp(end,.5);o.scale.y=v.length();o.quaternion.setFromUnitVectors(axis,v.normalize());return o;
}
function ring(x,y,z,r,t,m,id,orient=0,shell=false){
 const key='ring'+r+'/'+t;if(!geos.has(key))geos.set(key,new T.TorusGeometry(r,t,9,56));
 const o=mesh(geos.get(key),m,id,shell);o.position.set(x,y,z);if(orient===1)o.rotation.x=Math.PI/2;if(orient===2)o.rotation.y=Math.PI/2;return o;
}
function path(points,r,m,id){
 const curve=new T.CatmullRomCurve3(points.map(p=>vec(...p)));
 return mesh(new T.TubeGeometry(curve,22,r,8,false),m,id);
}
function panel(points,z,depth,m,id,shell=false,bev=.025){
 const shape=new T.Shape(points.map(p=>new T.Vector2(p[0],p[1])));
 const g=new T.ExtrudeGeometry(shape,{depth,bevelEnabled:true,bevelSegments:3,steps:1,bevelSize:bev,bevelThickness:bev});
 const o=mesh(g,m,id,shell);o.position.z=z;return o;
}
function lamp(x,y,z,c,k){let h=new T.DirectionalLight(c,k);h.position.set(x,y,z);S.add(h)}
S.add(new T.HemisphereLight(0xd8f0ff,0x4e648c,1.8));
lamp(4,7,5,0xfff4d9,3.6);lamp(-6,2,2,0xa6c8ff,2.1);lamp(2,3,-4,0x38e8fe,5.4);lamp(-5,1,-2,0xffb572,2.3);
const env=document.createElement('canvas');env.width=512;env.height=256;
const ctx=env.getContext('2d');ctx.fillStyle='#243149';ctx.fillRect(0,0,512,256);
for(const [x,y,w,h,c] of [[0,0,512,66,'#96aec5'],[10,8,35,170,'#e5f9fa'],[270,12,110,80,'#c4d9ea'],[170,10,10,195,'#76cbff'],[459,22,22,146,'#ffffea'],[0,185,512,71,'#0c1420']]){ctx.fillStyle=c;ctx.fillRect(x,y,w,h)}
const sky=new T.CanvasTexture(env);sky.colorSpace=T.SRGBColorSpace;sky.mapping=T.EquirectangularReflectionMapping;S.environment=sky;
// Structural spine, cervical bearings and paired power conduits.
rod([0,3.6,-.25],[0,7.14,-.25],.19,gun,5);
for(let j=0;j<17;j++)rod([0,3.75+j*.188,-.25],[0,3.85+j*.188,-.25],.235,j%3?steel:porcelain,5,.25,false,8);
rod([0,6.12,0],[0,7.18,0],.25,onyx,5);
for(let j=0;j<5;j++)ring(0,6.48+.112*j,0,.274,.035,j===2?aqua:silver,5,1);
orb(0,4.02,0,.68,.43,.44,gun,5);
panel([[-.67,4.23],[-.39,3.82],[0,3.66],[.39,3.82],[.67,4.23],[0,4.1]],.16,.24,silver,5,true);
// Segmented skull, cranial computation stack, visor and recessed optical sensors.
orb(0,7.48,-.035,.589,.705,.57,gun,2,true);
for(let j=0;j<6;j++)rod([0,7.38+j*.104,0],[0,7.44+j*.104,0],.48-j*.027,j===3?aqua:brass,2,.48-j*.027,false,12);
orb(0,7.64,-.05,.619,.631,.609,porcelain,2,true);
orb(0,7.39,.145,.571,.357,.492,glass,0);
panel([[-.3,7.22],[0,7.27],[.3,7.22],[.24,6.94],[.12,6.82],[-.12,6.82],[-.24,6.94]],.18,.28,gun,0,true);
for(let j=0;j<4;j++)rod([-.12+j*.013,7.12-j*.054,.487],[.12-j*.013,7.12-j*.054,.487],.012,j===0?aqua:steel,0);
for(const s of [-1,1]){
 const side=p=>p.map(([x,y])=>[s*x,y]);
 panel(side([[.029,7.74],[.26,8.104],[.48,7.91],[.535,7.68],[.11,7.56]]),.365,.13,porcelain,2,true,.016);
 panel(side([[.49,7.41],[.52,7.28],[.28,6.96],[.19,7.09],[.28,7.25]]),.34,.117,silver,0,true,.017);
 path([[.07*s,7.415,.625],[.205*s,7.43,.608],[.352*s,7.49,.535],[.475*s,7.515,.407]],.033,aqua,0);
 orb(.216*s,7.443,.61,.058,.046,.025,white,0);
 rod([s*.52,7.44,0],[s*.65,7.44,0],.211,gun,0);
 ring(s*.65,7.44,0,.16,.022,brass,0,2);ring(s*.67,7.44,0,.109,.013,aqua,0,2);
 rod([s*.48,7.2,-.21],[s*.303,6.905,-.04],.083,silver,5);
 path([[s*.36,6.53,-.18],[s*.31,6.75,.04],[s*.42,7.14,.14]],.026,brass,4);
 // Collar struts and floating clavicle shells.
 rod([s*.16,6.49,-.08],[s*1.35,6.21,-.04],.16,silver,5,.22);
 rod([s*.28,5.31,-.25],[s*1.20,6.19,-.11],.144,gun,5);
 panel(side([[.045,6.47],[.45,6.61],[1.165,6.396],[1.02,6.033],[.667,5.683],[.538,6.053]]),.105,.367,porcelain,6,true,.045);
 panel(side([[.58,5.72],[1.096,6.026],[.931,5.57],[.545,5.352],[.41,5.47]]),.09,.308,ceramic,6,true);
 path([[s*.38,6.398,.55],[s*.71,6.40,.53],[s*1.047,6.309,.528]],.018,aqua,6);
 for(let j=0;j<4;j++){
  const y=5.41-j*.23;
  path([[s*.18,y-.14,-.28],[s*(.819-j*.071),y,.006],[s*(.61-j*.053),y-.127,.251],[s*.194,y-.189,.371]],.072,j%2?silver:gun,5);
 }
 for(let j=0;j<3;j++){
 const x=.29+.123*j;
 const points=[[s*.237,6.8,-.154+j*.058],[s*.63,6.26,.071*j],[s*x,5.26,.2+j*.061],[s*(.34+.065*j),4.68,.113+j*.052],[s*.45,4,.016]];
 path(points,.045,[brass,onyx,aqua][j],4);
 }
 for(let j=0;j<4;j++){
 const x=.25+j*.12;
 rod([s*x,5.42,-.46],[s*x,6.31,-.45],.055,j%2?steel:brass,4);
 }
 // Shoulder bearings, upper-arm split housings, forearm actuators, hand linkages.
 orb(s*1.373,6.11,0,.403,.423,.411,gun,1);
 orb(s*1.402,6.238,-.03,.456,.409,.47,porcelain,6,true);
 rod([s*1.41,6.08,.0],[s*1.704,5.01,.097],.233,onyx,1,.193);
 rod([s*1.462,5.93,0],[s*1.611,5.345,.057],.293,silver,1,.254,true,10);
 rod([s*1.353,5.835,.192],[s*1.53,5.115,.229],.068,brass,1,.04);
 rod([s*1.51,5.873,.271],[s*1.655,5.372,.292],.035,gun,1);
 rod([s*1.516,5.808,.303],[s*1.6,5.512,.31],.013,aqua,1);
 ring(s*1.393,6.125,.393,.207,.04,gun,1);
 ring(s*1.393,6.125,.409,.135,.024,brass,1);
 orb(s*1.393,6.125,.412,.087,.087,.035,silver,1);
 orb(s*1.715,4.945,.102,.255,.274,.263,gun,1);
 ring(s*1.715,4.945,.351,.143,.021,silver,1);
 rod([s*1.725,4.879,.11],[s*1.85,3.86,.35],.219,gun,1,.121);
 rod([s*1.745,4.765,.118],[s*1.859,4.096,.289],.315,porcelain,6,.177,true,10);
 rod([s*1.63,4.762,.365],[s*1.785,4.025,.463],.047,steel,1);
 rod([s*1.784,4.697,.415],[s*1.867,4.25,.479],.022,brass,1);
 orb(s*1.85,3.94,.331,.182,.15,.17,steel,1);
 orb(s*1.855,3.683,.376,.208,.276,.151,gun,1);
 panel(side([[1.71,3.81],[1.94,3.86],[2.014,3.6],[1.761,3.546]]),.463,.051,silver,1,true);
 for(let d=0;d<4;d++){
  const x=1.719+d*.091,L=[.351,.39,.371,.289][d];
  for(let j=0;j<3;j++){
    let a=t=>[s*(x+(d-1.5)*.008*t),3.524-L*t/3,.378+.017*t*t];
    let aa=a(j);aa[1]-=.016;rod(aa,a(j+1),.042,j===1?steel:porcelain,1,.036,false,8);orb(...a(j),.049,.049,.046,gun,1);
  }
 }
 rod([s*1.72,3.79,.355],[s*1.586,3.561,.433],.074,silver,1,.055);rod([s*1.586,3.56,.437],[s*1.562,3.43,.525],.055,gun,1);
 // Femur, knee, shin, ankle and split feet.
 orb(s*.495,3.939,0,.352,.375,.37,gun,5);
 rod([s*.459,3.837,0],[s*.731,2.302,.066],.274,gun,5,.241);
 rod([s*.499,3.729,-.009],[s*.711,2.63,.052],.382,porcelain,6,.294,true,12);
 panel(side([[.327,3.59],[.607,3.69],[.829,2.72],[.705,2.519],[.515,2.761]]),.286,.065,ceramic,1,true,.03);
 rod([s*.423,3.458,.371],[s*.616,2.773,.391],.022,brass,1);
 rod([s*.752,3.735,-.119],[s*.955,2.329,-.071],.072,silver,1,.045);
 orb(s*.731,2.201,.089,.304,.307,.32,gun,1);
 ring(s*.731,2.201,.364,.188,.033,steel,1);
 ring(s*.731,2.201,.38,.129,.014,aqua,1);
 rod([s*.73,2.109,.036],[s*.86,.469,-.054],.232,gun,5,.137);
 rod([s*.766,1.937,.04],[s*.86,.788,-.016],.328,silver,6,.198,true,10);
 panel(side([[.61,1.879],[.964,1.933],[1.028,1.639],[.92,.66],[.761,.709]]),.141,.16,porcelain,6,true);
 rod([s*.789,1.81,.345],[s*.851,1.062,.345],.026,gun,5);
 rod([s*.789,1.704,.371],[s*.83,1.241,.371],.01,aqua,5);
 rod([s*1.015,1.8,-.052],[s*1.045,.568,-.036],.047,brass,1);
 orb(s*.862,.465,-.032,.244,.218,.252,gun,1);
 orb(s*.883,.166,.195,.332,.152,.629,onyx,1);
 orb(s*.88,.271,.159,.311,.199,.549,silver,1);
 orb(s*.88,.266,.56,.307,.146,.292,porcelain,6,true);
}
// Power converter. Radial fins, concentric ceramic chambers, intake and luminous core.
rod([0,5.921,-.507],[0,5.921,.492],.492,onyx,3);
for(let i=0;i<26;i++){
 const v=tau*i/26;
 rod([.334*Math.cos(v),5.921+.334*Math.sin(v),.54],[.484*Math.cos(v+.13),5.921+.484*Math.sin(v+.13),.537],.031,i%2?brass:silver,3);
}
for(const [r,z,t,m] of [[.511,.489,.042,steel],[.449,.578,.012,amber],[.334,.571,.023,brass],[.253,.586,.032,amber],[.184,.609,.028,gun],[.128,.642,.015,white]])ring(0,5.921,z,r,t,m,3);
orb(0,5.921,.544,.272,.272,.093,gun,3);orb(0,5.921,.649,.105,.105,.031,amber,3);
for(let j=0;j<4;j++){
 const y=4.525+j*.176;
 rod([0,y,0],[0,y+.122,0],.315,gun,7,.36,false,12);
 ring(0,y+.097,0,.339,.022,j%2?aqua:brass,7,1);
}
ring(0,4.016,.443,.166,.03,gun,7);ring(0,4.016,.453,.1,.02,amber,7);
// Inspection bench
for(let j=0;j<3;j++){const g=new T.Mesh(new T.TorusGeometry(1.52+j*.334,.009,6,120),j===1?light(0x497989):light(0x2a415c));g.rotation.x=Math.PI/2;g.position.y=-4.17;S.add(g)}
const center=4.19; for(const o of specs)o.position.y-=center;
const down=new Map(),ray=new T.Raycaster(),mouse=new T.Vector2(),reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
let yaw=-.19,pitch=.018,z=1,target=0,selected=-1,cut=false,auto=false,lean=0,w=1,h=1,base=15,running=false,t0=0,frame=0;
const highlights=new Map(),muted=new Map();
function colorize(){
 for(const o of specs){
 const {id,m}=o.userData;
 if(selected<0)o.material=m;
 else if(id===selected){
 if(!highlights.has(m)){const v=m.clone();if(v.emissive){v.emissive.set(0x009489);v.emissiveIntensity=.31}highlights.set(m,v)}o.material=highlights.get(m);
 }else{
 if(!muted.has(m)){const v=m.clone();v.color.multiplyScalar(.23);muted.set(m,v)}o.material=muted.get(m);
 }
 }
 for(const o of plates)o.visible=!cut;
 $('shell').setAttribute('aria-pressed',String(cut));
}
function resize(){
 w=container.clientWidth;h=container.clientHeight;
 if(w<1||h<1)return;
 renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();
 base=Math.max(15.5,8.25/camera.aspect);animate();
}
const guide=[7.45,4.73,7.47,5.92,5.37,4.6,5.68,4.88];
function focus(i,reframe=true){
 selected=i;
 if(reframe){pitch=.01;yaw=i===5?Math.PI:i===4?-.625:-.21;target=i===-1?0:guide[i]-center;
 z=i===-1?1:[2.95,1.3,3.3,2.44,1.83,1.45,1.55,2.74][i];cut=[2,4,5,7].includes(i);
 auto=false;$('spin').setAttribute('aria-pressed','false');}
 colorize();animate();
}
const clamp=(x,a,b)=>Math.max(a,Math.min(x,b));
let smooth=0,dist=15.5;
function draw(t){
 frame=0;if(document.hidden)return;
 const dt=Math.min((t-t0)/1000,.06);t0=t;
 if(auto)yaw+=dt*.39;
 const ease=reduce?1:1-Math.exp(-9*dt);
 root.rotation.order='YXZ';
 root.rotation.y+=(yaw+lean-root.rotation.y)*ease;
 root.rotation.x+=(pitch-root.rotation.x)*ease;
 smooth+=(target-smooth)*ease;dist+=(base/z-dist)*ease;
 camera.position.set(0,smooth,dist);camera.lookAt(0,smooth,0);renderer.render(S,camera);
 if(auto||Math.abs(root.rotation.y-yaw-lean)+Math.abs(root.rotation.x-pitch)+Math.abs(target-smooth)+Math.abs(base/z-dist)>.001)animate();
}
function animate(){if(!frame&&!document.hidden)frame=requestAnimationFrame(draw)}
function hit(e){
 const b=container.getBoundingClientRect();mouse.set((e.clientX-b.left)/b.width*2-1,1-(e.clientY-b.top)/b.height*2);
 ray.setFromCamera(mouse,camera);return ray.intersectObjects(specs,false).find(q=>q.object.visible)?.object;
}
function zoom(f){z=clamp(z*f,.78,3.6);animate()}
$('plus').onclick=()=>zoom(1.24);$('minus').onclick=()=>zoom(.81);
$('shell').onclick=()=>{cut=!cut;colorize();animate()};
$('spin').onclick=()=>{auto=!auto;$('spin').setAttribute('aria-pressed',String(auto));animate()};
let dragged=false,start=0;
container.onpointerdown=e=>{
 container.setPointerCapture(e.pointerId);auto=false;$('spin').setAttribute('aria-pressed','false');
 down.set(e.pointerId,[e.clientX,e.clientY]);dragged=down.size>1;start=performance.now()
};
container.onpointermove=e=>{
 const old=down.get(e.pointerId);
 if(!old){if(e.pointerType==='mouse'&&selected<0&&!auto){lean=hit(e)?mouse.x*.14:0;animate()}return}
 const dx=e.clientX-old[0],dy=e.clientY-old[1];
 if(!dragged&&Math.hypot(dx,dy)<6)return;
 dragged=true;
 if(down.size===2){
 const other=[...down].find(([k])=>k!==e.pointerId)[1];
 const sep=(x,y)=>Math.hypot(x-other[0],y-other[1]);
 zoom(sep(e.clientX,e.clientY)/Math.max(1,sep(...old)));
 }else{yaw+=dx*.012;pitch=clamp(pitch+dy*.008,-.49,.49)}
 down.set(e.pointerId,[e.clientX,e.clientY]);animate();
};
container.onpointerup=e=>{
 down.delete(e.pointerId);
 if(!dragged&&performance.now()-start<600){const o=hit(e);lean=0;select(o&&selected!==o.userData.id?o.userData.id:-1)}
};container.onpointercancel=e=>down.delete(e.pointerId);
container.onpointerleave=()=>{if(!down.size){lean=0;animate()}};
container.addEventListener('wheel',e=>{if(!e.ctrlKey&&document.activeElement!==container)return;e.preventDefault();zoom(Math.exp(-e.deltaY*.0012))},{passive:false});
container.onkeydown=e=>{const m={ArrowLeft:()=>yaw-=.18,ArrowRight:()=>yaw+=.18,ArrowUp:()=>pitch=clamp(pitch-.08,-.49,.49),ArrowDown:()=>pitch=clamp(pitch+.08,-.49,.49),'+':()=>zoom(1.22),'=':()=>zoom(1.22),'-':()=>zoom(.82),Escape:()=>select(-1)};
 if(m[e.key]){e.preventDefault();m[e.key]();animate()}};
document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelAnimationFrame(frame);frame=0}else{t0=performance.now();animate()}});
new ResizeObserver(resize).observe(container);resize();
return {focus,signal(go,success){aqua.color.set(!go?0x5cf6e7:success?0x74ffc2:0xff714a);for(const map of [muted,highlights])if(map.has(aqua))map.get(aqua).color.copy(aqua.color);animate()}};
}
