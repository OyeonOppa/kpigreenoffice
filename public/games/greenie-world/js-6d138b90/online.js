// โหมดเล่นด้วยกันในห้อง PIN: ตัวเพื่อน ป้ายชื่อ อีโมต จุดแข่ง และมินิเกม
import * as T from 'three';
import {clone} from 'three/addons/utils/SkeletonUtils.js';
import {openRoom,openPublic,MAX} from './net.js';
import {clamp,lerp,smooth,rng,PLACE,height,patch} from './core.js';
import {leafGeo,circles,GLIDE_A} from './world.js';
import {NAMES,COLORS,EMOTES,GAMES,WASTE,BINS,ROOMTX} from './story.js';
import {makeBattle,KIND,SCARF} from './battle.js';
import {CHARS,setLook,animate,portraits,cleanName,encodeName,decodeName} from './chars.js';
const {PI,sin,cos,hypot,atan2,abs,min,max}=Math,TAU=PI*2,V3=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),$=i=>document.getElementById(i),now=()=>performance.now(),angd=(a,b)=>((b-a+PI)%TAU+TAU)%TAU-PI;
const ANIM=['Idle','Walk','Run','Jump','Fall','Glide','Swim','Happy','Wave','Action'],MOD=1e7,clock=()=>Date.now()%MOD;
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e};
export function makeOnline(X){                      // X = ของที่ยืมจาก game.js
const {scene,fxs,w,cam,pl,gl,body,hero,wing,snd,burst,halo,toast}=X,[tx,tz]=PLACE.tree,Py=w.GT.py;
const IDLE=window.__idle||300000;let lastAct=0,idleT=0,warned=false,lastEmo=0,moving=false,api_open=null,net=null,sent=0,lastS='',emoN=0,race=null,done=0,resT=0;const mates=new Map,look=X.store.get('greenie-world-look',{n:Math.random()*NAMES.length|0,c:Math.random()*COLORS.length|0});
look.n%=NAMES.length;look.c%=COLORS.length;look.name=cleanName(look.name);look.t=[0,1,2].includes(look.t)?look.t:2;look.k=[0,1,2].includes(look.k)?look.k:0;
// ---------- ผ้าพันคอ ----------
const scarfGeo=(()=>{const b=new w.Batch;b.add('plain',new T.TorusGeometry(.172,.037,9,26),w.m4(0,.0,.0,0,[1,.92,1],PI/2),'#fff');b.add('plain',w.box(.075,.17,.03,.014),w.m4(.085,-.075,.172,.25,1,-.16,.16),'#fff');b.add('plain',w.box(.07,.13,.03,.014),w.m4(.135,-.055,.15,.5,1,-.14,.42),'#eee');return b.merge('plain')})();
const scarfMat=COLORS.map(c=>patch(new T.MeshStandardMaterial({color:c.hex,roughness:.75,vertexColors:true,envMapIntensity:.2}),{}));
function scarf(root,c){const h=root.getObjectByName('head');let s=root.getObjectByName('scarf');if(!s){s=new T.Mesh(scarfGeo,scarfMat[0]);s.name='scarf';s.castShadow=true;s.frustumCulled=false;h.add(s)}s.material=typeof c==='string'?teamMat[c]:scarfMat[c%scarfMat.length];return s}
const teamMat=Object.fromEntries(SCARF.map(c=>[c,patch(new T.MeshStandardMaterial({color:c,roughness:.75,vertexColors:true,envMapIntensity:.2}),{})]));
const baseName=p=>(!net.pub&&decodeName(p.d.m))||NAMES[(p.d.n??0)%NAMES.length];
const nameOf=p=>{const n=baseName(p),same=[...net.peers.values()].filter(q=>baseName(q)===n).sort((a,b)=>a.t-b.t),i=same.indexOf(p);return i>0?n+' '+(i+1):n};
// ตัวละครที่จะแสดง: ระหว่างแข่งตามฝั่งจริง ก่อนแข่งตามที่เลือกไว้ โหมดออนไลน์เป็นกรีนนี่ปกติ
const lookFor=p=>{if(!net||net.pub)return null;const b=battle?.look(p.id);if(b)return b;const h=p.d.h;return h&&(h[0]===0||h[0]===1)?{team:h[0],char:Math.min(2,Math.max(0,h[1]|0))}:null};
let myFig=null;
// ---------- เพื่อนในห้อง ----------
class Mate{constructor(p){this.p=p;this.g=new T.Group;this.m=clone(body);this.m.rotation.set(0,0,0);this.m.visible=true;{const a=this.m.getObjectByName('acc');a&&a.parent.remove(a)}this.g.add(this.m);this.w=wing.clone();this.w.visible=false;this.g.add(this.w);scene.add(this.g);this.mix=new T.AnimationMixer(this.m);this.act={};for(const a of gl.animations)this.act[a.name]=this.mix.clipAction(a);this.b=[];this.off=1e12;this.cur='';this.x=0;this.y=0;this.z=0;this.yaw=0;this.sp=0;this.g.visible=false;
  this.tag=el('div','tag');this.nm=el('b');this.bb=el('i');this.tag.append(this.bb,this.nm);$('tags').append(this.tag);this.play('Idle');this.info();if(p.d.s)this.push(p.d.s)}
 info(){const Lk=lookFor(this.p),t=Lk?Lk.team:-1;this.fig=setLook(this.g,this.m,Lk);scarf(this.m,t<0?this.p.d.c??0:SCARF[t]);this.nm.textContent=nameOf(this.p)+(this.p.d.z?' (พักจอ)':'');this.nm.style.setProperty('--c',t<0?COLORS[(this.p.d.c??0)%COLORS.length].hex:SCARF[t])}
 play(n){if(this.cur===n||!this.act[n])return;const a=this.act[n];a.reset();a.setLoop(T.LoopRepeat,Infinity);a.fadeIn(.18).play();this.act[this.cur]?.fadeOut(.18);this.cur=n}
 push(s){if(s.length<7)return;const t=now(),d=t-s[6];if(abs(d-this.off)>4000)this.off=d;else this.off=min(this.off+1.5,d);const q={t:s[6]+this.off,x:clamp(s[0],-180,180),y:clamp(s[1],-12,120),z:clamp(s[2],-180,180),yaw:s[3],a:s[4]|0,w:s[5]|0},l=this.b.at(-1);if(l&&(q.t<=l.t||hypot(q.x-l.x,q.z-l.z,q.y-l.y)>16))this.b.length=0;this.b.push(q);if(this.b.length>14)this.b.shift()}
 step(dt){const B=this.b;if(!B.length)return;const t=now()-(net?.pub?360:250);while(B.length>2&&B[1].t<=t)B.shift();const a=B[0],c=B[1]??a,span=c.t-a.t,k=span>0?clamp((t-a.t)/span,0,1.35):1,X0=this.x,Z0=this.z;this.x=lerp(a.x,c.x,k);this.y=lerp(a.y,c.y,k);this.z=lerp(a.z,c.z,k);this.yaw=a.yaw+angd(a.yaw,c.yaw)*min(k,1);const v=dt>0?min(14,hypot(this.x-X0,this.z-Z0)/dt):0;this.sp=lerp(this.sp,v,1-Math.exp(-8*dt));
  const d=hypot(this.x-cam.position.x,this.z-cam.position.z);this.g.visible=d<130;this.d=d;if(!this.g.visible)return;this.g.position.set(this.x,this.y,this.z);this.g.rotation.y=this.yaw;const n=ANIM[c.a]||'Idle';this.play(n);const A=this.act[n];A.timeScale=n==='Run'?clamp(this.sp/7.4,.7,1.4):n==='Walk'?clamp(this.sp/2.1,.6,2.6):1;if(d<60||(this.sk=!this.sk))this.mix.update(d<60?dt:dt*2);animate(this.fig,dt,this.sp,c.a===3||c.a===4);const ws=this.w.scale.x,g=lerp(ws,c.w?1:.001,1-Math.exp(-14*dt));this.w.scale.setScalar(g);this.w.visible=g>.02}
 say(k){this.bb.textContent=EMOTES[k]?.t??'';this.bb.className='on';this.bt=now()+2600;const e=EMOTES[k];if(e?.a&&this.g.visible)burst(V3(this.x,this.y+2.3,this.z),8,['#ffe28a','#c8ff7a'],2,.12)}
 kill(){scene.remove(this.g);this.mix.stopAllAction();this.tag.remove()}}
const v0=V3();function label(e,x,y,z,far){v0.set(x,y,z).project(cam);const ok=v0.z<1&&abs(v0.x)<1.1&&abs(v0.y)<1.1&&hypot(x-cam.position.x,z-cam.position.z)<far;e.hidden=!ok;if(ok)e.style.transform=`translate(${((v0.x+1)/2*innerWidth).toFixed(1)}px,${((1-v0.y)/2*innerHeight).toFixed(1)}px)`}
const mine=el('div','tag me');mine.append(el('i'));$('tags').append(mine);let mineT=0;
// ---------- จุดแข่งในโลก ----------
const props=new T.Group;props.visible=false;scene.add(props);
const SPOT=[[-6.5,71.5],[-9.2,-16.4],[9.6,92.6]].map(([x,z],k)=>{const g=new T.Group,b=new w.Batch,c=['#ff8a5c','#6fc7e8','#ffd34d'][k];b.add('barkS',w.cyl(.13,.1,3.3,9),w.m4(0,1.6,0),'#d9bf9e');for(let q=0;q<3;q++)b.add('leaf',leafGeo(1.5-.25*q,.75,.35,.1,4,6),w.m4(0,3.05-q*.62,0,PI/2,1,.12),q%2?'#fff3dc':c);b.add('leaf',leafGeo(.6,.42,.6,-.1),w.m4(0,3.3,0,-.6,1,-.7),'#a6e06a');b.add('glow',new T.TorusGeometry(1.7,.07,6,40),w.m4(0,.1,0,0,1,PI/2),c);b.build(g,w.M);const y=height(x,z);g.position.set(x,y,z);props.add(g);return{x,z,y,k}});
// ---------- เส้นทาง ----------
const G=(x,z,y)=>({x,z,y:y??height(x,z)+1.7});
const RUN=[[4.6,66],[8,50],[8,15.6],[-7,-7],[3,3.5],[21,-4.5],[39,-26],[22,-5.5],[8,15.6],[8,50],[2,74]].map(a=>G(...a));
const A0=[tx+sin(GLIDE_A)*10,tz+cos(GLIDE_A)*10],FLY=[[A0[0]+5,A0[1]-5,Py+.2],[7,-46,Py-3.2],[21,-51,Py-6.6],[37,-43,Py-10],[52,-22,height(52,-22)+21.5],[43,-4,33],[29,22,28],[15,47,22.6],[2,73,12]].map(a=>G(...a));
const ringMesh=(r,cols,glow)=>{const g=new T.Group,b=new w.Batch,n=Math.round(r*10);for(let k=0;k<n;k++)b.add('glow',leafGeo(.78,.46,.4,-.1,3,5),new T.Matrix4().makeRotationZ(k/n*TAU).multiply(w.m4(r,0,0,0,1,-PI/2+.35)),cols[k%2]);b.add('glow',new T.TorusGeometry(r,.05,6,48),null,glow);b.build(g,w.M);scene.add(g);g.visible=false;return g};
const gNext=ringMesh(2.5,['#ffd95e','#a6e06a'],'#ffe9a0'),gAfter=ringMesh(2.5,['#fff3dc','#cfe8b0'],'#dfeecb'),flyG=FLY.map(()=>ringMesh(2.6,['#ffd95e','#7ec9e8'],'#ffe9a0'));
// ---------- ขยะและถัง ----------
const tl=new T.TextureLoader,wtex=WASTE.map(i=>{const t=tl.load(`tex/items/${i.f}.webp`);t.colorSpace=T.SRGBColorSpace;return t}),wmat=wtex.map(t=>patch(new T.MeshBasicMaterial({map:t,alphaTest:.35,side:T.DoubleSide}),{basic:1})),wgeo=new T.PlaneGeometry(1.25,1.25);
const bins=BINS.map((b,k)=>{const a=k*PI/2+PI/4*0,x=PLACE.village[0]+sin(a)*7.2,z=PLACE.village[1]+cos(a)*7.2,y=height(x,z),g=new T.Group,q=new w.Batch;q.add('glossy',w.cyl(.8,1,1.9,20),w.m4(0,.95,0),b.hex);q.add('glossy',w.cyl(1.08,1.04,.22,20),w.m4(0,1.98,0),b.hex,()=>.75);q.add('glossy',w.cyl(.36,.22,.2,14),w.m4(0,2.18,0),b.hex,()=>.75);for(const s of[-1,1]){q.add('glossy',w.sph(.2,14,10),w.m4(s*.28,1.3,.86),'#fff');q.add('glossy',w.sph(.1,10,8),w.m4(s*.28,1.3,1.03),'#241a16')}q.build(g,w.M);g.position.set(x,y,z);g.rotation.y=atan2(PLACE.village[0]-x,PLACE.village[1]-z);g.visible=false;scene.add(g);const t=el('div','btag',b.t);t.style.background=b.hex;t.style.color=k===1?'#3b2a00':'#fff';t.hidden=true;$('tags').append(t);return{x,z,y,g,t,k,c:{x,z,r:0,y0:-99,y1:y+2.1}}});bins.forEach(b=>circles.push(b.c));
let junk=[],carry=null;function clearJunk(){junk.forEach(j=>scene.remove(j.m));junk=[];carry=null;bins.forEach(b=>{b.g.visible=false;b.t.hidden=true;b.c.r=0})}
function layJunk(seed){clearJunk();const r=rng(seed),[cx,cz]=PLACE.village;for(let i=0,n=0;i<900&&n<34;i++){const a=r()*TAU,d=9.5+r()*17,x=cx+sin(a)*d,z=cz+cos(a)*d;if(height(x,z)<6||circles.some(c=>c.r>0&&hypot(c.x-x,c.z-z)<c.r+1.1)||junk.some(j=>hypot(j.x-x,j.z-z)<2.4))continue;const k=n%WASTE.length,m=new T.Mesh(wgeo,wmat[k]);m.frustumCulled=false;scene.add(m);junk.push({x,z,y:height(x,z)+.95,k,m,f:0});n++}bins.forEach(b=>{b.g.visible=true;b.c.r=1})}
// ---------- ศึกชิงเกาะ (ห้อง PIN) ----------
var battle=makeBattle({scene,w,cam,pl,cm:X.cm,snd,burst,toast,mates,nameOf,net:()=>net,place:X.place,face:X.face,hud:X.hud,act:(n,s)=>X.act(n,s,true),closeDialogs:X.closeDialogs,
 scarves(){if(!net)return;names();dress()},pick:()=>({team:look.t,char:look.k}),swap:t=>swap(t),reopen:()=>roster()});
function dress(){const L=net?lookFor(net.peers.get(net.id)):null;myFig=setLook(hero,body,L);const s=scarf(body,L?SCARF[L.team]:look.c);s.visible=!!net}
// ---------- การแข่ง ----------
const L=()=>(now()-race.go);const free=()=>!race;
function call(k,all){if(!net)return;if(race){toast('มีการแข่งอยู่แล้ว รอจบก่อนนะ');return}const wait=all?7000:12000,id=1+Math.random()*9e5|0;net.set({r:[id,k,(clock()+wait)%MOD,GAMES[k].sec*1000,all?1:0,clock()]});race={id,k,owner:net.id,go:now()+wait,d:GAMES[k].sec*1000,mine:true,n:0,fin:0,in:false};own=race.id;enter()}
let own=0,refresh=0;
function hear(p){const r=p.d.r;if(!r||r.length<6||p.id===net.id)return;if(r[1]===KIND){if(!net.pub&&r.length>6)battle.hear(p,r);return}const[id,k,a,d,all,h]=r;if(id===done||!GAMES[k])return;const left=((a-h+MOD*1.5)%MOD)-MOD/2,go=now()+left;if(race){if(race.id===id)race.go=min(race.go,go);else if(race.mine&&!race.on&&id<race.id&&net.peers.get(race.owner)){/* ชนกันพอดี: ให้หมายเลขน้อยกว่าเป็นหลัก */net.set({r:null});own=0;race=null}else return;if(race)return}if(left<1200)return;race={id,k,owner:p.id,go,d:clamp(d,2e4,18e4),n:0,fin:0,in:false};if(all)enter();else{snd.ring();const c=net.peers.get(p.id);$('invt').textContent=`${nameOf(c)} ชวนแข่ง${GAMES[k].name}`;$('inv').hidden=false}}
function enter(){if(!race||race.in)return;race.in=true;$('inv').hidden=true;X.closeDialogs();net.set({p:[race.id,0,0]});const all=[...net.peers.values()].sort((a,b)=>a.t-b.t),i=max(0,all.findIndex(p=>p.id===net.id)),k=race.k;if(k===0)X.place(-3+(i%5)*1.5,76+(i/5|0)*1.4,undefined,PI);else if(k===1){const a=GLIDE_A-.75+(i%6)*.3,r=3.2+(i/6|0)*.75;X.place(tx+sin(a)*r,tz+cos(a)*r,Py+.06,GLIDE_A)}else{const a=i/max(1,min(20,all.length))*TAU+.4;X.place(PLACE.village[0]+sin(a)*4.6,PLACE.village[1]+cos(a)*4.6,undefined,a);layJunk(race.id)}X.face();
 $('rn').textContent=GAMES[k].name;$('rh').textContent=GAMES[k].how;$('race').hidden=false;$('res').hidden=true;$('quest').hidden=true;X.hud()}
function score(n,fin=race.fin){race.n=n;race.fin=fin;net.set({p:[race.id,n,Math.round(fin)]})}
const players=()=>[...net.peers.values()].filter(p=>p.d.p?.[0]===race.id);
function order(){const k=race.k,v=p=>p.d.p;return players().sort((a,b)=>{const[,n,f]=v(a),[,m,g]=v(b);if(k===0)return(f||1e9)-(g||1e9)||m-n||a.t-b.t;if(k===1)return m-n||(f||1e9)-(g||1e9)||a.t-b.t;return m-n||f-g||a.t-b.t})}
const show=p=>{const[,n,f]=p.d.p,k=race.k;return k===2?n+' ชิ้น':k===0?(f?(f/1000).toFixed(1)+' วิ':n+'/'+RUN.length):n+'/'+FLY.length+(f?' · '+(f/1000).toFixed(1)+' วิ':'')};
let rankT=0;function ranks(){const o=order(),me=o.findIndex(p=>p.id===net.id),top=o.slice(0,5);if(me>4)top.push(o[me]);$('rank').replaceChildren(...top.map(p=>{const e=el('div',p.id===net.id?'me':'');e.append(el('span','',String(o.indexOf(p)+1)),el('b','',nameOf(p)),el('em','',show(p)));e.style.setProperty('--c',COLORS[(p.d.c??0)%COLORS.length].hex);return e}))}
function finish(){const o=order(),k=race.k;$('rest').textContent='จบเกม'+GAMES[k].name;$('resl').replaceChildren(...o.slice(0,10).map((p,i)=>{const e=el('li',p.id===net.id?'me':'');e.append(el('span','',String(i+1)),el('b','',nameOf(p)),el('em','',show(p)));e.style.setProperty('--c',COLORS[(p.d.c??0)%COLORS.length].hex);return e}));$('res').hidden=false;resT=now()+9000;const i=o.findIndex(p=>p.id===net.id);if(i>=0){snd.quest();if(i<3||o.length===1){emote(1,true);burst(V3(pl.p.x,pl.p.y+2,pl.p.z),50,['#ffe28a','#c8ff7a','#fff'],5,.2)}const r=o[i].d.p,B=X.store.get('greenie-world-best',{}),val=k===2?r[1]:k===0?-(r[2]||1e9):r[1]*1e6-(r[2]||999999);if(r[1]>0&&(B[k]===undefined||val>B[k])){B[k]=val;X.store.set('greenie-world-best',B);if(B[k]>-1e8)toast('สถิติใหม่ของคุณ')}}endRace()}
function endRace(){if(!race)return;done=race.id;if(own===race.id){own=0;net?.set({r:null})}race=null;$('race').hidden=$('inv').hidden=$('cd').hidden=true;$('quest').hidden=false;gNext.visible=gAfter.visible=false;flyG.forEach(g=>g.visible=false);clearJunk();X.hud()}
function raceStep(dt,time){if(!race)return;const t=L(),cdn=$('cd');if(race.mine&&now()>refresh){refresh=now()+1000;const r=net.peers.get(net.id).d.r;if(r)net.set({r:[...r.slice(0,5),clock()]})}
 if(!race.in){$('invn').textContent=max(0,Math.ceil(-t/1000));if(t>-1500){$('inv').hidden=true}if(t>race.d+1500||!net.peers.has(race.owner)&&t<0)endRace();return}
 const left=race.d-t;$('rtm').textContent=t<0?'เริ่มใน '+Math.ceil(-t/1000):fmt(max(0,left));if(now()>rankT){rankT=now()+350;ranks()}
 if(t<0){const n=Math.ceil(-t/1000);cdn.hidden=n>3;if(n<=3&&race.cd!==n){race.cd=n;cdn.textContent=n;cdn.className='';void cdn.offsetWidth;cdn.className='pop';snd.tone(520,0,.16,.12,'triangle')}}else if(!race.on){race.on=true;cdn.hidden=false;cdn.textContent='ไป!';cdn.className='';void cdn.offsetWidth;cdn.className='pop';setTimeout(()=>cdn.hidden=true,800);snd.tone(1040,0,.4,.14,'triangle')}
 const p=pl.p,k=race.k;
 if(k<2){const C=k?FLY:RUN;if(k===0){const a=C[race.n],b=C[race.n+1];gate(gNext,a,b??C[race.n-1],time,1);gate(gAfter,b,C[race.n+2]??a,time,.8);if(race.on&&!race.fin&&a&&hypot(p.x-a.x,p.z-a.z)<3.1&&abs(p.y-a.y)<5){burst(V3(a.x,a.y,a.z),26,['#ffe28a','#c8ff7a'],5,.17);snd.ring();const n=race.n+1;score(n,n===C.length?t:0);if(n===C.length){snd.quest();toast('ถึงเส้นชัยแล้ว รอเพื่อนๆ สักครู่')}}}
  else{race.hit??=C.map(()=>false);C.forEach((a,i)=>{const g=flyG[i],b=C[i+1]??C[i-1];gate(g,race.hit[i]?null:a,b,time,i===C.length-1?1.5:1);if(race.on&&!race.fin&&!race.hit[i]&&(i<C.length-1?hypot(p.x-a.x,p.y+.9-a.y,p.z-a.z)<2.9:hypot(p.x-a.x,p.z-a.z)<4.6&&p.y<a.y+5)){race.hit[i]=true;burst(V3(a.x,a.y,a.z),26,['#ffe28a','#9ad8f0'],5,.17);snd.ring();const n=race.n+1,end=i===C.length-1;score(n,end?t:0);if(end){snd.quest();toast('ถึงเส้นชัยแล้ว รอเพื่อนๆ สักครู่')}}})}}
 else junkStep(time,t);
 if(race.on){const P=players();if(left<=0||P.length&&P.every(q=>q.d.p[2]>0)&&k<2)finish()}}
const fmt=ms=>{const s=Math.ceil(ms/1000);return(s/60|0)+':'+String(s%60).padStart(2,'0')};
function gate(g,a,b,time,s){g.visible=!!a;if(!a)return;g.position.set(a.x,a.y,a.z);if(b)g.rotation.y=atan2(b.x-a.x,b.z-a.z);g.children.forEach(c=>c.rotation.z=time*.5);g.scale.setScalar(s*(1+.03*sin(time*4)))}
function junkStep(time,t){const p=pl.p;junk.forEach((j,i)=>{if(j===carry){j.m.position.set(p.x,p.y+2.75+.06*sin(time*5),p.z);j.m.scale.setScalar(.8)}else{j.m.visible=!j.off;j.m.position.set(j.x,j.y+.12*sin(time*2+i),j.z);j.m.scale.setScalar(1);if(race.on&&!carry&&!j.off&&time>j.f&&hypot(p.x-j.x,p.z-j.z)<1.35&&abs(p.y-j.y)<2){carry=j;snd.gold();$('rh').textContent=`ถือ${WASTE[j.k].n}อยู่ เอาไปทิ้งให้ถูกถัง`}}j.m.rotation.y=atan2(cam.position.x-j.m.position.x,cam.position.z-j.m.position.z)});
 bins.forEach(b=>{label(b.t,b.x,b.y+3.1,b.z,70);if(race.on&&carry&&hypot(p.x-b.x,p.z-b.z)<2.1){const it=WASTE[carry.k];if(it.b===b.k){carry.off=true;carry.m.visible=false;burst(V3(b.x,b.y+2.3,b.z),24,['#c8ff7a','#fff'],4,.16);snd.seed();score(race.n+1,t);$('rh').textContent='ถูกต้อง เก็บชิ้นต่อไปเลย'}else{carry.f=time+1.2;snd.tone(200,0,.25,.12,'triangle',130);toast(`${it.n} ต้องลง${BINS[it.b].n}`,2.4);$('rh').textContent=`${it.n} ต้องลง${BINS[it.b].n}`}carry=null}})}
// ---------- อีโมต ----------
function emote(k,quiet){const e=EMOTES[k];if(!net||!e)return;if(net.pub&&!quiet){if(now()-lastEmo<1500)return;lastEmo=now()}emoN=(net.peers.get(net.id)?.d.e?.[0]??emoN)+1;net.set({e:[emoN,k]});mine.firstChild.textContent=e.t;mine.firstChild.className='on';mineT=now()+2600;if(e.a&&pl.ground&&!pl.swim&&!(race?.on&&!quiet))X.act(e.a,1.15);snd.blip(1.5)}
$('emo').replaceChildren(...EMOTES.map((e,i)=>{const b=el('button');b.type='button';b.append(el('kbd','',String(i+1)),document.createTextNode(e.t));b.onclick=()=>emote(i);return b}));
// ---------- หน้าต่างห้อง ----------
const pick=()=>{$('nmv').textContent='Greenie '+NAMES[look.n];$('nmin').value=look.name;$('nmin').placeholder=NAMES[look.n];$('cols').replaceChildren(...COLORS.map((c,i)=>{const b=el('button');b.type='button';b.style.background=c.hex;b.setAttribute('aria-label','ผ้าพันคอสี'+c.n);b.setAttribute('aria-pressed',i===look.c);b.onclick=()=>{look.c=i;keep()};return b}))},keep=()=>{X.store.set('greenie-world-look',look);pick();if(net){net.set({n:look.n,c:look.c});scarf(body,look.c)}};
$('rer').onclick=()=>{look.n=(look.n+1+Math.random()*(NAMES.length-1)|0)%NAMES.length;keep()};
const err=t=>{$('rerr').textContent=t;$('rerr').hidden=!t};let busy=false;
const rename=(input,show)=>{const v=input.value.trim(),c=cleanName(v);if(v&&!c){show('ชื่อนี้ใช้ไม่ได้ ใช้ไทยหรืออังกฤษไม่เกิน 12 ตัว ตัวเลขไม่เกิน 3 ตัว และไม่ใช้คำหยาบ');return false}look.name=c;X.store.set('greenie-world-look',look);show('');if(net&&!net.pub){net.set({m:encodeName(c)});names()}return true};
$('nmin').onchange=()=>rename($('nmin'),err);$('nm2').onchange=()=>rename($('nm2'),t=>{$('nmerr').textContent=t;$('nmerr').hidden=!t});$('nm2').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();$('nm2').blur()}};
async function go(pin){if(busy)return;if(!rename($('nmin'),err))return;busy=true;err('');const b=pin?$('jgo'):$('mk'),o=b.textContent;b.textContent=pin?'กำลังเข้าห้อง…':'กำลังสร้างห้อง…';try{const s=await openRoom(pin);enterRoom(s)}catch(e){err(ROOMTX[e.code]??ROOMTX.offline)}busy=false;b.textContent=o}
$('mk').onclick=()=>go();$('jf').onsubmit=e=>{e.preventDefault();const p=$('pin').value.replace(/\D/g,'');if(p.length!==6)return err('PIN มี 6 หลัก ลองดูอีกครั้ง');go(p)};$('pin').oninput=e=>{e.target.value=e.target.value.replace(/\D/g,'').slice(0,6);err('')};$('rclose').onclick=()=>$('rm').close();
const openRm=pub=>{pick();err('');$('rm').classList.toggle('pub',pub);$('rmh').textContent=pub?'โหมดออนไลน์':'โหมดศึกชิงเกาะ';$('rms').textContent=pub?'เจอกับทุกคนที่เข้ามาตอนนี้ ไม่ต้องใช้ PIN':'แบ่งสองฝั่ง แย่งกันยึดสถานี ห้องละไม่เกิน 20 คน คนเปิดห้องเป็นคนกดเริ่ม';$('rm').showModal()};
$('tfr').onclick=()=>openRm(false);$('topen').onclick=()=>openRm(true);
$('pubgo').onclick=async()=>{if(busy)return;busy=true;err('');const b=$('pubgo'),o=b.textContent;b.textContent='กำลังเข้าออนไลน์…';try{enterRoom(await openPublic())}catch(e){err(e.code==='full'?ROOMTX.pubfull:ROOMTX[e.code]??ROOMTX.offline)}busy=false;b.textContent=o};
function enterRoom(s){net=s;done=0;race=null;own=0;lastS='';s.onJoin=p=>{if(p.me)return;const m=new Mate(p);mates.set(p.id,m);names();if(X.time()-t0>3){toast(nameOf(p)+' เข้ามาแล้ว',2);snd.gold()}hear(p);X.hud()};s.onUpdate=(p,d)=>{const m=mates.get(p.id);if(!m)return;if(d.s)m.push(d.s);if(d.n!==undefined||d.c!==undefined||d.z!==undefined||d.m!==undefined||d.h!==undefined)names();if(d.p)battle.peer(p);if(d.e&&m.e!==d.e[0]){if(m.e!==undefined||X.time()-t0>3){if(d.e[1]>=1e5){if(!s.pub)battle.incoming(p,d.e[1],p.d.s)}else m.say(d.e[1])}m.e=d.e[0]}if(d.r)hear(p);if(d.r===null&&race&&race.owner===p.id&&L()<0)endRace()};
 s.onLeave=p=>{const m=mates.get(p.id);if(m){toast(nameOf({...p})+' ออกจากห้องแล้ว',2);m.kill();mates.delete(p.id)}names();X.hud()};s.onDrop=()=>toast('สัญญาณหลุด กำลังต่อใหม่…',4);s.onEnd=w=>{leave(true);toast(ROOMTX[w]??ROOMTX.lost,5)};
 const t0=X.time();$('rm').close();X.enter();scarf(body,look.c).visible=true;props.visible=!!s.pub;$('brl').hidden=!!s.pub;$('tags').hidden=$('emo').hidden=false;if(!s.pub){look.t=2;step='side';sig=''}s.set({n:look.n,c:look.c,z:0,...(s.pub?{}:{m:encodeName(look.name),h:[look.t,look.k]})});for(const p of s.peers.values())if(!p.me&&!mates.has(p.id)){mates.set(p.id,new Mate(p));if(p.d.e)mates.get(p.id).e=p.d.e[0]}names();dress();clearInterval(idleT);if(s.pub){lastAct=now();warned=false;toast('เข้าโหมดออนไลน์แล้ว กด Tab ดูว่ามีใครอยู่บ้าง',4);idleT=setInterval(()=>{const d=now()-lastAct;if(d>IDLE){leave();toast(ROOMTX.idle,8)}else if(d>IDLE*.8){if(!warned){warned=true;toast('ยังเล่นอยู่ไหม ขยับสักหน่อย ไม่งั้นจะถูกพาออกจากโหมดออนไลน์',6)}}else warned=false},Math.min(5000,IDLE/10))}const n=s.peers.size-1;X.place(PLACE.village[0]+3+(n%4)*1.2,94+(n/4|0)*1.2,undefined,PI);X.face();X.hud(1);if(!s.pub)roster();else if(s.isHost)roster();if(!s.isHost)for(const p of s.peers.values())hear(p)}
