// @ts-nocheck
"use client";
import { useEffect, useRef } from "react";
import { motion, useAnimationFrame } from "motion/react";
import * as THREE from "three";

export interface LanyardIdCardProps {
  name?: string;
  role?: string;
  company?: string;
  logo?: string;
  photo?: string;
  strapColor?: string;
  cardColor?: string;
  backdrop?: "linen" | "studio";
  className?: string;
}

const BACKDROPS = {
  linen: "linear-gradient(118deg,transparent 18%,#fff1 34%,transparent 52%,#0007 82%),repeating-linear-gradient(92deg,#fff0 0 2px,#ffffff0b 2px 3px),repeating-linear-gradient(2deg,#0000 0 2px,#0003 2px 4px),#4a3022",
  studio: "radial-gradient(circle at 30% 30%,#f4f5f6,#d6d8dc)",
};

function createScene(stage, S) {
/* physics: verlet chain. 0 = anchor, 0-3 upper strap, 3-4 buckle, 4-7 lower strap, 7-8 clasp, 8-9 card */
const L=[60,60,60,130,55,55,55,90,310],N=L.length+1,G=.75;
let P=[],drag=null;
function drop(){
 const a=matchMedia('(prefers-reduced-motion: reduce)').matches?0:1.15;
 let d=0;P=[];
 for(let i=0;i<N;i++){if(i)d+=L[i-1];const x=200+Math.sin(a)*d*.8,y=-30+Math.cos(a)*d*.8;P.push({x,y,px:x,py:y})}
 drag=null;
}
function link(i,j,len,onlyPush){
 const a=P[i],b=P[j],dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||1;
 if(onlyPush&&d>=len)return;
 const wa=i?(i==9?.45:1):0,wb=j==9?.45:1,k=(d-len)/d/(wa+wb);
 a.x+=dx*k*wa;a.y+=dy*k*wa;b.x-=dx*k*wb;b.y-=dy*k*wb;
}
function step(){
 for(let i=1;i<N;i++){const p=P[i],vx=(p.x-p.px)*.988,vy=(p.y-p.py)*.988;p.px=p.x;p.py=p.y;p.x+=vx;p.y+=vy+G}
 for(let n=0;n<14;n++){
  if(drag){
   const a=P[drag.i],b=P[drag.i+1],t=drag.t,dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||1;
   let tx=drag.x+dy/d*drag.s,ty=drag.y-dx/d*drag.s;
   const max=(L.slice(0,drag.i).reduce((s,v)=>s+v,0)+t*L[drag.i])*1.12,r=Math.hypot(tx-200,ty+30);
   if(r>max){tx=200+(tx-200)*max/r;ty=-30+(ty+30)*max/r}
   const ex=tx-(a.x+dx*t),ey=ty-(a.y+dy*t),w=(1-t)**2+t*t,wa=drag.i?(1-t)/w:0;
   a.x+=ex*wa;a.y+=ey*wa;b.x+=ex*t/w;b.y+=ey*t/w;
  }
  for(let i=0;i<N-1;i++)link(i,i+1,L[i]);
  for(let i=0;i<N-2;i++)link(i,i+2,(L[i]+L[i+1])*.93,true);
 }
}

/* 3D */
const T=THREE;
const lin=(h)=>new T.Color().setHex(h,T.LinearSRGBColorSpace);
const R=new T.WebGLRenderer({antialias:true,alpha:true});R.setPixelRatio(Math.min(devicePixelRatio,2));R.outputColorSpace=T.SRGBColorSpace;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;stage.appendChild(R.domElement);
const scene=new T.Scene(),cam=new T.PerspectiveCamera(30,1,100,4000);
const cv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const tex=c=>{const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t};
/* studio reflections */
{const c=cv(512,256),g=c.getContext('2d'),gr=g.createLinearGradient(0,0,0,256);gr.addColorStop(0,'#eef1f5');gr.addColorStop(.5,'#777b82');gr.addColorStop(1,'#2a2420');g.fillStyle=gr;g.fillRect(0,0,512,256);g.fillStyle='#fff';[[40,30,70,120],[250,20,30,160],[390,60,90,50]].forEach(r=>g.fillRect(...r));
const t=tex(c);t.mapping=T.EquirectangularReflectionMapping;scene.environment=new T.PMREMGenerator(R).fromEquirectangular(t).texture}
scene.add(new T.HemisphereLight(lin(0xffffff),lin(0x554033),.45*Math.PI));
const sun=new T.DirectionalLight(lin(0xfff2e2),.85*Math.PI);sun.position.set(-320,420,600);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-600,right:600,top:700,bottom:-700,far:1800});sun.shadow.bias=-.0005;scene.add(sun);
const wall=new T.Mesh(new T.PlaneGeometry(3000,3000),new T.ShadowMaterial({opacity:.32}));wall.position.z=-60;wall.receiveShadow=true;scene.add(wall);
const std=(o)=>new T.MeshStandardMaterial(o);
const chrome=std({color:lin(0xd9dde2),metalness:1,roughness:.18}),steel=std({color:lin(0xa89a88),metalness:.95,roughness:.34}),plastic=std({roughness:.38,metalness:.05}),fold=std({roughness:.85}),dark=std({color:lin(0x151311),roughness:.7});
const rr=(x,y,w,h,r)=>{const s=new T.Shape();s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.quadraticCurveTo(x+w,y,x+w,y+r);s.lineTo(x+w,y+h-r);s.quadraticCurveTo(x+w,y+h,x+w-r,y+h);s.lineTo(x+r,y+h);s.quadraticCurveTo(x,y+h,x,y+h-r);s.lineTo(x,y+r);s.quadraticCurveTo(x,y,x+r,y);return s};
const mesh=(geo,mat,parent,x=0,y=0,z=0)=>{const m=new T.Mesh(geo,mat);m.position.set(x,y,z);m.castShadow=true;parent.add(m);return m};
/* box in "y down" coordinates */
const slab=(p,mat,x,y,w,h,d,r,z=0)=>{const g=new T.ExtrudeGeometry(rr(x,-y-h,w,h,r),{depth:d,bevelThickness:2,bevelSize:2,bevelSegments:3,curveSegments:10});g.translate(0,0,z-d/2);return mesh(g,mat,p)};
const tube=(p,pts,r,closed)=>mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(a=>new T.Vector3(a[0],-a[1],a[2]||0)),closed),64,r,12,closed),chrome,p);
const G3=()=>{const g=new T.Group();scene.add(g);return g};
const buckle=G3(),clasp=G3(),badge=G3();
slab(buckle,plastic,-27,-2,54,28,12,7);slab(buckle,plastic,-31,24,62,36,13,6);
[-1,1].forEach(s=>{slab(buckle,plastic,s*26-7,58,14,38,9,5);slab(buckle,plastic,s*22-6,88,12,26,11,4)});
slab(buckle,plastic,-10,56,20,50,6,4);slab(buckle,plastic,-30,104,60,24,13,6);
[32,40,116].forEach(y=>slab(buckle,dark,-21,y,42,1,2,.4,8));
[-4,122].forEach(y=>slab(buckle,fold,-24,y,48,9,7,3));
slab(clasp,fold,-25,-12,50,16,9,3);
tube(clasp,[[-23,4],[23,4],[20,20],[0,35],[-20,20]],3.4,true);
mesh(new T.SphereGeometry(7,24,16),chrome,clasp,0,-37);
mesh(new T.CylinderGeometry(6,6,16,24),chrome,clasp,0,-47);
[43,48,53].forEach(y=>mesh(new T.TorusGeometry(6.2,1.1,8,24),chrome,clasp,0,-y).rotation.x=Math.PI/2);
slab(clasp,chrome,-9,55,18,14,6,4);
tube(clasp,[[-5,66],[-9,80],[-11,94],[-3,103],[8,99],[10,88],[5,76]],3.6);
tube(clasp,[[6,66],[12,75],[9,83]],1.8);
/* card */
const spinner=new T.Group();badge.add(spinner);
slab(spinner,steel,-117,19,234,326,9,15);slab(spinner,steel,-46,0,92,22,7,6);slab(spinner,dark,-18,7,36,6,10,3);
const face=cv(666,942),back=cv(666,942),ft=tex(face),bt=tex(back);
const plane=(t,z,ry)=>{const m=mesh(new T.PlaneGeometry(222,314),std({map:t,transparent:true,roughness:.62,envMapIntensity:.25}),spinner,0,-182,z);m.rotation.y=ry;m.castShadow=false};
plane(ft,7.2,0);plane(bt,-7.2,Math.PI);
mesh(new T.PlaneGeometry(222,314),std({color:0,metalness:0,roughness:.08,transparent:true,blending:T.AdditiveBlending,depthWrite:false}),spinner,0,-182,7.6).castShadow=false;
[-120,103].forEach(x=>slab(spinner,steel,x,112,17,170,19,5));
/* straps */
const strapTex=[cv(128,512),cv(128,512)].map(c=>({c,t:tex(c)}));
const straps=[[0,3],[4,7]].map((r,n)=>{const g=new T.BufferGeometry(),N=60,uv=[],ix=[];for(let i=0;i<=N;i++){uv.push(0,1-i/N,1,1-i/N);if(i<N){const a=i*2;ix.push(a,a+2,a+1,a+1,a+2,a+3)}}
g.setAttribute('position',new T.BufferAttribute(new Float32Array((N+1)*6),3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);
const m=mesh(g,std({map:strapTex[n].t,roughness:.82,side:T.DoubleSide,envMapIntensity:.35}),scene);m.frustumCulled=false;return{g,r,N}});
/* textures */
let logo=null,logoSrc='';
const emblem=(g,x,y,s,col)=>{if(logo){const k=s/Math.max(logo.width,logo.height);g.drawImage(logo,x-logo.width*k/2,y-logo.height*k/2,logo.width*k,logo.height*k);return}g.save();g.translate(x,y);g.scale(s/24,s/24);g.fillStyle=col;g.fill(new Path2D('M0-12 10-6V6L0 12-10 6V-6ZM0-5 5 0 0 5-5 0Z'),'evenodd');g.restore()};
const text=(g,t,x,y,size,max,col,font="'Inter Tight'",w=500)=>{g.font=`${w} ${size}px ${font},sans-serif`;g.fillStyle=col;g.fillText(t,x,y,max)};
function paintStrap(n){
 const{c,t}=strapTex[n],g=c.getContext('2d'),white=!n,ink=white?'#17181b':'#fff',H=512;
 g.fillStyle=white?'#eeeff2':S.strap;g.fillRect(0,0,128,H);
 g.strokeStyle=white?S.strap:'#fff';g.globalAlpha=.13;g.lineWidth=17;g.lineCap='round';
 for(let y=10;y<H;y+=92){g.beginPath();g.moveTo(16,y);g.quadraticCurveTo(70,y-10,48,y+30);g.quadraticCurveTo(40,y+60,84,y+58);g.moveTo(104,y+4);g.lineTo(100,y+46);g.stroke()}
 g.globalAlpha=1;
 const label=y=>{const w=S.company.toLowerCase().split(' ');g.save();g.translate(64,y);g.rotate(Math.PI/2);g.textAlign='center';text(g,w[0],0,w[1]?-4:9,28,150,ink,undefined,700);text(g,w.slice(1).join(' '),0,26,28,150,ink);g.restore()};
 if(white){label(90);emblem(g,64,250,70,S.strap);label(415)}else{label(150);if(logo){g.fillStyle='#fff';g.beginPath();g.arc(64,420,42,0,7);g.fill()}emblem(g,64,420,logo?56:76,'#fff')}
 for(let y=0;y<H;y+=4)for(let x=(y/4%2)*4;x<128;x+=8){g.fillStyle='#0000001c';g.fillRect(x,y,4,2);g.fillStyle='#ffffff18';g.fillRect(x,y+2,4,2)}
 const e=g.createLinearGradient(0,0,128,0);[[0,'#0007'],[.12,'#0000'],[.5,'#fff1'],[.88,'#0000'],[1,'#0007']].forEach(a=>e.addColorStop(...a));g.fillStyle=e;g.fillRect(0,0,128,H);
 g.setLineDash([12,7]);g.lineWidth=2.5;g.strokeStyle=white?'#868b94':'#ffffffaa';[11,117].forEach(x=>{g.beginPath();g.moveTo(x,0);g.lineTo(x,H);g.stroke()});g.setLineDash([]);
 t.needsUpdate=true;
}
const photos={};
function drawPhoto(g,src){
 if(!src)return;
 let o=photos[src];
 if(!o){o=photos[src]={img:new Image()};o.img.onload=()=>{const c=cv(o.img.width,o.img.height),x=c.getContext('2d');x.drawImage(o.img,0,0);o.cut=x.getImageData(0,0,1,1).data[3]<20||x.getImageData(c.width-1,0,1,1).data[3]<20;o.ok=true;paintCard()};o.img.src=src}
 if(!o.ok)return;
 const i=o.img,k=o.cut?Math.min(222/i.width,174/i.height):Math.max(222/i.width,183/i.height),w=i.width*k,h=i.height*k;
 g.save();g.beginPath();g.rect(0,0,222,183);g.clip();g.drawImage(i,111-w/2,o.cut?183-h:0,w,h);g.restore();
}
function paintCard(){
 const p=S.people[S.sel],w=p.name.trim().split(/\s+/);
 for(const c of[face,back]){const g=c.getContext('2d');g.setTransform(3,0,0,3,0,0);g.clearRect(0,0,222,314);g.save();g.beginPath();g.moveTo(9,0);[[222,0,222,314],[222,314,0,314],[0,314,0,0],[0,0,222,0]].forEach(a=>g.arcTo(...a,9));g.clip();
  g.fillStyle='#f7f6f2';g.fillRect(0,0,222,314);g.fillStyle=S.accent;g.fillRect(0,0,222,c==face?183:314);
  g.strokeStyle='#ffffffc0';g.lineWidth=1;for(let k=0;k<17;k++){const x=15+k*12,a=Math.abs(k-8);[[3,15+k%3*9],[27+a*11,Math.min(107+a*11,125)],[135+a*5,180]].forEach(([u,v])=>{g.beginPath();g.moveTo(x,u);g.lineTo(x,v);g.stroke()})}
  if(c==face){drawPhoto(g,p.photo);text(g,w[0]||'',15,213,27,192,'#141414');text(g,w.slice(1).join(' '),15,242,27,192,'#141414');text(g,p.role.toUpperCase(),15,268,10,192,'#77746e',"'DM Mono'",400);g.fillStyle='#d4d1ca';g.fillRect(15,281,192,1);emblem(g,25,298,22,'#141414');g.textAlign='right';text(g,S.company.toUpperCase(),207,302,10,140,'#141414',"'DM Mono'",400)}
  else{emblem(g,111,140,80,'#fff');g.textAlign='center';text(g,S.company,111,220,22,190,'#fff')}
  g.restore()}
 ft.needsUpdate=bt.needsUpdate=true;
}
function build(){
 if(S.logo!==logoSrc){logoSrc=S.logo;logo=null;if(S.logo){const i=new Image();i.onload=()=>{logo=i;build()};i.src=S.logo}}
 plastic.color.set(S.strap);fold.color.copy(plastic.color);
 paintStrap(0);paintStrap(1);paintCard();
}
/* frame */
const V=(p,z=0)=>new T.Vector3(p.x-200,440-p.y,z);
let spin=0,sv=0,lastVx=0,lift=0;
function draw(){
 const c=P[9],vx=c.x-c.px,vy=c.y-c.py;
 sv+=(vx-lastVx)*.014-spin*.012;sv*=.965;spin+=sv;lastVx=vx;lift+=((drag?45:0)-lift)*.1;
 straps.forEach(({g,r,N},n)=>{const curve=new T.CatmullRomCurve3(P.slice(r[0],r[1]+1).map((p,i)=>V(p,n?lift*i/3:0))),pos=g.attributes.position;
  for(let i=0;i<=N;i++){const u=i/N,p=curve.getPoint(u),t=curve.getTangent(u),a=spin*.7*Math.sin(Math.PI*u),w=23*Math.cos(a),z=23*Math.sin(a),sx=-t.y,sy=t.x;
   pos.setXYZ(i*2,p.x-sx*w,p.y-sy*w,p.z-z);pos.setXYZ(i*2+1,p.x+sx*w,p.y+sy*w,p.z+z)}
  pos.needsUpdate=true;g.computeVertexNormals()});
 [[buckle,3,0],[clasp,7,lift],[badge,8,lift]].forEach(([o,i,z])=>{const a=P[i],b=P[i+1];o.position.copy(V(a,z));o.rotation.z=Math.atan2(b.x-a.x,b.y-a.y)});
 spinner.rotation.y=Math.max(-1,Math.min(1,spin));spinner.rotation.x=Math.max(-.3,Math.min(.3,vy*.012));
 R.render(scene,cam);
}
function size(){const w=stage.clientWidth,h=stage.clientHeight;R.setSize(w,h);cam.aspect=w/h;cam.position.z=Math.max(440,210/cam.aspect)/Math.tan(Math.PI/12);cam.updateProjectionMatrix()}
const ro=new ResizeObserver(size);ro.observe(stage);
const ray=new T.Raycaster(),el=R.domElement;
const aim=e=>{const b=el.getBoundingClientRect();ray.setFromCamera({x:(e.clientX-b.left)/b.width*2-1,y:1-(e.clientY-b.top)/b.height*2},cam);const v=ray.ray.intersectPlane(new T.Plane(new T.Vector3(0,0,1),0),new T.Vector3());return{x:v.x+200,y:440-v.y}};
const hits=()=>ray.intersectObjects(scene.children.filter(o=>o!==wall),true);
el.addEventListener('touchstart',e=>{aim(e.touches[0]);if(hits().length)e.preventDefault()},{passive:false});
el.addEventListener('pointerdown',e=>{
 const q=aim(e),h=hits()[0];if(!h)return;let o=h.object;while(o.parent!==scene)o=o.parent;
 let best;for(let i=0;i<9;i++){const a=P[i],b=P[i+1],dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||1,t=Math.max(.05,Math.min(1,((q.x-a.x)*dx+(q.y-a.y)*dy)/d/d)),s=((q.x-a.x)*-dy+(q.y-a.y)*dx)/d,m=Math.hypot(q.x-a.x-dx*t,q.y-a.y-dy*t);if(o===badge?i==8:!best||m<best.m)best={i,t,s,m}}
 drag={...best,x:q.x,y:q.y};el.setPointerCapture(e.pointerId)});
el.addEventListener('pointermove',e=>{if(drag)Object.assign(drag,aim(e))});
['pointerup','pointercancel','lostpointercapture'].forEach(n=>el.addEventListener(n,()=>drag=null));

let last = 0, acc = 0;
drop(); build(); size();
document.fonts.load("20px 'Inter Tight'").then(() => document.fonts.load("20px 'DM Mono'")).then(build);
return {
  build,
  tick(now) {
    acc += Math.min(now - (last || now), 80); last = now;
    while (acc >= 16.67) { step(); acc -= 16.67; }
    draw();
  },
  destroy() { ro.disconnect(); R.dispose(); R.forceContextLoss(); el.remove(); },
};
}

