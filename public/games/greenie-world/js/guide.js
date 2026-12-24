// เต็มจอ คัทซีนเปิดเรื่อง สอนเล่น และหน้าวิธีเล่น
import * as T from 'three';
import {PLACE,height} from './core.js';
const {sin,cos,hypot,min,PI}=Math,V=(x,y,z)=>new T.Vector3(x,y,z),$=i=>document.getElementById(i),sm=k=>k*k*(3-2*k),mix=(a,b,k)=>a+(b-a)*k;
export function makeGuide(X){                  // X = ของที่ยืมจาก game.js
const {cam,pl,cm,touch}=X;
// ---------- เต็มจอ ----------
const root=document.documentElement,canFull=!!(document.fullscreenEnabled&&root.requestFullscreen),fbtns=['tfull','hfull','mfull'].map($);
const isFull=()=>!!document.fullscreenElement;
const full=()=>{if(!canFull)return;const p=isFull()?document.exitFullscreen():root.requestFullscreen();p?.catch?.(()=>X.toast('เบราว์เซอร์ไม่ยอมให้เต็มจอ ลองกด F11'))};
const label=()=>{const on=isFull();$('tfull').textContent=$('mfull').textContent=on?'ออกจากเต็มจอ':'เต็มจอ';$('hfull').setAttribute('aria-label',on?'ออกจากเต็มจอ':'เต็มจอ')};
if(canFull){fbtns.forEach(b=>b.onclick=e=>{e.currentTarget.blur();full()});document.addEventListener('fullscreenchange',label)}else{fbtns.forEach(b=>b.hidden=true);$('rfull').hidden=true;$('kfull').hidden=true}
addEventListener('keydown',e=>{if(e.code==='KeyF'&&!e.repeat&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!e.target.closest?.('input'))full()});
// ---------- คัทซีนเปิดเรื่อง ----------
const [vx,vz]=PLACE.village,[cx,cz]=PLACE.clear,[tx,tz]=PLACE.tree;
// cam/look = [เริ่ม, จบ] ของแต่ละช็อต, foc = จุดที่ให้เงาและหญ้าชัด
const SHOTS=[
 {d:6,text:'เกาะเล็กๆ แห่งนี้ เคยเขียวชอุ่มไปทั้งเกาะ',foc:()=>V(0,8,30),cam:()=>[V(-78,52,150),V(-46,46,158)],look:()=>[V(0,4,10),V(0,4,0)]},
 {d:6,text:'แต่เมื่อป่าทางเหนือถูกตัด ควันคาร์บอนก็ลอยมาค้างอยู่ ไม่ไปไหน',foc:()=>V(cx,height(cx,cz),cz),cam:()=>[V(cx-36,96,cz+70),V(cx-22,80,cz+52)],look:()=>[V(cx-28,0,cz-20),V(cx-14,0,cz-12)]},
 {d:6,text:'ลุงตอ จุก และป้าเฟิร์น อยากได้ป่าคืน แต่ต้องมีคนช่วยตามหาเมล็ดพันธุ์',foc:()=>V(vx,height(vx,vz),vz),cam:()=>[V(vx+22,height(vx,vz)+13,vz+24),V(vx+12,height(vx,vz)+7,vz+17)],look:()=>[V(vx,height(vx,vz)+1,vz),V(vx,height(vx,vz)+1,vz-3)]},
 {d:6,text:'เล่ากันว่าบนไม้ใหญ่กลางเกาะ มีใบไม้วิเศษที่พาร่อนไปบนฟ้าได้',foc:()=>V(tx,height(tx,tz),tz),cam:()=>[V(tx+46,height(tx,tz)+30,tz+74),V(tx+30,height(tx,tz)+44,tz+58)],look:()=>[V(tx,height(tx,tz)+15,tz),V(tx,height(tx,tz)+25,tz)]},
 {d:6.5,text:'ภารกิจของ Greenie: หาเมล็ดพันธุ์ 6 เมล็ด แล้วปลูกป่ากลับคืนมา เริ่มจากไปคุยกับลุงตอ',wave:1,foc:()=>pl.p.clone(),cam:()=>{const p=pl.p,f=V(sin(pl.yaw),0,cos(pl.yaw));return[p.clone().addScaledVector(f,6.2).add(V(1.2,2.2,0)),p.clone().addScaledVector(f,4).add(V(.5,1.5,0))]},look:()=>[pl.p.clone().add(V(0,.8,0)),pl.p.clone().add(V(0,.9,0))]}];
let I=null;
function shot(i){if(i>=SHOTS.length)return end();const s=SHOTS[i],c=s.cam(),l=s.look();I={i,s,c,l,at:performance.now()};const cut=cm.cut={t:0,foc:s.foc(),fn(t){const k=sm(min(1,t/(s.d+1)));cam.position.lerpVectors(c[0],c[1],k);cam.position.y=Math.max(cam.position.y,height(cam.position.x,cam.position.z)+1.2);cam.lookAt(l[0].clone().lerp(l[1],k));if(t>s.d&&cm.cut===cut)shot(i+1)}};cam.fov=cm.fov=56;cam.updateProjectionMatrix();cut.fn(0);X.snapMood();
 const e=$('cine-t');e.textContent=s.text;e.className='';void e.offsetWidth;e.className='in';$('cine-n').textContent=i===SHOTS.length-1?'เริ่มเล่น':'ต่อไป';if(s.wave)X.wave()}
function intro(){X.setMode('cut');$('cine').hidden=false;$('keys').hidden=true;$('tut').hidden=true;X.hud();shot(0)}
function end(){if(!I)return;I=null;cm.cut=null;$('cine').hidden=true;X.follow();X.setMode('play');X.hud(1);X.lockPtr();tutorial()}
const next=()=>{if(I&&performance.now()-I.at>350)shot(I.i+1)};
$('cine').onclick=next;$('cine-n').onclick=e=>{e.stopPropagation();next()};$('cine-x').onclick=e=>{e.stopPropagation();end()};
// ---------- สอนเล่น ----------
let U=null;
const STEPS=[
 {t:'ลองเดินดู',d:touch?'ลากนิ้วบนครึ่งซ้ายของจอ':'กดปุ่ม W A S D หรือปุ่มลูกศร',done:u=>u.walk>5},
 {t:'หมุนกล้อง',d:touch?'ลากนิ้วบนครึ่งขวาของจอ':'คลิกที่จอ 1 ครั้ง แล้วขยับเมาส์ (เลื่อนลูกกลิ้งเพื่อซูม)',done:u=>u.look>1.6},
 {t:'กระโดด',d:touch?'กดปุ่ม "กระโดด" มุมขวาล่าง':'กด Space',done:u=>u.jump},
 ...(touch?[]:[{t:'วิ่งให้เร็วขึ้น',d:'กด Shift ค้างไว้ขณะเดิน',done:u=>u.run>.8}]),
 {t:'ไปคุยกับลุงตอ',d:touch?'เดินตามหมุดสีเหลือง แล้วแตะป้ายคุย':'เดินตามหมุดสีเหลือง พอเห็นปุ่ม E ให้กด E',done:()=>X.S().st>0,last:1}];
function show(){const s=STEPS[U.i];$('tut-n').textContent=`สอนเล่น ${U.i+1}/${STEPS.length}`;$('tut-t').textContent=s.t;$('tut-d').textContent=s.d;$('tut').classList.remove('ok')}
function tutorial(){const S=X.S();if(S.tut||S.st>0)return stop();U={i:0,walk:0,look:0,jump:false,run:0,ok:0,p:pl.p.clone()};$('keys').hidden=true;show()}
function stop(){U=null;$('tut').hidden=true}
function finish(msg){X.S().tut=true;X.save();stop();X.toast(msg,5)}
const skip=()=>{if(U)finish('ข้ามการสอนแล้ว ดูวิธีเล่นได้ในเมนู')};
$('tut-x').onclick=skip;if(touch){$('tut-x').textContent='ข้ามการสอน';$('cine-x').textContent='ข้าม'}addEventListener('keydown',e=>{if(e.code==='KeyQ'&&U&&X.mode()==='play'&&!e.repeat)skip()});
function tick(dt,talking,running){if(!U)return;$('tut').hidden=X.mode()!=='play'||talking;if($('tut').hidden)return;const d=hypot(pl.p.x-U.p.x,pl.p.z-U.p.z);U.p.copy(pl.p);
 if(X.S().st>0)return finish('เยี่ยมมาก ต่อไปดูภารกิจที่มุมซ้ายบน แล้วตามหมุดสีเหลือง');
 if(U.ok>0){if((U.ok-=dt)<=0){U.i++;show()}return}
 const s=STEPS[U.i];if(d<2)U.walk+=d;if(!pl.ground&&!pl.swim&&pl.v.y>3)U.jump=true;if(running&&hypot(pl.v.x,pl.v.z)>4)U.run+=dt;
 if(!s.last&&s.done(U)){U.ok=.9;$('tut').classList.add('ok');X.snd.blip(1.8)}}
const looked=(dx,dy)=>{if(U&&STEPS[U.i].t==='หมุนกล้อง')U.look+=(Math.abs(dx)+Math.abs(dy))*.0024};
// ---------- วิธีเล่น ----------
$('how').onclick=()=>$('help').showModal();$('hclose').onclick=()=>$('help').close();if(touch)$('hkeys').hidden=true;
return{intro,next,end,tick,looked,stop,tutorial,get playing(){return!!I}}}