const names=()=>{for(const m of mates.values())m.info();if($('rl').open)list()};
let art=null,step='side',sig='';
const SIDE=[['ฝั่งกรีนนี่','ฟื้นสถานีให้กลับมาเขียว'],['ก๊วนคาร์บอน','เอาควันไปคลุมสถานี']];
function choose(t,k){look.t=t;if(k!==undefined)look.k=k;X.store.set('greenie-world-look',look);net.set({h:[look.t,look.k]});dress();names()}
const count=t=>[...net.peers.values()].filter(p=>p.id!==net.id&&p.d.h?.[0]===t).length,full=t=>count(t)>=Math.ceil(net.size/2);
function go2(s){step=s;sig='';list()}
const btn=(cls,text,fn)=>{const b=el('button',cls,text);b.type='button';b.onclick=fn;return b};
const img=(src,cls)=>{const e=el('img',cls);e.src=src;e.alt='';return e};
function pickSide(t){choose(t);go2('char')}
function sideStep(){const g=el('div','sides');for(const t of[0,1]){const f=full(t),b=btn('sidecard s'+t,undefined,()=>pickSide(t));b.disabled=f;
  const faces=el('span','faces');faces.append(...art[t].map(a=>img(a.close)));b.append(faces,el('b','',SIDE[t][0]),el('small','',SIDE[t][1]),el('em','',f?'เต็มแล้ว':`มี ${count(t)} คน`));g.append(b)}
 return[el('h3','step','เลือกฝั่ง'),g,btn('alt wide','สุ่มฝั่งให้',()=>{const a=count(0),b=count(1);pickSide(a<b?0:b<a?1:Math.random()*2|0)})]}
