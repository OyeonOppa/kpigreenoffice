// ค่ากลาง: ผังเกาะ ความสูงพื้น และวัสดุที่ทุกอย่างใช้ร่วมกัน (หมอก ลม การฟื้นตัวของป่า)
import * as T from 'three';
export const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)), lerp=(a,b,t)=>a+(b-a)*t, smooth=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t)};
export const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const hash=(x,y)=>{let h=Math.imul(x,374761393)+Math.imul(y,668265263)|0;h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967295*2-1};
const n1=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),u=x-i,v=y-j,a=u*u*(3-2*u),b=v*v*(3-2*v);return lerp(lerp(hash(i,j),hash(i+1,j),a),lerp(hash(i,j+1),hash(i+1,j+1),a),b)};
export const noise=(x,y,o=3)=>{let s=0,a=.55,f=1;for(let i=0;i<o;i++){s+=a*n1(x*f+i*17.3,y*f-i*9.1);a*=.5;f*=2.03}return s};

// ---------- ผังเกาะ (x = ตะวันออก, z = ใต้) ----------
export const SIZE=360, HALF=SIZE/2;
export const PLACE={village:[0,86],bridge:[8,47,8,18],tree:[-18,-24],clear:[44,-32],fall:[-42,-91],pillars:[[20,-62,25],[62,-74,17]],dock:[-30,122]};
// จุด: x, z, ครึ่งความกว้าง, ระดับน้ำ, ความชันตลิ่ง
export const STREAM=[[-42,-89,4,9.2,2],[-42,-80,7.5,9.1,.8],[-50,-62,3,8.7,.7],[-54,-40,3,8.1,.7],[-52,-14,3.2,7.3,.8],[-42,8,3.2,5.6,1.1],[-24,24,3.4,3.4,2],[0,32,3.8,1.7,2.4],[24,34,4.2,.95,2.4],[50,32,4.8,.45,1.8],[80,42,6,.12,1],[120,56,9,0,.7],[168,72,13,-.06,.5]];
export const UPPER=[[-37,-111,1.6,29.9,1.2],[-41,-103,2.2,29.6,1.3],[-42,-93.5,2.6,29.4,1.6]];
export const PATHS=[[[0,86],[5,66],[8,48],[8,18],[2,4],[-8,-8],[-15,-13]],[[8,16],[22,-4],[34,-20],[42,-30]],[[0,86],[-14,104],[-30,122]],[[0,86],[22,92],[36,84]],[[0,86],[-24,80],[-38,68]],[[-22,-34],[-34,-54],[-38,-68]]];
export function nearLine(L,x,z){let best=1e9,r=null;for(let i=0;i<L.length-1;i++){const a=L[i],b=L[i+1],dx=b[0]-a[0],dz=b[1]-a[1],t=clamp(((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz)),px=a[0]+dx*t,pz=a[1]+dz*t,d=Math.hypot(x-px,z-pz);if(d<best){best=d;r=[i,t]}}
 const a=L[r[0]],b=L[r[0]+1],o=[best];for(let k=2;k<a.length;k++)o.push(lerp(a[k],b[k],r[1]));return o}
const flat=(h,x,z,cx,cz,r0,r1,y)=>lerp(y,h,smooth(r0,r1,Math.hypot(x-cx,z-cz)));
function rawHeight(x,z){
 const r=Math.hypot(x,z*.97)+13*noise(x/62,z/62,2)+3*noise(x/16,z/16,2),isl=1-smooth(108,150,r);
 let h=9.9+8.5*noise(x/46+5,z/46,2)+1.6*noise(x/14,z/14,2)+2*smooth(30,-60,z);
 const edge=-88-z+15*noise(x/33,7.7,2)*smooth(8,26,Math.abs(x+42))+3*noise(x/9,1.7,2)+1.6*noise(x/5,z/9,2),cl=smooth(0,5.5,edge);h+=cl*(19+4*noise(x/27,2.2,2));
 const pk=Math.exp(-(((x-22)/40)**2+((z+121)/23)**2));h+=pk*(34+9*(1-Math.abs(noise(x/16,z/16,3))*2.4));
 h=flat(h,x,z,0,86,20,37,8.6);h=flat(h,x,z,36,82,7,16,8.8);h=flat(h,x,z,-38,68,6,14,9);h=flat(h,x,z,44,-32,15,27,11);h=flat(h,x,z,-18,-24,10,21,11);h=flat(h,x,z,8,50,3,9,8.7);h=flat(h,x,z,8,14,4,11,9.4);
 h=lerp(-9,h,isl);if(h<2.6){const k=2.6-h;h=2.6-(k<7?k*.5:3.5+(k-7))}
 for(const S of[STREAM,UPPER]){const[d,w,l,s]=nearLine(S,x,z);if(S===UPPER&&z>-93)continue;if(d<w+34){
  if(S===STREAM&&l>.2&&d<w+7)h=Math.max(h,lerp(l+.45,h,smooth(w+1.5,w+7,d)));
  const bed=d<w?l-.12-1.25*(1-(d/w)**2):l-.12+(d-w)*s+.35*noise(x/3,z/3,2)*smooth(0,2,d-w);h=Math.min(h,bed)}}
 return h}
export const H=new Float32Array((SIZE+1)*(SIZE+1));
for(let j=0;j<=SIZE;j++)for(let i=0;i<=SIZE;i++)H[j*(SIZE+1)+i]=rawHeight(i-HALF,j-HALF);
export function height(x,z){x=clamp(x+HALF,0,SIZE-.001);z=clamp(z+HALF,0,SIZE-.001);const i=x|0,j=z|0,u=x-i,v=z-j,o=j*(SIZE+1)+i,a=H[o],b=H[o+1],c=H[o+SIZE+1],d=H[o+SIZE+2];return u+v<1?a+(b-a)*u+(c-a)*v:d+(c-d)*(1-u)+(b-d)*(1-v)}
export function normal(x,z,o=new T.Vector3()){return o.set(height(x-.7,z)-height(x+.7,z),1.4,height(x,z-.7)-height(x,z+.7)).normalize()}
export const pathDist=(x,z)=>{let d=1e9;for(const p of PATHS)d=Math.min(d,nearLine(p,x,z)[0]);return d};

// ---------- ค่าที่ส่งเข้า shader ทุกตัว ----------
export const SUN=new T.Vector3(.70,.60,-.34).normalize();
const V=(...a)=>({value:a.length===1?a[0]:a.length===2?new T.Vector2(...a):a.length===3?new T.Vector3(...a):new T.Vector4(...a)}),C=h=>({value:new T.Color(h)});
export const U={uTime:V(0),uSun:{value:SUN},uSunCol:C('#ffe7bd'),uFogCol:C('#b9d9dd'),uFogSun:C('#ffe0a6'),uFog:V(.0045,.045,6,.0),uSkyTop:C('#3f8fd0'),uSkyHor:C('#d8ecec'),uHeal:{value:Array.from({length:15},()=>new T.Vector4(0,0,0,0))},uPlayer:V(0,0,0),uCam:V(0,0,0),uShadowR:V(50),uWind:V(1),uFocus:V(0,0,0),
 uNoise:V(null),uG1:V(null),uG2:V(null),uSplat:V(null),uH:V(null)};
export const lin=h=>{const c=new T.Color(h);return`vec3(${c.r.toFixed(4)},${c.g.toFixed(4)},${c.b.toFixed(4)})`};
export const GLSL=`
uniform float uTime,uShadowR,uWind;uniform vec3 uSun,uSunCol,uFogCol,uFogSun,uSkyTop,uSkyHor,uPlayer,uCam,uFocus;uniform vec4 uFog,uHeal[15];uniform sampler2D uNoise;
float healAt(vec2 p){float n=(texture2D(uNoise,p*.021).r-.5)*7.,h=0.;for(int i=0;i<15;i++){vec4 q=uHeal[i];if(q.z>.01)h=max(h,1.-smoothstep(q.z*.72,q.z,distance(p,q.xy)+n*min(1.,q.z*.06)));}return h;}
float healGlow(vec2 p){float g=0.;for(int i=0;i<15;i++){vec4 q=uHeal[i];if(q.w>.01){float d=distance(p,q.xy);g+=q.w*smoothstep(q.z*.72,q.z*.92,d)*(1.-smoothstep(q.z*.92,q.z*1.05,d));}}return g;}
vec3 skyBase(vec3 d){float y=max(d.y,0.);vec3 c=mix(uSkyHor,uSkyTop,1.-exp(-y*3.2));float s=max(dot(d,uSun),0.);return c+uFogSun*(pow(s,6.)*.22+pow(s,48.)*.35);}
vec3 applyFog(vec3 c,vec3 wp){vec3 v=wp-cameraPosition;float L=length(v);vec3 d=v/max(L,.001);float hf=uFog.y,a=exp(-max(cameraPosition.y-uFog.z,0.)*hf),t=d.y*hf*L;float I=abs(t)>.001?(1.-exp(-t))/t:1.;
 float f=1.-exp(-L*uFog.x*(.35+.65*a*clamp(I,0.,3.)));float s=max(dot(d,uSun),0.);vec3 fc=mix(uFogCol,skyBase(vec3(d.x,abs(d.y)*.4,d.z)),smoothstep(120.,600.,L))+uFogSun*(pow(s,5.)*.38+pow(s,24.)*.4);return mix(c,fc,clamp(f,0.,1.));}
vec3 wither(vec3 c){float l=dot(c,vec3(.3,.6,.1));return mix(vec3(l),c,.30)*vec3(1.16,.93,.62)*.92;}`;
/** ใส่หมอก ลม และการฟื้นตัวให้วัสดุมาตรฐานของ three */
export function patch(m,o={}){const key=JSON.stringify(o,(k,v)=>typeof v==='object'&&v&&v.isTexture?1:v);m.customProgramCacheKey=()=>key;m.onBeforeCompile=s=>{Object.assign(s.uniforms,U);
 s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vWP,vNW;varying float vHl;'+GLSL+(o.vhead||''))
 .replace('#include <begin_vertex>','#include <begin_vertex>\n'+(o.vert||''))
 .replace('#include <project_vertex>',`vec4 wp4=vec4(transformed,1.);vec3 nw=${o.basic?'vec3(0.,1.,0.)':'objectNormal'};
#ifdef USE_INSTANCING
 vec3 iorg=(modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.)).xyz;wp4=instanceMatrix*wp4;nw=mat3(instanceMatrix)*nw;
#else
 vec3 iorg=(modelMatrix*vec4(0.,0.,0.,1.)).xyz;
#endif
 wp4=modelMatrix*wp4;vNW=normalize(mat3(modelMatrix)*nw);
 vHl=${o.heal?'healAt(iorg.xz)':'1.'};
 ${o.wind?`{float hh=max(0.,wp4.y-iorg.y);vec2 q=wp4.xz*.06+uTime*vec2(.09,.05);float g=texture2D(uNoise,q*.35).g-.4;float k=uWind*${o.wind.toFixed(3)};wp4.xz+=k*vec2(1.,.45)*(g*1.6+.22*sin(uTime*1.7+wp4.x*.5+wp4.z*.4))*min(hh*.12,1.4);wp4.xyz+=k*.05*vec3(sin(uTime*4.3+wp4.y*2.1+wp4.x),cos(uTime*3.7+wp4.x*2.3),sin(uTime*3.9+wp4.z*2.));}`:''}
 ${o.vworld||''}
 vWP=wp4.xyz;vec4 mvPosition=viewMatrix*wp4;gl_Position=projectionMatrix*mvPosition;`)
 .replace('#include <worldpos_vertex>','vec4 worldPosition=vec4(vWP,1.);').replace('#include <fog_vertex>','');
 s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vWP,vNW;varying float vHl;'+GLSL+(o.fhead||''))
 .replace('#include <color_fragment>','#include <color_fragment>\n'+(o.frag||'')+(o.heal?'diffuseColor.rgb=mix(wither(diffuseColor.rgb),diffuseColor.rgb,vHl);':''))
 .replace('#include <lights_fragment_begin>',T.ShaderChunk.lights_fragment_begin.replace(/getShadow\( directionalShadowMap\[ i \][^;]*?\) : 1\.0;/,x=>'sunShadow('+x.replace(' : 1.0;',') : 1.0;')))
 .replace('void main() {',`float sunShadow(float s){float d=distance(vWP.xz,uFocus.xz);return mix(s,${o.farShade||'1.'},smoothstep(uShadowR*.72,uShadowR*.98,d));}\nvoid main() {`)
 .replace('#include <lights_fragment_end>','#include <lights_fragment_end>\n'+(o.trans?`{vec3 vd=normalize(vWP-cameraPosition);float b=pow(max(dot(vd,uSun),0.),3.);reflectedLight.directDiffuse+=diffuseColor.rgb*uSunCol*(b*${o.trans.toFixed(2)}+.10);}`:'')+(o.light||''))
 .replace('#include <opaque_fragment>',(o.glow?'outgoingLight+=vec3(.75,1.,.35)*healGlow(vWP.xz)*'+o.glow.toFixed(2)+';':'')+'\n#include <opaque_fragment>\ngl_FragColor.rgb=applyFog(gl_FragColor.rgb,vWP);')
 .replace('#include <tonemapping_fragment>','').replace('#include <colorspace_fragment>','').replace('#include <fog_fragment>','');
 if(o.flat2)s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_begin>',T.ShaderChunk.normal_fragment_begin.replace('gl_FrontFacing ? 1.0 : - 1.0','1.0'));
 if(o.uniforms)Object.assign(s.uniforms,o.uniforms);m.userData.sh=s};return m}
