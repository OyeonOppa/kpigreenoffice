// ตัวละครของศึกชิงเกาะ (ฝั่งละ 3 ตัว) และตัวกรองชื่อ
import * as T from 'three';
import {clone} from 'three/addons/utils/SkeletonUtils.js';
const {PI,sin,cos,abs,min}=Math;
const BASE=[{speed:1.12,carry:.82,hp:3,cd:900,range:16,knock:15},{speed:1,carry:.74,hp:3,cd:650,range:21,knock:15},{speed:.96,carry:.74,hp:4,cd:900,range:16,knock:21}];
const SKILL=['วิ่งเร็ว แบกของคล่อง','ปาได้ไกลและถี่','หัวใจ 4 ดวง ชนแรง'];
export const CHARS=[['กรีนนี่สายลม','กรีนนี่นักหว่าน','กรีนนี่กะลาแกร่ง'],['ควันจิ๋วจอมซิ่ง','ถุงจอมปลิว','ถังจอมอึด']].map(L=>L.map((n,k)=>({n,skill:SKILL[k],...BASE[k]})));

// ---------- ชื่อที่พิมพ์เอง ----------
const BAD=[/ค[ว]+ย/,/เห[ี]?้ย/,/เชี[่้]?ย/,/สัส/,/ไอ้?สัตว/,/เย[็]?ด/,/หี(?!บ)/,/แตด/,/เงี่ยน/,/กระหรี่/,/ดอกทอง/,/อีดอก/,/มึง/,/ระยำ/,/ส้นตีน/,/ชาติหมา/,/fu+c*k/,/shi+t/,/bitch/,/dick/,/pussy/,/cunt/,/porn/,/sex/,/nig+[ae]/,/kuy/];
export function cleanName(v){
 const s=String(v??'').replace(/\s+/g,' ').trim();
 if(!s||[...s].length>12||!/^[ก-ฺเ-๎๐-๙a-zA-Z0-9 ]+$/.test(s))return'';
 if((s.match(/[0-9๐-๙]/g)||[]).length>3)return'';          // กันใส่เบอร์โทร
 const k=s.toLowerCase().replace(/ /g,''),once=k.replace(/(.)\1+/g,'$1');
 return BAD.some(r=>r.test(k)||r.test(once))?'':s}
export const encodeName=s=>[...s].map(c=>c.codePointAt(0));
export const decodeName=a=>Array.isArray(a)?cleanName(String.fromCodePoint(...a.slice(0,12).map(n=>n>=32&&n<=0xe5b?n|0:32))):'';

// ---------- โมเดล ----------
const mats=new Map,mat=(c,o={})=>{const k=c+JSON.stringify(o);if(!mats.has(k))mats.set(k,new T.MeshStandardMaterial({color:c,roughness:.75,envMapIntensity:.3,...o}));return mats.get(k)};
const ball=new T.SphereGeometry(1,20,14);
function add(p,geo,c,x=0,y=0,z=0,sx=1,sy=sx,sz=sx,o){const m=new T.Mesh(geo,mat(c,o));m.position.set(x,y,z);m.scale.set(sx,sy,sz);m.castShadow=true;p.add(m);return m}
function face(p,y,z,gap,angry){for(const s of[-1,1]){add(p,ball,'#ffffff',s*gap,y,z,.13,.15,.09);add(p,ball,'#1d1420',s*gap*.92,y-.015,z+.08,.065,.08,.05);add(p,ball,'#ffffff',s*gap*.92+.025,y+.02,z+.125,.02);
 const b=add(p,new T.BoxGeometry(.2,.045,.05),'#2b1e30',s*gap,y+.19,z+.05);b.rotation.z=s*(angry?.4:.15)}
 const m=add(p,new T.TorusGeometry(.11,.022,8,16,PI),'#2b1e30',0,y-.23,z+.02);m.rotation.z=PI;return m}
function legs(g,c,gap){return[-1,1].map(s=>add(g,ball,c,s*gap,.12,.05,.17,.12,.23))}
function carbon(k){const g=new T.Group,body=new T.Group;g.add(body);const puffs=[];
 if(k===0){const c='#8d819f',c2='#a99dba';add(body,ball,c,0,.82,0,.52,.48,.46);
  for(const[x,y,z,r,cc]of[[-.42,.72,-.02,.29,c2],[.42,.74,-.04,.3,c],[-.25,1.19,-.05,.28,c],[.22,1.25,-.08,.31,c2],[0,.95,-.34,.34,c2],[-.02,.5,-.12,.32,c],[0,1.55,-.18,.16,c2]]){const m=add(body,ball,cc,x,y,z,r);m.userData.y=y;puffs.push(m)}
  face(body,.9,.42,.18,false)}
 else if(k===1){const pts=[[0,.28],[.34,.3],[.55,.55],[.55,.85],[.44,1.18],[.3,1.34],[.14,1.38],[0,1.38]].map(([x,y])=>new T.Vector2(x,y));
  add(body,new T.LatheGeometry(pts,24),'#e8edf4',0,0,0,1,1,.82,{roughness:.35,side:T.DoubleSide});
  for(const s of[-1,1]){const h=add(body,new T.TorusGeometry(.17,.055,10,20,PI*1.3),'#dfe6ef',s*.27,1.45,0,1,1.35,1,{roughness:.35});h.rotation.z=-s*.45-.45}
  add(body,ball,'#7a5a9e',0,1.37,0,.17,.07,.14);face(body,.93,.43,.17,false)}
 else{add(body,new T.CylinderGeometry(.5,.5,1.05,26),'#5b4a72',0,.83,0,1,1,1,{roughness:.5});
  for(const y of[.34,.58,1.32])add(body,new T.TorusGeometry(.5,.045,8,30),'#2f2540',0,y,0).rotation.x=PI/2;
  add(body,new T.CylinderGeometry(.47,.47,.07,26),'#3d3252',0,1.38,0);add(body,new T.CylinderGeometry(.09,.09,.13,12),'#2f2540',.24,1.46,0);
  face(body,1.0,.47,.18,true);for(const s of[-1,1])add(body,ball,'#2f2540',s*.6,.78,.05,.12,.2,.12).rotation.z=s*.5}
 const feet=legs(g,k===1?'#9aa6b8':'#2f2540',.22);g.userData={body,feet,puffs,t:Math.random()*9,k};return g}