function charStep(){const t=look.t,g=el('div','chars');
 CHARS[t].forEach((c,k)=>{const d=el('div','char s'+t+(look.k===k?' last':'')),pic=el('div','pic');pic.append(img(art[t][k].close,'near'),img(art[t][k].full,'far'));
  pic.onclick=()=>{const on=d.classList.contains('full');for(const x of g.children)x.classList.remove('full');d.classList.toggle('full',!on)};
  const info=el('div','info');info.append(el('b','',c.n),el('small','',c.skill),btn('go','เลือกตัวนี้',()=>{choose(t,k);go2('wait')}));d.append(pic,info);g.append(d)});
 const h=el('div','stephd');h.append(el('h3','',`${SIDE[t][0]}: เลือกตัวละคร`),btn('alt','เปลี่ยนฝั่ง',()=>go2('side')));
 return[h,g,el('p','sub hint','ชี้หรือแตะที่รูปเพื่อดูเต็มตัว')]}
function waitStep(){const t=look.t<2?look.t:0,c=CHARS[t][look.k],me=el('div','mychar s'+t),txt=el('div');
 txt.append(el('small','',SIDE[t][0]),el('b','',c.n),el('small','',c.skill));const row=el('div','row');row.append(btn('alt','เปลี่ยนตัว',()=>go2('char')),btn('alt','เปลี่ยนฝั่ง',()=>go2('side')));txt.append(row);
 me.append(img(art[t][look.k].full),txt);return[me]}
