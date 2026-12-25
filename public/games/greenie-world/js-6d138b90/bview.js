// ของที่ช่วยให้มองสนามศึกชิงเกาะออก: พื้นโซน เสาแสง ป้ายเลข ธงฐาน ลูกศรนำทาง แผนที่ย่อ และหน้ากติกา
import * as T from 'three';
import {height} from './core.js';
const {PI,sin,cos,atan2,hypot}=Math,$=i=>document.getElementById(i);
export const R=4.5,BR=6.5,NEUTRAL='#ffd34d';
// แผ่นที่โค้งตามพื้น ใช้พิกัดโลกตรงๆ
function drape(cx,cz,r0,r1,lift,color,opacity){const g=new T.RingGeometry(r0||.01,r1,56,r0?1:6);g.rotateX(-PI/2);const p=g.attributes.position;
 for(let i=0;i<p.count;i++){const x=p.getX(i)+cx,z=p.getZ(i)+cz;p.setXYZ(i,x,height(x,z)+lift,z)}
 const m=new T.Mesh(g,new T.MeshBasicMaterial({color,transparent:true,opacity,depthWrite:false,side:T.DoubleSide,fog:false}));m.renderOrder=2;return m}
function badge(text){const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');g.fillStyle='#fff';g.beginPath();g.arc(64,64,60,0,7);g.fill();g.globalCompositeOperation='destination-out';g.font='700 84px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(text,64,70);
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;const s=new T.Sprite(new T.SpriteMaterial({map:t,fog:false,depthWrite:false}));s.scale.setScalar(2.4);return s}
const solid=c=>new T.MeshBasicMaterial({color:c});
const box=(w,h,d,c,x,y,z)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),solid(c));m.position.set(x,y,z);return m};
const cyl=(r,h,c,x,y,z,s=12,r2=r)=>{const m=new T.Mesh(new T.CylinderGeometry(r2,r,h,s),solid(c));m.position.set(x,y,z);return m};
function prop(k){const g=new T.Group;
 if(k===0){g.add(box(2.2,1.6,1.8,'#fff1d6',0,.8,0),box(.5,.9,.1,'#8a5a3a',-.4,.45,.92),box(.55,.5,.1,'#ffe36b',.55,.95,.92));const roof=new T.Mesh(new T.ConeGeometry(1.85,1.2,4),solid('#e2714f'));roof.position.y=2.2;roof.rotation.y=PI/4;g.add(roof)}
 else if(k===1){g.add(cyl(.28,1.6,'#8a5a3a',0,.8,0));for(const[x,y,z,r]of[[0,2.4,0,1.15],[-.8,1.9,.2,.75],[.8,2,-.1,.8]]){const m=new T.Mesh(new T.SphereGeometry(r,14,10),solid(r>1?'#4fae45':'#69c251'));m.position.set(x,y,z);g.add(m)}}
 else ['#3f9a4d','#f2c230','#2f7fd0','#d8483c'].forEach((c,i)=>g.add(cyl(.34,1.15,c,(i-1.5)*.82,.58,0,14,.4),cyl(.45,.14,c,(i-1.5)*.82,1.22,0)));
 return g}
export function stationView(s){const g=new T.Group,y=height(s.x,s.z);
 const fill=drape(s.x,s.z,0,R,.16,NEUTRAL,.46),edge=drape(s.x,s.z,R-.45,R,.3,NEUTRAL,.95),prog=drape(s.x,s.z,0,R-.5,.2,'#ffffff',.55);prog.visible=false;
 const beam=new T.Mesh(new T.CylinderGeometry(.55,.55,22,16,1,true),new T.MeshBasicMaterial({color:NEUTRAL,transparent:true,opacity:.46,depthWrite:false,side:T.DoubleSide,fog:false}));
 const bz=s.z-R+.6;beam.position.set(s.x,y+14,s.z);const num=badge(String(s.k+1));num.position.set(s.x,y+6.6,s.z);
 const p=prop(s.k);p.position.set(s.x,height(s.x,bz),bz);g.add(fill,edge,prog,beam,num,p);
 const mats=[fill.material,edge.material,beam.material,num.material];let last='';
 return{g,set(color,progress){if(color!==last){last=color;mats.forEach(m=>m.color.set(color))}prog.visible=progress>0;
  if(progress>0){const pa=prog.geometry.attributes.position,base=prog.userData.base||(prog.userData.base=Float32Array.from(pa.array)),k=Math.min(1,progress);
   for(let i=0;i<pa.count;i++){const x=s.x+(base[i*3]-s.x)*k,z=s.z+(base[i*3+2]-s.z)*k;pa.setXYZ(i,x,height(x,z)+.22,z)}pa.needsUpdate=true;prog.geometry.computeBoundingSphere()}},
  bob(t,cam){num.position.y=y+6.6+.25*sin(t*2+s.k);num.scale.setScalar(Math.max(2.4,Math.min(6,hypot(cam.position.x-s.x,cam.position.z-s.z)*.085)))}}}
