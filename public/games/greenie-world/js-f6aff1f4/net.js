// การเชื่อมต่อห้อง: ใช้โค้ดเกมเดียวกันทั้งบนหน้าทดลองและบนเว็บจริง
//   - เว็บจริง: WebSocket ไปที่เซิร์ฟเวอร์ greenie-world (ตั้ง window.GREENIE_WORLD_API)
//   - หน้าทดลอง: ช่องทางห้องของหน้าเพจเอง (claude.use('room'))
// ทุกอย่างที่ส่งเป็นตัวเลขล้วน จึงไม่มีทางมีข้อความหรือชื่อที่พิมพ์เองหลุดเข้ามา
export const MAX=20;
const fin=v=>typeof v==='number'&&Number.isFinite(v),arr=(v,n)=>Array.isArray(v)&&v.length<=n&&v.every(fin)?v:null;
/** กรองข้อมูลจากคนอื่นก่อนใช้ทุกครั้ง */
function clean(p){const o={};if(!p||typeof p!=='object')return o;if(fin(p.n))o.n=Math.abs(p.n|0)%1000;if(fin(p.c))o.c=Math.abs(p.c|0)%16;if(p.z!==undefined)o.z=p.z?1:0;for(const[k,n]of[['s',8],['e',2],['p',4]]){const a=arr(p[k],n);if(a)o[k]=a}{const h=arr(p.h,2);if(h)o.h=h;const m=arr(p.m,12);if(m)o.m=m}if(p.r===null)o.r=null;else{const a=arr(p.r,7);if(a)o.r=a}if(fin(p.t))o.t=p.t;if(Array.isArray(p.k))o.k=p.k.filter(x=>typeof x==='string').slice(0,40);return o}
class Session{
 constructor(pin){this.pin=pin;this.id='';this.peers=new Map;this.over=null}
 get size(){return this.peers.size}
 /** เจ้าของห้อง = คนที่อยู่ในห้องมานานสุด */
 host(){if(this.pub)return;let h=null;for(const p of this.peers.values())if(p.t&&(!h||p.t<h.t||p.t===h.t&&p.id<h.id))h=p;return h?.id}
 get isHost(){return this.host()===this.id}
 put(id,patch,t){let p=this.peers.get(id);const nw=!p;if(nw)this.peers.set(id,p={id,me:id===this.id,t:0,d:{}});if(t)p.t=t;let ch=patch;if(!nw&&id!==this.id){ch={};for(const k in patch)if(JSON.stringify(patch[k])!==JSON.stringify(p.d[k]))ch[k]=patch[k]}if(id!==this.id||nw)Object.assign(p.d,patch);if(nw)this.onJoin?.(p);else if(id!==this.id&&Object.keys(ch).length)this.onUpdate?.(p,ch);return p}
 del(id){const p=this.peers.get(id);if(!p)return;this.peers.delete(id);this.onLeave?.(p)}
 end(why){if(this.over)return;this.over=why;this.onEnd?.(why)}
}
const fail=(code)=>Object.assign(new Error(code),{code});
// ---------- เว็บจริง ----------
class Socket extends Session{
 static async open(api,pin,create,pub){if(create){const r=await fetch(api+'/world/room',{method:'POST'}).catch(()=>null);if(!r?.ok)throw fail('offline');pin=(await r.json()).pin}const s=new Socket(pin);s.api=api;s.pub=pub;await s.dial();return s}
 dial(){return new Promise((ok,no)=>{const w=this.w=new WebSocket(this.api.replace(/^http/,'ws')+'/world/ws?'+(this.pub?'pub='+this.pub:'pin='+this.pin));let live=false;const to=setTimeout(()=>{if(!live){w.close();no(fail('offline'))}},9000);
  w.onmessage=e=>{if(e.data==='pong')return;let m;try{m=JSON.parse(e.data)}catch{return}if(m.x){clearTimeout(to);this.closed=1;return live?this.end(m.x):no(fail(m.x))}
   if(m.me){clearTimeout(to);for(const id of[...this.peers.keys()])if(id!==this.id&&!m.all.some(a=>a[0]===id))this.del(id);const old=this.peers.get(this.id);this.peers.delete(this.id);this.id=m.me;for(const[id,t,p]of m.all)this.put(id,clean(p),t);if(old)Object.assign(this.peers.get(this.id).d,old.d);live=true;this.tries=0;if(this.last)this.set(this.last);ok(this)}
   if(m.j)this.put(m.j[0],{},m.j[1]);if(m.u)for(const[id,p]of m.u)if(this.peers.has(id))this.put(id,clean(p));if(m.l)this.del(m.l)};
  w.onclose=e=>{clearTimeout(to);clearInterval(this.pg);if(this.closed)return;const why={4003:'kicked',4004:'no-room',4009:'full',4008:'rate',4010:'closed'}[e.code];if(why){this.closed=1;return live?this.end(why):no(fail(why))}if(!live&&!this.tries)return no(fail('offline'));this.tries=(this.tries||0)+1;if(this.tries>6)return this.end('lost');this.onDrop?.();setTimeout(()=>!this.closed&&this.dial().catch(()=>{}),Math.min(6000,500*2**this.tries))};
  clearInterval(this.pg);this.pg=setInterval(()=>w.readyState===1&&w.send('ping'),25000)})}
 set(p){this.last={...this.last,...p};Object.assign(this.peers.get(this.id)?.d??{},p);if(this.w.readyState===1)this.w.send(JSON.stringify({p}))}
 kick(id){this.w.send(JSON.stringify({k:id}))}
 leave(){this.closed=1;this.w.close(1000)}
}
// ---------- หน้าทดลอง ----------
class Page extends Session{
 static async open(room,pin,create){const s=new Page(pin);const g=s.g=await room.join('w'+pin).catch(e=>{throw fail(e?.code==='not_permitted'||e?.code==='not_granted'?'denied':'offline')});
  await new Promise(r=>setTimeout(r,create?500:1900));const others=g.peers().filter(p=>!p.sameTab&&fin(p.presence?.t));if(!create&&!others.length){g.leave();throw fail('no-room')}if(others.length>=MAX){g.leave();throw fail('full')}
  const me=g.peers().find(p=>p.sameTab);if(!me){g.leave();throw fail('offline')}s.id=me.peer;s.kicks=[];s.t=others.reduce((m,p)=>Math.max(m,p.presence.t),0)+1;s.put(s.id,{},s.t);g.presence({t:s.t});
  const take=p=>{if(p.sameTab||p.kind==='agent')return;const d=clean(p.presence);if(!d.t)return;const old=s.peers.get(p.peer);if(old?.d.r&&!('r'in d))d.r=null;s.put(p.peer,d,d.t);if(d.k?.includes(s.id)&&s.host()===p.peer){s.leave();s.end('kicked')}};others.forEach(take);
  g.onPeers(c=>{c.joined.forEach(take);c.updated.forEach(take);c.left.forEach(p=>s.del(p.peer))},()=>s.end('lost'));return s}
 set(p){Object.assign(this.peers.get(this.id).d,p);this.g.presence(p).catch(()=>{})}
 kick(id){this.kicks.push(id);this.g.presence({k:this.kicks}).catch(()=>{})}
 leave(){this.closed=1;this.g.leave()}
}
let page;const pageRoom=()=>page??=Promise.race([Promise.resolve(window.claude?.use?.('room')??null).catch(()=>null),new Promise(r=>setTimeout(()=>r(null),12000))]).then(r=>{if(!r)page=undefined;return r});
if(!window.GREENIE_WORLD_API)pageRoom();
export async function openRoom(pin){const api=window.GREENIE_WORLD_API;if(api)return Socket.open(api,pin,!pin);const room=await pageRoom();if(!room)throw fail('unavailable');return Page.open(room,pin||String(100000+crypto.getRandomValues(new Uint32Array(1))[0]%900000),!pin)}

/** เกาะรวม: ลองห้องแรกก่อนให้คนมาเจอกัน เต็มแล้วค่อยไปห้องถัดไป */
export async function openPublic(){const api=window.GREENIE_WORLD_API,n=window.GREENIE_WORLD_ROOMS|0;if(!api||!n)throw fail('unavailable');for(let i=1;i<=n;i++){try{return await Socket.open(api,'',false,i)}catch(e){if(e.code!=='full')throw e}}throw fail('full')}