function lobby(){const on=!net.pub;$('rl').classList.toggle('pin',on);$('sel').hidden=!on;$('hostg').hidden=!(on&&step==='wait'&&net.isHost);$('wait').hidden=!(on&&step==='wait'&&!net.isHost);if(!on)return;
 art??=portraits(body,b=>scarf(b,SCARF[0]));
 if(step!=='side'&&look.t>1)step='side';
 $('nm2').parentElement.hidden=step==='char';
 const key=[step,look.t,look.k,count(0),count(1),net.size].join();if(key===sig)return;sig=key;   // ไม่วาดใหม่ถ้าไม่มีอะไรเปลี่ยน การ์ดที่กำลังดูจะได้ไม่เด้ง
 $('pane').replaceChildren(...(step==='side'?sideStep():step==='char'?charStep():waitStep()))}
// จบรอบแล้วสลับฝั่งให้ทุกคน และกลับมาเลือกตัวใหม่
function swap(team){choose(1-team);step='char';sig='';toast(`รอบหน้าคุณอยู่${SIDE[1-team][0]}`,4)}
function list(){$('rpin').textContent=net.pub?'โหมดออนไลน์':net.pin;$('rpin').style.cssText=net.pub?'letter-spacing:0;font-size:26px':'';$('rpl').hidden=$('copy').hidden=!!net.pub;const h=net.host();$('rcount').textContent=`${net.size} จาก ${MAX} คน`;$('people').replaceChildren(...[...net.peers.values()].sort((a,b)=>a.t-b.t).map(p=>{const e=el('li');const Lk=lookFor(p);e.style.setProperty('--c',Lk?SCARF[Lk.team]:net.pub?COLORS[(p.d.c??0)%COLORS.length].hex:'#9aa89f');e.append(el('b','',nameOf(p)),el('small','',[Lk?CHARS[Lk.team][Lk.char].n:net.pub?'':'สุ่มฝั่ง',p.me?'คุณ':'',p.id===h?'เจ้าของห้อง':'',p.d.z?'พักจอ':''].filter(Boolean).join(' · ')));if(net.isHost&&!p.me){const b=el('button','alt','เอาออก');b.type='button';let sure=0;b.onclick=()=>{if(!sure){sure=1;b.textContent='ยืนยัน';setTimeout(()=>{sure=0;b.textContent='เอาออก'},2500);return}net.kick(p.id)};e.append(b)}return e}));lobby()}
{const b=el('button','go','เริ่มศึกชิงเกาะ');b.type='button';b.id='bstart';b.onclick=()=>{$('rl').close();battle.start(battle.next())};$('gb').replaceChildren(b)}
function roster(){if(!net)return;if(!net.pub){$('nm2').value=look.name;$('nm2').placeholder=NAMES[look.n];$('nmerr').hidden=true}list();$('rl').showModal();document.exitPointerLock?.()}$('rlc').onclick=()=>$('rl').close();$('ppl').onclick=roster;
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText(net.pin);$('copy').textContent='คัดลอกแล้ว'}catch{$('copy').textContent='คัดลอกไม่ได้ จดไว้แทนนะ'}setTimeout(()=>$('copy').textContent='คัดลอก PIN',1800)};
$('bye').onclick=()=>{$('rl').close();leave()};$('invy').onclick=()=>enter();
function leave(ended){if(!net)return;clearInterval(idleT);$('rl').close();battle.close();endRace();const s=net;net=null;if(!ended)s.leave();for(const m of mates.values())m.kill();mates.clear();props.visible=false;myFig=setLook(hero,body,null);$('tags').hidden=$('emo').hidden=$('res').hidden=true;const sc=body.getObjectByName('scarf');if(sc)sc.visible=false;X.exit()}
for(const ev of['keydown','mousedown','mousemove','touchstart'])addEventListener(ev,()=>lastAct=now(),{passive:true});
addEventListener('pagehide',()=>net?.leave());document.addEventListener('visibilitychange',()=>net?.set({z:document.hidden?1:0}));
{const h=location.hash.slice(1);if(/^\d{6}$/.test(h)){$('pin').value=h;api_open=()=>$('tfr').click()}}
// ---------- ทุกเฟรม ----------
function frame(dt,time){if(!net)return;const t=now();if(t-sent>(net.pub?250:165)){const p=pl.p,s=[+p.x.toFixed(2),+p.y.toFixed(2),+p.z.toFixed(2),+(((pl.yaw%TAU)+TAU)%TAU).toFixed(2),max(0,ANIM.indexOf(X.anim())),pl.glide?1:0],k=s.join();if(k!==lastS)lastAct=t;if(k!==lastS||moving){moving=k!==lastS;lastS=k;sent=t;s.push(clock());net.set({s})}}
 for(const m of mates.values()){m.step(dt);if(m.bt&&t>m.bt){m.bt=0;m.bb.className=''}if(m.b.length)label(m.tag,m.x,m.y+(m.w.visible?3.1:2.25),m.z,m.bt?70:mates.size>8?20:42);else m.tag.hidden=true}
 if(mineT){label(mine,pl.p.x,pl.p.y+2.35,pl.p.z,90);if(t>mineT){mineT=0;mine.firstChild.className=''}}else mine.hidden=true;
 for(const s of SPOT)halo(v0.set(s.x,s.y+3.6,s.z).clone(),.9,'#ffe28a',.35);if(resT&&t>resT){resT=0;$('res').hidden=true}animate(myFig,dt,Math.hypot(pl.v.x,pl.v.z),!pl.ground&&!pl.swim);raceStep(dt,time);battle.frame(dt,time)}