export function baseView(b,team,color){const g=new T.Group,fx=b.x+(team?1.5:-1.5),fz=b.z-BR+.6,y=height(fx,fz);
 g.add(drape(b.x,b.z,0,BR,.14,color,.38),drape(b.x,b.z,BR-.55,BR,.28,color,.95));
 g.add(cyl(.12,7,'#f4efe0',fx,y+3.5,fz));const flag=new T.Group,cloth=box(2.6,1.6,.08,color,1.36,0,0);flag.add(cloth);flag.position.set(fx,y+6,fz);flag.rotation.y=team?PI:0;g.add(flag);
 return{g,wave(t){flag.rotation.y=(team?PI:0)+.25*sin(t*2.4)}}}
export function arrows(scene){const shape=new T.Shape;shape.moveTo(0,.75);shape.lineTo(.75,-.15);shape.lineTo(.75,-.65);shape.lineTo(0,.2);shape.lineTo(-.75,-.65);shape.lineTo(-.75,-.15);
 const geo=new T.ShapeGeometry(shape);geo.rotateX(PI/2);
 const L=[0,1,2,3].map(()=>{const m=new T.Mesh(geo,new T.MeshBasicMaterial({color:'#fff6a8',transparent:true,depthWrite:false,side:T.DoubleSide,fog:false}));m.renderOrder=3;m.visible=false;scene.add(m);return m});
 return(p,to,t)=>{const d=to?hypot(to.x-p.x,to.z-p.z):0;L.forEach((m,i)=>{const u=2+((i*1.7+t*3)%6.8);m.visible=!!to&&d>u+2.5;if(!m.visible)return;const a=atan2(to.x-p.x,to.z-p.z),x=p.x+sin(a)*u,z=p.z+cos(a)*u;m.position.set(x,Math.max(height(x,z),p.y-.2)+.55,z);m.rotation.y=a;m.material.opacity=Math.min(1,(8.8-u)/2,(u-1.6)/1.2)*.95})}}