export function LanyardIdCard({
  name = "Marcus Harrington",
  role = "Protocol & Growth Architect",
  company = "Your Company",
  logo = "",
  photo,
  strapColor = "#1f63ee",
  cardColor = "#f47322",
  backdrop,
  className = "",
}: LanyardIdCardProps) {
  const stage = useRef<HTMLDivElement>(null);
  const scene = useRef(null);
  const data = useRef({ sel: 0, people: [{}] });

  useEffect(() => {
    Object.assign(data.current, { company, logo, strap: strapColor, accent: cardColor });
    data.current.people[0] = { name, role, photo };
    scene.current?.build();
  }, [name, role, company, logo, photo, strapColor, cardColor]);

  useEffect(() => {
    scene.current = createScene(stage.current, data.current);
    return () => { scene.current.destroy(); scene.current = null; };
  }, []);

  useAnimationFrame((time) => scene.current?.tick(time));

  return (
    <motion.div
      ref={stage}
      role="img"
      aria-label={`${name}, ${role}, ${company}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className={`h-[86vh] max-h-215 w-full cursor-grab select-none overflow-hidden rounded-b-2xl active:cursor-grabbing ${className}`}
      style={backdrop ? { background: BACKDROPS[backdrop] } : undefined}
    />
  );
}

export default LanyardIdCard;