return{frame,leave,emote,roster,call,enter,get net(){return net},get race(){return race},mates,look,RUN,FLY,get junk(){return junk},bins,SPOT,WASTE,get carry(){return carry},
 boot(){api_open?.()},battle,frozen:()=>!!race?.in&&!race.on||battle.frozen(),speed:()=>battle.speed(),
 mouse(btn){if(!net||!battle.on)return false;battle.attack(btn===2?2:1);return true},
 card:()=>race?.in?[GAMES[race.k].name,GAMES[race.k].how]:[net.pub?'โหมดออนไลน์':`ห้อง ${net.pin}`,net.pub?`อยู่ด้วยกัน ${net.size} คน เดินไปที่เสาธงใบไม้เพื่อเริ่มแข่ง`:`อยู่ด้วยกัน ${net.size} คน ${net.isHost?'กด Tab แล้วเริ่มศึกชิงเกาะ':'รอคนเปิดห้องเริ่มศึก'}`],
 near(add){if(race||!net.pub)return;for(const s of SPOT)add(s.x,s.z,s.y,2.6,'ชวนเพื่อนแข่ง'+GAMES[s.k].name,()=>call(s.k,false))},
 targets(){if(battle.on)return battle.targets();if(!race?.in){return[]}if(race.k===0&&RUN[race.n]&&!race.fin){const a=RUN[race.n];return[[V3(a.x,a.y,a.z),0]]}if(race.k===1&&!race.fin&&race.hit){const i=race.hit.indexOf(false,race.hit.lastIndexOf(true)+1);const a=FLY[i<0?FLY.length-1:i];return[[V3(a.x,a.y,a.z),0]]}return[]},
 key(c){if(!net)return false;if(battle.on&&(c==='KeyJ'||c==='KeyK')){battle.attack(c==='KeyK'?2:1);return true}const m=/^Digit([1-6])$/.exec(c);if(m){emote(+m[1]-1);return true}if(c==='KeyJ'&&race&&!race.in&&!$('inv').hidden){enter();return true}if(c==='Tab'){roster();return true}return false}}}
