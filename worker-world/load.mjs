// จำลองคนในห้อง: node load.mjs <url> <คน> <วินาที> <ครั้ง/วินาที>
const [,,U='http://127.0.0.1:8788',N='20',SEC='15',HZ='6']=process.argv,ws=U.replace('http','ws');const {pin}=await (await fetch(U+'/world/room',{method:'POST'})).json();
let inB=0,inM=0,out=0,lat=[],open=0,closed=[];const C=[];const st=Date.now();
for(let i=0;i<+N;i++){const s=new WebSocket(`${ws}/world/ws?pin=${pin}`);const o={s,id:null,n:0};s.onmessage=e=>{inB+=e.data.length;inM++;const m=JSON.parse(e.data);if(m.me){o.id=m.me;open++;s.send(JSON.stringify({p:{n:i,c:i%8}}))}if(m.u)for(const[,p]of m.u)if(p.s)lat.push((Date.now()-st)-p.s[7])};s.onclose=e=>closed.push(e.code);C.push(o)}
await new Promise(r=>setTimeout(r,1500));const t0=Date.now(),b0=inB,m0=inM,o0=out;lat=[];
const T=C.map((o,i)=>setInterval(()=>{if(o.s.readyState!==1)return;out++;const a=Date.now()/1000+i;o.s.send(JSON.stringify({p:{s:[+(Math.sin(a)*30).toFixed(2),9.12,+(Math.cos(a)*30).toFixed(2),1.57,2,0,0,Date.now()-st]}}))},1000/HZ));
await new Promise(r=>setTimeout(r,SEC*1000));T.forEach(clearInterval);const d=(Date.now()-t0)/1000;lat.sort((a,b)=>a-b);
console.log({pin,open,closed,'ข้อความขึ้น/วิ':Math.round((out-o0)/d),'KB ลงต่อคน/วิ':+((inB-b0)/d/N/1024).toFixed(1),'หน่วงกลาง ms':lat[lat.length>>1],'หน่วง p95 ms':lat[lat.length*.95|0]});
const ex=new WebSocket(`${ws}/world/ws?pin=${pin}`);console.log('คนเกิน',await new Promise(r=>{ex.onclose=e=>r([e.code,e.reason]);setTimeout(()=>r('เข้าได้'),1500)}));const no=new WebSocket(`${ws}/world/ws?pin=000123`);console.log('ห้องไม่มี',await new Promise(r=>{no.onclose=e=>r([e.code,e.reason])}));
// เจ้าของห้องเอาคนออก / คนอื่นสั่งไม่ได้
C[1].s.send(JSON.stringify({k:C[2].id}));await new Promise(r=>setTimeout(r,300));const a=C[2].s.readyState;C[0].s.send(JSON.stringify({k:C[2].id}));await new Promise(r=>setTimeout(r,300));console.log('คนอื่นสั่งออก ยังอยู่:',a===1,'เจ้าของสั่งออก หลุด:',C[2].s.readyState!==1);
C[3].s.send(JSON.stringify({p:{n:'<b>คำหยาบ</b>',x:'hi',e:['a',1]}}));await new Promise(r=>setTimeout(r,300));process.exit(0);