// ของติดหัวกรีนนี่ (หน่วยเดียวกับกระดูกหัว)
function accessory(k){const g=new T.Group;g.name='acc';
 if(k===0){add(g,new T.TorusGeometry(.272,.036,10,36),'#ff8a3d',0,.3,0).rotation.x=PI/2;
  for(const s of[-1,1])for(let i=0;i<3;i++){const f=add(g,ball,i?'#fff3dc':'#ffd34d',s*(.31+i*.012),.34+i*.07,-.04-i*.03,.028,.045,.17-i*.035);f.rotation.x=.55}}
 else if(k===1){add(g,new T.SphereGeometry(.285,24,12,0,PI*2,0,PI/2),'#ffcc33',0,.3,0,1,.72,1);add(g,ball,'#e8a812',0,.31,.27,.2,.028,.15);add(g,ball,'#e8a812',0,.51,0,.045);
  for(const[x,y]of[[-.07,.41],[.07,.41],[0,.45]])add(g,ball,'#7fbf3f',x,y,.258,.03,.045,.02)}
 else{add(g,new T.SphereGeometry(.318,26,13,0,PI*2,0,PI/2),'#8a5a32',0,.27,0,1,.86,1,{roughness:.95,side:T.DoubleSide});add(g,new T.TorusGeometry(.318,.034,10,36),'#e9d3a8',0,.27,0).rotation.x=PI/2;
  for(const[x,z]of[[-.09,.29],[.09,.29],[0,.3]])add(g,ball,'#4a2d17',x,x?.39:.33,z,.028,.035,.014)}
 return g}
export function setLook(root,body,L){const u=root.userData,key=L?L.team+':'+L.char:'';if(u.key===key)return u.fig;u.key=key;
 if(u.fig){root.remove(u.fig);u.fig=null}const head=body.getObjectByName('head'),old=head.getObjectByName('acc');old&&head.remove(old);body.visible=true;
 if(!L)return null;
 if(L.team===1){body.visible=false;u.fig=carbon(L.char);root.add(u.fig)}else head.add(accessory(L.char));
 return u.fig}
export function animate(fig,dt,speed,air){if(!fig)return;const u=fig.userData,go=min(1,speed/5);u.t+=dt*(go>.05?5+speed*.8:2.2);const t=u.t;
 u.body.position.y=go>.05&&!air?abs(sin(t))*.13:sin(t)*.025;u.body.rotation.z=sin(t)*.09*go;u.body.rotation.x=air?-.15:go*.12;
 u.feet.forEach((f,i)=>{const p=t+i*PI;f.position.z=.05+sin(p)*.24*go;f.position.y=air?.22:.12+Math.max(0,cos(p))*.16*go});
 u.puffs.forEach((m,i)=>m.position.y=m.userData.y+sin(t*1.3+i*1.7)*.04)}
// รูปหน้าเลือกตัวละคร เรนเดอร์จากโมเดลจริงครั้งเดียว: ใกล้ (หน้ากับไหล่) และเต็มตัว
let shots=null;
export function portraits(body,scarves){if(shots)return shots;
 const r=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});r.setSize(360,420,false);
 const sc=new T.Scene,cam=new T.PerspectiveCamera(26,360/420,.1,30);
 sc.add(new T.HemisphereLight('#ffffff','#7c8c70',2.1));const d=new T.DirectionalLight('#fff4dd',2);d.position.set(2,4,3);sc.add(d);
 const snap=(x,y,z,ly)=>{cam.position.set(x,y,z);cam.lookAt(0,ly,0);r.render(sc,cam);return r.domElement.toDataURL('image/png')};
 shots=[0,1].map(team=>[0,1,2].map(char=>{const root=new T.Group,b=clone(body);b.position.set(0,0,0);b.rotation.set(0,0,0);b.visible=true;root.add(b);
  const head=b.getObjectByName('head'),old=head.getObjectByName('acc');old&&head.remove(old);setLook(root,b,{team,char});if(!team)scarves(b);
  sc.add(root);const out={close:snap(.5,1.38,3.1,1.1),full:snap(.75,1.4,4.15,.88)};sc.remove(root);return out}));
 r.dispose();r.forceContextLoss();return shots}