// แผนที่ย่อ: ทิศเหนืออยู่บน ฐานกรีนนี่ซ้าย ฐานคาร์บอนขวา
const X0=-49,X1=49,Z0=46,Z1=118;
export function minimap(d){const c=$('bmap');if(!c)return;const g=c.getContext('2d'),W=c.width,H=c.height,px=x=>(x-X0)/(X1-X0)*W,pz=z=>(z-Z0)/(Z1-Z0)*H,k=W/(X1-X0);
 g.clearRect(0,0,W,H);
 d.bases.forEach((b,i)=>{g.fillStyle=d.hex[i];g.globalAlpha=.9;g.beginPath();g.arc(px(b.x),pz(b.z),BR*k,0,7);g.fill();g.globalAlpha=1});
 d.st.forEach(s=>{g.fillStyle=s.owner<0?NEUTRAL:d.hex[s.owner];g.beginPath();g.arc(px(s.x),pz(s.z),R*k+3,0,7);g.fill();g.fillStyle=s.owner<0?'#3b2a00':'#fff';g.font=`700 ${Math.round(W/13)}px sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText(s.k+1,px(s.x),pz(s.z)+1)});
 if(d.goal){g.strokeStyle='#fff';g.lineWidth=3;g.beginPath();g.arc(px(d.goal.x),pz(d.goal.z),R*k+7+3*sin(d.t*6),0,7);g.stroke()}
 for(const m of d.dots){g.fillStyle=d.hex[m.team];g.strokeStyle='#fff';g.lineWidth=2;g.beginPath();g.arc(px(Math.max(X0+2,Math.min(X1-2,m.x))),pz(Math.max(Z0+2,Math.min(Z1-2,m.z))),W/44,0,7);g.fill();g.stroke()}
 const x=px(Math.max(X0+3,Math.min(X1-3,d.me.x))),y=pz(Math.max(Z0+3,Math.min(Z1-3,d.me.z))),r=W/24;g.save();g.translate(x,y);g.rotate(PI-d.me.yaw);g.fillStyle='#fff';g.strokeStyle='#122';g.lineWidth=2;g.beginPath();g.moveTo(0,-r);g.lineTo(r*.75,r*.8);g.lineTo(0,r*.35);g.lineTo(-r*.75,r*.8);g.closePath();g.stroke();g.fill();g.restore()}
// หน้ากติกา
const ICON=['<svg viewBox="0 0 48 48"><path d="M8 18l16-8 16 8v18l-16 8-16-8z"/><path d="M8 18l16 8 16-8M24 26v18"/></svg>','<svg viewBox="0 0 48 48"><path d="M6 36c8 0 8-20 18-20h16"/><path d="M32 8l9 8-9 8"/></svg>','<svg viewBox="0 0 48 48"><ellipse cx="24" cy="38" rx="17" ry="6"/><circle cx="24" cy="12" r="6"/><path d="M24 19v11M17 25h14M24 30l-6 8M24 30l6 8"/></svg>'];
const RULES=[{name:'ฝั่งกรีนนี่',steps:[['หยิบของที่ฐาน','มี 2 ชิ้น เลือกให้ถูก หยิบผิดจะมึน'],['ไปที่สถานี','ตามลูกศรและเลขบนแผนที่'],['ยืนในวง 4 วินาที','วงเปลี่ยนเป็นสีเขียว = ยึดได้']],win:'กันไม่ให้เกจคาร์บอนเต็ม 100% จนหมดเวลา 5 นาที',lose:'เกจเต็มเมื่อไร ก๊วนคาร์บอนชนะทันที'},
 {name:'ก๊วนคาร์บอน',steps:[['หยิบถังควันที่ฐาน','หยิบใบไหนก็ได้'],['ไปที่สถานี','ตามลูกศรและเลขบนแผนที่'],['ยืนในวง 5 วินาที','วงเปลี่ยนเป็นสีม่วง = ยึดได้']],win:'ทำเกจคาร์บอนให้เต็ม 100% ก่อนหมดเวลา 5 นาที',lose:'ถ้าหมดเวลาแล้วเกจยังไม่เต็ม กรีนนี่ชนะ'}];
const E=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e};
export function brief(team,note){const d=$('brief'),b=$('brb');if(!d)return;b.replaceChildren();
 const one=(i,mine)=>{const r=RULES[i],s=E('section','br'+i);s.append(E('h2','',mine?`คุณอยู่${r.name}`:r.name));const ol=E('div','steps3');r.steps.forEach(([h,t],n)=>{const c=E('div');const ic=E('span','ic');ic.innerHTML=ICON[n];c.append(E('i','',n+1),ic,E('b','',h),E('small','',t));ol.append(c)});
  const w=E('p','win');w.append(E('strong','','ชนะเมื่อ '),r.win,E('small','',r.lose));s.append(ol,w);return s};
 if(team<0)b.append(one(0),one(1));else b.append(one(team,true));
 b.append(E('p','how','สถานีสีม่วงดันเกจคาร์บอนขึ้น สถานีสีเขียวดึงเกจลง · โดนปาหรือโดนชน ของจะหล่น · คอม: คลิกซ้ายปา คลิกขวาพุ่งชน · มือถือ: ปุ่มปา และพุ่ง'));
 $('brn').textContent=note||'';$('brx').textContent=team<0||!note?'ปิด':'เข้าใจแล้ว';document.exitPointerLock?.();if(!d.open)d.showModal();$('brx').focus()}
export const briefClose=()=>{const d=$('brief');if(d?.open)d.close()};
export const briefNote=t=>{$('brn').textContent=t};
