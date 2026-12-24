// ศึกชิงเกาะ: โหมดสองฝั่งของห้อง "เล่นกับเพื่อน"
// ใช้ช่องข้อมูลห้องเดิมทั้งหมด (ตัวเลขล้วน) เซิร์ฟเวอร์จึงไม่ต้องแก้
//   r = [รหัสรอบ, 9, เวลาเริ่ม, ความยาว, สลับฝั่ง, นาฬิกาผู้เปิด, ผล]
//   p = [รหัสรอบ, ฝั่ง, การยึดล่าสุด (เวลา*10+สถานี), สถานะ (1 ถือของ, 2 ล้มอยู่)]
//   e = [ลำดับ, 100000+เป้า = ปา, 200000+เป้า = พุ่ง]
import * as T from 'three';
import {height} from './core.js';
import {circles,leafGeo} from './world.js';
import {WASTE,BINS} from './story.js';
import {CHARS} from './chars.js';
import {R,stationView,baseView,arrows,minimap,brief,briefClose,briefNote} from './bview.js';
const {PI,sin,cos,hypot,atan2,abs,min,max}=Math,TAU=PI*2,V3=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),$=i=>document.getElementById(i),now=()=>performance.now(),angd=(a,b)=>((b-a+PI)%TAU+TAU)%TAU-PI;
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e};
const MOD=1e7,clock=()=>Date.now()%MOD;
export const KIND=9;
const DUR=window.__bdur||300000,TEAM=[{n:'ฝั่งกรีนนี่',hex:'#3fae57',hold:4},{n:'ก๊วนคาร์บอน',hex:'#7a5a9e',hold:5}];
const UP=.35,DOWN=.25,START=30;                     // เกจคาร์บอน: เปอร์เซ็นต์ต่อวินาทีต่อสถานี
export const SCARF=[TEAM[0].hex,TEAM[1].hex];
export function makeBattle(X){
const {scene,w,cam,pl,cm,snd,burst,toast}=X;
// ---------- จุดบนแผนที่ ----------
function open(x,z){for(let d=0;d<14;d+=1.2)for(let a=0;a<(d?TAU:1);a+=.6){const px=x+sin(a)*d,pz=z+cos(a)*d;if(height(px,pz)>6&&abs(height(px+2,pz)-height(px-2,pz))<1.6&&abs(height(px,pz+2)-height(px,pz-2))<1.6&&!circles.some(c=>c.r>0&&c.y1>height(px,pz)+.3&&hypot(c.x-px,c.z-pz)<c.r+2.4))return{x:px,z:pz,y:height(px,pz)}}return{x,z,y:height(x,z)}}
let ST=null,BASE=null,SUP=null,FLAG=null,point=null,mapAt=0;const root=new T.Group;root.visible=false;scene.add(root);
const mesh=fn=>{const g=new T.Group,b=new w.Batch;fn(b);b.build(g,w.M);return g};
const tl=new T.TextureLoader,wmat=WASTE.map(i=>{const t=tl.load(`tex/items/${i.f}.webp`);t.colorSpace=T.SRGBColorSpace;return new T.MeshBasicMaterial({map:t,transparent:true,alphaTest:.3,side:T.DoubleSide})});
const smokeMat=new T.MeshBasicMaterial({color:'#4a4350',transparent:true,opacity:.5,depthWrite:false}),ball=new T.SphereGeometry(1,12,9),seedMat=new T.MeshBasicMaterial({color:'#b8f36a'}),darkMat=new T.MeshBasicMaterial({color:'#3b3242'});
const puffs=(n,r,h,s)=>{const g=new T.Group;for(let i=0;i<n;i++){const m=new T.Mesh(ball,smokeMat);m.userData={a:i/n*TAU,r:r*(.5+.5*((i*7)%5)/4),h:h*(.3+.7*((i*3)%4)/3),s:s*(.7+.6*((i*5)%3)/2)};g.add(m)}return g};
const churn=(g,t)=>g.children.forEach(m=>{const u=m.userData,a=u.a+t*.5;m.position.set(sin(a)*u.r,u.h+.25*sin(t*1.7+u.a*3),cos(a)*u.r);m.scale.setScalar(u.s)});
const tag=(text,bg,fg='#fff')=>{const t=el('div','btag',text);t.style.background=bg;t.style.color=fg;t.hidden=true;$('tags').append(t);return t};
const ITEMS={
 sapling:{n:'กล้าไม้ยืนต้น',make:()=>mesh(b=>{b.add('barkS',w.cyl(.24,.18,.3,10),w.m4(0,.15,0),'#b9845a');b.add('leaf',leafGeo(.8,.5,.5,-.2),w.m4(0,.6,0,0,1,-1),'#8fd45a');b.add('leaf',leafGeo(.8,.5,.5,-.2),w.m4(0,.6,0,PI,1,-1),'#a6e06a')})},
 plastic:{n:'ต้นไม้พลาสติก',why:'ต้นไม้พลาสติกไม่ดูดซับคาร์บอน ต้นไม้ยืนต้นจริงดูดซับได้ราว 9.5 กก. ต่อต้นต่อปี (อบก.)',make:()=>mesh(b=>{b.add('glossy',w.box(.34,.28,.34,.04),w.m4(0,.14,0),'#d9d4cc');for(let q=0;q<3;q++)b.add('glossy',w.cyl(.04,.36-q*.09,.3,8),w.m4(0,.42+q*.24,0),'#2f9e6b')})},
 led:{n:'หลอด LED',make:()=>mesh(b=>{b.add('glow',w.sph(.3,16,12),w.m4(0,.66,0),'#f4fbff');b.add('glossy',w.cyl(.2,.13,.34,12),w.m4(0,.28,0),'#e8e8e8')})},
 bulb:{n:'หลอดไส้',why:'หลอด LED ใช้ไฟน้อยกว่าหลอดไส้อย่างน้อย 75% ที่ความสว่างใกล้กัน (กระทรวงพลังงานสหรัฐฯ)',make:()=>mesh(b=>{b.add('glow',w.sph(.32,16,12),w.m4(0,.66,0),'#ffb347');b.add('glossy',w.cyl(.14,.14,.3,12),w.m4(0,.28,0),'#8d8577')})},
 smoke:{n:'ถังควัน',make:()=>mesh(b=>{b.add('glossy',w.cyl(.3,.3,.62,14),w.m4(0,.36,0),'#4a3d57');b.add('glossy',w.cyl(.33,.33,.08,14),w.m4(0,.7,0),'#2c2434');b.add('glossy',w.cyl(.09,.09,.16,10),w.m4(.1,.8,0),'#2c2434')})}};
WASTE.forEach((it,i)=>ITEMS['w'+i]={n:it.n,make:()=>{const g=new T.Group,m=new T.Mesh(new T.PlaneGeometry(1,1),wmat[i]);m.position.y=.6;m.frustumCulled=false;g.add(m);return g}});
function build(){if(ST)return;
 ST=[['บ้านประหยัดไฟ',0,56],['ลานป่า',0,80],['จุดแยกขยะ',0,108]].map(([n,x,z],k)=>{const s={...open(x,z),n,k,owner:-1,at:-1,lab:tag(n,'#566')};s.v=stationView(s);s.smoke=puffs(9,3.4,2.4,.8);s.smoke.position.set(s.x,s.y,s.z);root.add(s.v.g,s.smoke);return s});
 BASE=[open(-40,82),open(40,82)];
 FLAG=BASE.map((b,i)=>{const v=baseView(b,i,TEAM[i].hex);v.lab=tag(i?'ฐานคาร์บอน':'ฐานกรีนนี่',TEAM[i].hex);root.add(v.g);return v});
 point=arrows(root);
 SUP=[0,1].map(team=>[-1,1].map(side=>{const b=BASE[team],p={...open(b.x+(team?-2.8:2.8),b.z+side*2.8),team,side,key:'',g:new T.Group,lab:tag('',TEAM[team].hex)};p.g.position.set(p.x,p.y,p.z);const pad=new T.Mesh(new T.CylinderGeometry(1,1.1,.14,24),new T.MeshBasicMaterial({color:TEAM[team].hex}));pad.position.y=.07;p.g.add(pad);root.add(p.g);return p}));
}
function setSup(p,key){if(p.key===key)return;p.key=key;p.item&&p.g.remove(p.item);p.item=key?ITEMS[key].make():null;if(p.item){p.g.add(p.item);p.lab.textContent=ITEMS[key].n}}
// จุดแยกขยะ: ถังที่ต้องการเปลี่ยนไปเรื่อยๆ และวางของให้เลือกสองชิ้น
let wantN=0;const wantBin=()=>(M.seed+wantN)%4;
const wasteOf=b=>{const L=WASTE.map((it,i)=>[it,i]).filter(([it])=>it.b===b);return L[(M.seed+wantN*7)%L.length][1]};
function stock(){const n=M.stock;                  // ชุดของปัจจุบัน: 0 บ้าน, 1 ป่า, 2 ขยะ
 const b=wantBin(),right=['led','sapling','w'+wasteOf(b)][n],wrong=['bulb','plastic','w'+wasteOf((b+1+(M.seed>>3)%3)%4)][n];
 const flip=(M.seed+wantN+n)%2;setSup(SUP[0][flip],right);setSup(SUP[0][1-flip],wrong);M.right=right;setSup(SUP[1][0],'smoke');setSup(SUP[1][1],'smoke')}
// ของที่ต้องใช้ตามสถานีเป้าหมาย: เลือกสถานีที่ยังไม่ใช่ของเรา ใกล้ฐานที่สุด แล้วหมุนต่อเมื่อเก็บของ
function aim(){const t=M.team,L=ST.filter(s=>s.owner!==t);if(!L.length)return null;if(M.goal!=null&&L.some(s=>s.k===M.goal))return ST[M.goal];
 // กระจายเพื่อนร่วมทีมไปคนละสถานี
 const mates=peersIn().filter(p=>(p.d.p[1]?1:0)===t).sort((a,c)=>a.t-c.t),i=max(0,mates.findIndex(p=>p.id===net().id));M.goal=L[(i+wantN+(M.seed%3))%L.length].k;return ST[M.goal]}
// ---------- รอบการแข่ง ----------
let M=null,last=1;
const net=()=>X.net();
const since=()=>now()-M.go;
const stat=()=>CHARS[M.team][M.char];
// ฝั่งที่เลือกไว้: คนที่เลือกเองได้ก่อนตามลำดับเข้าห้อง ที่เหลือเติมฝั่งที่คนน้อยกว่า (ไม่เกินครึ่งห้อง)
function split(flip){const all=[...net().peers.values()].sort((a,b)=>a.t-b.t),cap=Math.ceil(all.length/2),c=[0,0],out=new Map;
 for(const p of all){const t=p.d.h?.[0];if((t===0||t===1)&&c[t]<cap){out.set(p.id,t);c[t]++}}
 let i=0;for(const p of all)if(!out.has(p.id)){const t=c[0]<c[1]?0:c[1]<c[0]?1:(i+++flip)%2;out.set(p.id,t);c[t]++}
 return out}
const me=()=>net().peers.get(net().id);
const peersIn=()=>[...net().peers.values()].filter(p=>p.d.p?.[0]===M.id);
function send(){net().set({p:[M.id,M.team,M.cap,(M.carry?1:0)+(M.down?2:0)+M.char*4]})}
function begin(id,go,flip,owner,late){build();
 const pick=X.pick();let team;
 if(late){const c=[0,0];for(const p of net().peers.values())if(p.d.p?.[0]===id)c[p.d.p[1]?1:0]++;team=pick.team<2&&c[pick.team]<=c[1-pick.team]?pick.team:c[0]<=c[1]?0:1}
 else team=split(flip).get(net().id)??0;
 M={id,go,flip,owner,team,char:pick.char,seed:id,cap:-1,events:[],carry:null,prog:0,hp:CHARS[team][pick.char].hp,hurt:0,down:0,stun:0,dash:0,cdT:0,cdD:0,stock:0,right:'',goal:null,over:0,seen:new Map,mine:owner===net().id,refresh:0,dir:0};wantN=0;
 ST.forEach(s=>{s.owner=-1;s.at=-1});root.visible=true;w.garden.visible=false;X.closeDialogs();send();spawn();stock();
 $('rn').textContent=`ศึกชิงเกาะ · คุณอยู่${TEAM[team].n}`;$('race').hidden=$('bt').hidden=$('bside').hidden=false;$('res').hidden=true;$('quest').hidden=true;document.body.classList.add('battle');pad(true);X.scarves();X.hud();
 brief(team,late?'เกมเริ่มไปแล้ว อ่านจบกดปิดแล้วเล่นได้เลย':`คุณคือ${stat().n}`);if(!late)M.auto=true}
function spawn(){const b=BASE[M.team],a=(net().peers.get(net().id).t%8)*.8;X.place(b.x+sin(a)*1.6,b.z+cos(a)*1.6,undefined,M.team?-PI/2:PI/2);X.face()}
function start(flip){const n=net();if(!n?.isHost)return;if(n.size<2)toast('ยังไม่มีคู่แข่ง เริ่มแบบฝึกคนเดียว',4);
 const wait=window.__bwait||15000,id=1+Math.random()*9e5|0,go=(clock()+wait)%MOD;n.set({r:[id,KIND,go,DUR,flip,clock(),0]});begin(id,now()+wait,flip,n.id,false);M.wall=go}
function hear(p,r){const[id,,a,d,flip,h,res]=r;if(p.id===net().id)return;const left=((a-h+MOD*1.5)%MOD)-MOD/2;
 if(M?.id===id){if(res&&!M.over)end(res);return}if(res||left<-DUR+5000)return;if(M&&!M.over&&id>M.id&&net().peers.get(M.owner))return;
 begin(id,now()+left,flip,p.id,left<-2000);for(const q of peersIn())if(!q.me)peer(q)}
// ข้อมูลของคนอื่น: ฝั่ง และการยึดสถานี
function peer(p){if(!M)return;const d=p.d.p;if(!d||d[0]!==M.id||p.id===net().id)return;X.scarves();const c=d[2];if(c>=0&&M.seen.get(p.id)!==c){M.seen.set(p.id,c);record(Math.floor(c/10),c%10,d[1]?1:0,p.id)}}
function record(at,k,team,id){if(!ST[k])return;M.events.push({at,k,team,id});M.events.sort((a,b)=>a.at-b.at);const s=ST[k];if(at>=s.at){const was=s.owner;s.at=at;s.owner=team;if(was!==team){burst(V3(s.x,s.y+2,s.z),50,team?['#8a7a9a','#4a4350']:['#c8ff7a','#ffe28a','#fff'],6,.22);team===M.team?snd.seed():snd.tone(220,0,.35,.14,'sawtooth',150);if(id!==net().id)toast(`${TEAM[team].n}ยึด${s.n}แล้ว`,2.2);if(M.goal===k)M.goal=null}}}
// เกจคาร์บอนคิดจากประวัติการยึด ทุกเครื่องจึงได้ค่าเดียวกัน
function gauge(t){const own=[-1,-1,-1];let g=START,at=0,full=false;const run=to=>{const dt=max(0,to-at)/1000,sm=own.filter(o=>o===1).length,gr=own.filter(o=>o===0).length;g=max(0,g+(sm*UP-gr*DOWN)*dt);if(g>=100){g=100;full=true}at=max(at,to)};for(const e of M.events){if(e.at>t||full)break;run(e.at);own[e.k]=e.team}if(!full)run(t);return g}
// ---------- โจมตี ----------
const shots=[];
function target(range,cone){const n=net(),f=cm.yaw+PI;let best=null,bd=1e9;for(const[id,m]of X.mates){const d=n.peers.get(id)?.d.p;if(!d||d[0]!==M.id||d[1]===M.team||d[3]&2||!m.b.length)continue;const dx=m.x-pl.p.x,dz=m.z-pl.p.z,r=hypot(dx,dz);if(r<range&&abs(m.y-pl.p.y)<5&&abs(angd(f,atan2(dx,dz)))<cone&&r<bd){bd=r;best={id,m,t:n.peers.get(id).t,yaw:atan2(dx,dz)}}}return best}
const can=()=>M&&!M.over&&since()>0&&!M.down&&now()>M.stun;
let eN=0;
function fire(kind){if(!can())return;if(M.carry)return void toast('ถือของอยู่ โจมตีไม่ได้',1.4);const t=now();
 if(kind===1){if(t<M.cdT)return;M.cdT=t+stat().cd}else{if(t<M.cdD)return;M.cdD=t+3000}
 const e=target(kind===1?stat().range:5.5,kind===1?1.0:1.2),yaw=e?e.yaw:cm.yaw+PI;pl.yaw=yaw;eN=(eN+1)%1000;
 const s=[+pl.p.x.toFixed(2),+pl.p.y.toFixed(2),+pl.p.z.toFixed(2),+(((yaw%TAU)+TAU)%TAU).toFixed(2),0,0,clock()];
 net().set({s,e:[(net().peers.get(net().id).d.e?.[0]??0)+1,(kind===1?1e5:2e5)+(e?e.t:0)]});
 if(kind===1){shoot(pl.p,yaw,M.team,e?()=>e.m.b.length?V3(e.m.x,e.m.y+1.1,e.m.z):null:null,null);snd.tone(M.team?240:720,0,.14,.1,'triangle',M.team?160:980);X.act('Action',1.8)}else{M.dash=t+260;M.dir=yaw;snd.tone(330,0,.2,.1,'sawtooth',600)}}
function shoot(from,yaw,team,track,onHit){const m=new T.Mesh(ball,team?darkMat:seedMat);m.scale.setScalar(team?.34:.26);m.position.set(from.x,from.y+1.2,from.z);scene.add(m);shots.push({m,yaw,team,track,onHit,life:.9})}
function incoming(p,code,s){if(!M||M.over||!s)return;const d=p.d.p;if(!d||d[0]!==M.id)return;const kind=code>=2e5?2:1,tt=code-kind*1e5,mineHit=tt===me()?.t&&d[1]!==M.team,from=V3(s[0],s[1],s[2]);
 if(kind===1){const who=[...net().peers.values()].find(q=>q.t===tt),m=who&&X.mates.get(who.id);shoot(from,s[3],d[1]?1:0,mineHit?()=>V3(pl.p.x,pl.p.y+1.1,pl.p.z):m?()=>V3(m.x,m.y+1.1,m.z):null,mineHit?()=>hit(from,9):null)}
 else{burst(V3(from.x,from.y+.8,from.z),14,d[1]?['#4a4350']:['#c8ff7a'],4,.2);if(mineHit&&hypot(from.x-pl.p.x,from.z-pl.p.z)<8)hit(from,CHARS[d[1]?1:0][min(2,d[3]>>2)].knock)}}
function hit(from,force){if(!M||M.over||M.down||since()<0||now()<M.safe)return;const t=now();M.hp--;M.hurt=t;M.stun=t+550;M.safe=t+900;M.prog=0;const a=atan2(pl.p.x-from.x,pl.p.z-from.z);M.dir=a;M.knock=t+200;M.force=force;pl.v.y=4.5;pl.ground=false;snd.tone(160,0,.2,.16,'square',90);burst(V3(pl.p.x,pl.p.y+1.4,pl.p.z),18,['#fff','#ffd34d'],4,.16);
 if(M.carry){M.carry=null;toast('ของหล่น! ต้องกลับไปหยิบใหม่',2)}
 if(M.hp<=0){M.down=t+5000;toast('มึนแล้ว! กลับฐาน รอ 5 วินาที',3);spawn()}send()}
// ---------- ทุกเฟรม ----------
const held=new T.Group;scene.add(held);let heldKey='';
const carries=new Map;
const v0=V3();function label(e,x,y,z){v0.set(x,y,z).project(cam);const ok=v0.z<1&&abs(v0.x)<1.05&&abs(v0.y)<1.05&&hypot(x-cam.position.x,z-cam.position.z)<200;e.hidden=!ok;if(ok)e.style.transform=`translate(${((v0.x+1)/2*innerWidth).toFixed(1)}px,${((1-v0.y)/2*innerHeight).toFixed(1)}px)`}
const fmt=ms=>{const s=Math.ceil(ms/1000);return(s/60|0)+':'+String(s%60).padStart(2,'0')};
function frame(dt,time){if(!M)return;const t=since(),tn=now(),p=pl.p;
 for(let i=shots.length;i--;){const s=shots[i];s.life-=dt;const q=s.track?.();if(q){v0.copy(q).sub(s.m.position);const d=v0.length(),step=30*dt;if(d<=step+.5){burst(q.clone(),14,s.team?['#4a4350','#8a7a9a']:['#b8f36a','#fff'],3,.15);s.onHit?.();s.life=0}else s.m.position.addScaledVector(v0.normalize(),step)}else{s.m.position.x+=sin(s.yaw)*24*dt;s.m.position.z+=cos(s.yaw)*24*dt}if(s.life<=0){scene.remove(s.m);shots.splice(i,1)}}
 if(M.mine&&tn>M.refresh){M.refresh=tn+1000;const r=me()?.d.r;if(r?.[0]===M.id)net().set({r:[M.id,KIND,M.wall,DUR,M.flip,clock(),M.over]})}
 const carbon=id=>net().peers.get(id)?.d.p?.[0]===M.id;
 for(const[id,m]of X.mates){const d=net().peers.get(id)?.d.p,inM=d&&d[0]===M.id&&m.b.length;
  let c=carries.get(id);const has=inM&&d[3]&1&&!M.over;if(has){if(!c||c.userData.team!==d[1]){c&&scene.remove(c);c=ITEMS[d[1]?'smoke':'sapling'].make();if(!d[1]){c=new T.Group;const bx=new T.Mesh(new T.BoxGeometry(.5,.4,.5),seedMat);bx.position.y=.3;c.add(bx)}c.userData.team=d[1];carries.set(id,c);scene.add(c)}c.visible=true;c.position.set(m.x,m.y+2.1,m.z)}else if(c)c.visible=false}
 if((M.carry||'')!==heldKey){heldKey=M.carry||'';held.clear();if(heldKey)held.add(ITEMS[heldKey].make())}held.position.set(p.x,p.y+2.15+.05*sin(time*5),p.z);
 const aimAt=!M.over&&!M.down?(M.carry?(M.team&&ST.find(s=>s.owner!==1&&hypot(p.x-s.x,p.z-s.z)<R))||aim():null):null;
 ST.forEach(s=>{const c=s.owner<0?'#ffd34d':TEAM[s.owner].hex;s.v.set(c,aimAt===s?M.prog/TEAM[M.team].hold:0);s.v.bob(time,cam);s.smoke.visible=s.owner===1;if(s.smoke.visible)churn(s.smoke,time);s.lab.style.background=s.owner<0?'#8a6a00':TEAM[s.owner].hex;s.lab.textContent=`${s.k+1} ${s.n}`+(s.k===2?` · ${BINS[wantBin()].t}`:'');label(s.lab,s.x,s.y+4.6,s.z)});
 FLAG.forEach((f,i)=>{f.wave(time);const b=BASE[i];if(hypot(p.x-b.x,p.z-b.z)>9&&!M.over)label(f.lab,b.x,b.y+5,b.z);else f.lab.hidden=true});
 const lead=M.over||M.down||t<0?null:M.carry?aimAt:aim()&&hypot(p.x-BASE[M.team].x,p.z-BASE[M.team].z)>7?BASE[M.team]:M.team===0?SUP[0].find(q=>q.key===M.right):null;
 point(p,lead,time);
 if(tn>mapAt){mapAt=tn+80;const dots=[];for(const[id,m]of X.mates){const d=net().peers.get(id)?.d.p;if(d&&d[0]===M.id&&m.b.length)dots.push({x:m.x,z:m.z,team:d[1]?1:0})}
  minimap({bases:BASE,st:ST,hex:[TEAM[0].hex,TEAM[1].hex],goal:M.over?null:M.carry?aimAt:null,dots,me:{x:p.x,z:p.z,yaw:pl.yaw},t:time})}
 if(M.auto){const left=Math.ceil(-t/1000);if(left<=3){M.auto=false;briefClose()}else briefNote(`คุณคือ${stat().n} · เริ่มใน ${left} วินาที`)}
 SUP.forEach((pair,team)=>pair.forEach(q=>{q.g.visible=team===M.team;if(q.item){q.item.rotation.y=q.key[0]==='w'?atan2(cam.position.x-q.x,cam.position.z-q.z):time;q.item.position.y=.2+.08*sin(time*3+q.side)}if(q.g.visible&&!M.over)label(q.lab,q.x,q.y+1.8,q.z);else q.lab.hidden=true}));
 if(M.over){if(tn>M.overT){close();X.reopen()}return}
 const cd=$('cd');
 if(t<0){$('bsteps').hidden=true;const n=Math.ceil(-t/1000);$('rtm').textContent='เริ่มใน '+n;cd.hidden=n>3;if(n<=3&&M.cd!==n){M.cd=n;cd.textContent=n;cd.className='';void cd.offsetWidth;cd.className='pop';snd.tone(520,0,.16,.12,'triangle')}draw(0,gauge(0));return}
 if(!M.on){M.on=true;cd.hidden=false;cd.textContent='ลุย!';cd.className='';void cd.offsetWidth;cd.className='pop';setTimeout(()=>cd.hidden=true,800);snd.tone(1040,0,.4,.14,'triangle')}
 if(tn<M.dash){pl.v.x=sin(M.dir)*19;pl.v.z=cos(M.dir)*19}else if(tn<M.knock){pl.v.x=sin(M.dir)*M.force;pl.v.z=cos(M.dir)*M.force}
 if(M.down&&tn>M.down){M.down=0;M.hp=stat().hp;M.safe=tn+2000;send()}
 if(M.hp<stat().hp&&!M.down&&tn-M.hurt>8000){M.hp=stat().hp}
 let hint='คลิกซ้ายปา (J) · คลิกขวาพุ่งชน (K)';
 if(!M.down){
  if(!M.carry){const goal=aim();if(goal){if(M.team===0&&M.stock!==goal.k){M.stock=goal.k;stock()}
     for(const q of SUP[M.team])if(q.key&&tn>(M.nope||0)&&hypot(p.x-q.x,p.z-q.z)<1.4&&abs(p.y-q.y)<2){if(M.team===0&&q.key!==M.right){M.nope=tn+2500;M.stun=tn+1200;snd.tone(200,0,.25,.12,'triangle',130);toast(ITEMS[q.key].why||`${ITEMS[q.key].n} ไม่ได้ลง${BINS[wantBin()].n}`,4.5)}else{M.carry=q.key;M.prog=0;snd.gold();send()}break}
     hint=M.team?`หยิบถังควันที่ฐาน แล้วเอาไปคลุม${goal.n}`:goal.k===2?`หยิบขยะที่ต้องลง${BINS[wantBin()].n}ที่ฐาน`:goal.k===0?`ฟื้น${goal.n}: หยิบหลอดไฟที่ประหยัดกว่า`:`ฟื้น${goal.n}: หยิบของที่ดูดซับคาร์บอนได้`}else hint='ยึดครบทุกสถานีแล้ว เฝ้าไว้!'}
  else{const inRing=ST.find(s=>s.owner!==M.team&&hypot(p.x-s.x,p.z-s.z)<R),goal=M.team&&inRing?inRing:aim(),need=TEAM[M.team].hold;hint=goal?`เอา${ITEMS[M.carry].n}ไปที่${goal.n} แล้วยืนในวง`:'';
   if(goal&&hypot(p.x-goal.x,p.z-goal.z)<R&&tn>M.stun){M.prog+=dt;hint=`กำลังยึด${goal.n}… อยู่ในวงไว้`;if(M.prog>=need){const at=Math.round(t);M.cap=at*10+goal.k;M.carry=null;M.prog=0;record(at,goal.k,M.team,net().id);if(goal.k===2&&M.team===0){toast(`ถูกถัง! ${BINS[wantBin()].t} ลง${BINS[wantBin()].n}`,3)}wantN++;M.goal=null;M.stock=-1;send()}}else M.prog=max(0,M.prog-dt*2)}
  // สถานีขยะใช้ของคนละชนิดกับสถานีอื่น ถ้าเป้าหมายเปลี่ยนระหว่างถือ ให้หยิบใหม่
  if(M.carry&&M.team===0){const g=aim();if(g&&g.k!==M.stock){M.carry=null;toast('สถานีนั้นถูกยึดแล้ว ไปหยิบของใหม่',2.5);send()}}}
 else hint=`มึนอยู่ อีก ${Math.ceil((M.down-tn)/1000)} วินาที`;
 const g=gauge(min(t,DUR));const step=M.down?0:!M.carry?1:ST.some(s=>s.owner!==M.team&&hypot(p.x-s.x,p.z-s.z)<R)?3:2;[...$('bsteps').children].forEach((e,i)=>e.classList.toggle('on',i+1===step));$('bsteps').hidden=false;$('rtm').textContent=fmt(max(0,DUR-t));$('rh').textContent=hint;draw(M.carry?M.prog/TEAM[M.team].hold:0,g);
 if(g>=100)decide(2,tn);else if(t>=DUR)decide(1,tn)}
// ผู้เปิดห้องเป็นคนตัดสิน ถ้าผู้เปิดออกไปแล้วหรือเงียบ แต่ละเครื่องตัดสินเอง
function decide(res,tn){if(M.mine||!net().peers.has(M.owner))return end(res);M.wait??=tn+2500;if(tn>M.wait)end(res)}
function draw(prog,g){$('bg').style.width=g+'%';$('bgt').textContent=`คาร์บอน ${Math.round(g)}%`;$('bpips').replaceChildren(...ST.map(s=>{const e=el('span','',s.n);e.style.background=s.owner<0?'#173b2acc':TEAM[s.owner].hex;return e}));const H=stat().hp;$('bhp').textContent=M.down?'○'.repeat(H):'●'.repeat(M.hp)+'○'.repeat(H-M.hp);$('bprog').hidden=!prog;$('bprog').firstElementChild.style.width=min(100,prog*100)+'%'}
function end(res){if(M.over)return;briefClose();M.auto=false;M.over=res;M.overT=now()+14000;M.carry=null;held.clear();heldKey='';M.dash=M.knock=M.down=0;if(M.mine)net().set({r:[M.id,KIND,M.wall,DUR,M.flip,clock(),res]});
 const win=res===1?0:1,n={};X.swap(M.team);for(const e of M.events)n[e.id]=(n[e.id]||0)+1;
 $('rest').textContent=`${TEAM[win].n}ชนะ`;const L=peersIn().sort((a,b)=>(n[b.id]||0)-(n[a.id]||0));
 const li=L.slice(0,8).map(q=>{const e=el('li',q.id===net().id?'me':'');const dot=el('span','','●');dot.style.color=TEAM[q.d.p[1]?1:0].hex;e.append(dot,el('b','',X.nameOf(q)),el('em','',`ยึด ${n[q.id]||0} ครั้ง`));return e});
 const note=el('li','note','ในชีวิตจริง: ปลูกและรักษาต้นไม้ยืนต้น ใช้หลอด LED และแยกขยะให้ถูกถัง ช่วยลดคาร์บอนได้');$('resl').replaceChildren(...li,note);$('res').hidden=false;$('race').hidden=$('bt').hidden=$('cd').hidden=$('bside').hidden=true;
 if(win===M.team){snd.quest();burst(V3(pl.p.x,pl.p.y+2,pl.p.z),60,['#ffe28a','#c8ff7a','#fff'],5,.22)}else snd.tone(260,0,.5,.12,'triangle',150);
 }
function close(){if(!M)return;briefClose();FLAG.forEach(f=>f.lab.hidden=true);point(pl.p,null,0);const flip=M.flip;const mine=M.mine;M=null;last=flip;root.visible=false;w.garden.visible=true;held.clear();heldKey='';for(const s of shots)scene.remove(s.m);shots.length=0;for(const c of carries.values())scene.remove(c);carries.clear();
 ST.forEach(s=>s.lab.hidden=true);SUP.flat().forEach(q=>q.lab.hidden=true);$('race').hidden=$('bt').hidden=$('res').hidden=$('cd').hidden=$('bside').hidden=true;$('quest').hidden=false;document.body.classList.remove('battle');pad(false);if(mine&&net())net().set({r:null});X.scarves();X.hud()}
document.querySelectorAll('.brules').forEach(e=>e.onclick=()=>brief(-1,''));$('bq').onclick=()=>M&&brief(M.team,'');$('brx').onclick=briefClose;
if(matchMedia('(pointer:coarse)').matches){$('bthrow').onpointerdown=()=>fire(1);$('bdash').onpointerdown=()=>fire(2)}
const pad=on=>{$('bpad').hidden=!(on&&matchMedia('(pointer:coarse)').matches)};
return{rules:()=>brief(-1,''),start,hear,peer,incoming,frame,close,
 get on(){return!!M&&!M.over},get M(){return M},get ST(){return ST},get BASE(){return BASE},get SUP(){return SUP},
 next(){return M?1-M.flip:1-last},
 look:id=>{if(!M||!net())return null;if(id===net().id)return{team:M.team,char:M.char};const d=net().peers.get(id)?.d.p;return d&&d[0]===M.id?{team:d[1]?1:0,char:min(2,d[3]>>2)}:null},
 team:id=>{if(!M||!net())return-1;if(id===net().id)return M.team;const d=net().peers.get(id)?.d.p;return d&&d[0]===M.id?(d[1]?1:0):-1},
 frozen:()=>!!M&&!M.over&&(since()<0||!!M.down||now()<M.stun),
 speed:()=>M&&!M.over?(M.carry?stat().carry:1)*stat().speed:1,
 attack:fire,
 targets(){if(!M||M.over||M.down||since()<0)return[];const g=aim();if(M.carry)return g?[[V3(g.x,g.y,g.z),2]]:[];const b=BASE[M.team];return hypot(pl.p.x-b.x,pl.p.z-b.z)>7?[[V3(b.x,b.y,b.z),2]]:[]}}}
