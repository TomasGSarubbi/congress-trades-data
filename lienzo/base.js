// Base de los Shorts ilustrados: lienzo 1080x1920, textos, fondos, subtítulos, llamados, cierre y transiciones.
// No se edita para un video normal: lo propio de cada video va en <trabajo>/escenas.js (ver README, sección 1b).
import {clamp,lerp,Easing,spring,createRng} from './motor/motion.js';
import {F,I,grad,rr,mix,hills,pine} from './arte.js';
export {clamp,lerp,Easing,spring,createRng,F,I,grad,rr,mix};
export const W=1080,H=1920;
export const lienzo=document.createElement('canvas');lienzo.width=W;lienzo.height=H;
export const c=lienzo.getContext('2d');
// ---- tiempo: todo en segundos desde el comienzo de la escena ----
export const ez=(l,desde,dur=.5,f=Easing.easeOutCubic)=>f(clamp((l-desde)/dur));
export const sp=(l,desde,s=210,d=16)=>spring(l-desde,{stiffness:s,damping:d});
export const pop=(l,desde,min=.5)=>l<desde?0:lerp(min,1,sp(l,desde));      // aparece con rebote: usar en {p:...}
export const cuenta=(l,desde,dur,fin,ini=0)=>lerp(ini,fin,ez(l,desde,dur)); // número que corre hasta su valor
export const num=(n,dec=0)=>{const [a,b]=Math.abs(n).toFixed(dec).split('.');return (n<0?'-':'')+a.replace(/\B(?=(\d{3})+(?!\d))/g,'.')+(b?','+b:'')};
// ---- registro de textos para el control automático ----
export const textos=[];let mudo=false;
export const sinControl=f=>{const a=mudo;mudo=true;f();mudo=a};
function anotar(s,x0,y0,w,h,size,tipo){if(mudo)return;const m=c.getTransform(),P=[[x0,y0],[x0+w,y0],[x0,y0+h],[x0+w,y0+h]].map(([x,y])=>[m.a*x+m.c*y+m.e,m.b*x+m.d*y+m.f]);
 const X=P.map(p=>p[0]),Y=P.map(p=>p[1]);textos.push({s,x0:Math.min(...X),x1:Math.max(...X),y0:Math.min(...Y),y1:Math.max(...Y),px:size*Math.hypot(m.a,m.b),a:c.globalAlpha,tipo})}
// ---- textos ----
// T: título con contorno, centrado en (x,y). o: p escala 0..1, color, a giro, max ancho, stroke, sw, align, alpha
export function T(s,x,y,size,o={}){const p=o.p??1,al=clamp(o.alpha??1);if(p<=.01||al<=.01)return;s=String(s);const max=o.max||960;c.save();c.globalAlpha*=al;c.translate(x,y);c.scale(p,p);c.rotate(o.a||0);
 c.font=`400 ${size}px ${F}`;let w=c.measureText(s).width;if(w>max){size*=max/w;w=max;c.font=`400 ${size}px ${F}`}
 const al2=o.align||'center',x0=al2==='center'?-w/2:al2==='right'?-w:0;c.textAlign='left';c.lineJoin='round';
 if(o.stroke!==null){c.strokeStyle=o.stroke||'#1A0E1E';c.lineWidth=o.sw??size*.13;c.strokeText(s,x0,size*.36)}
 c.fillStyle=o.color||'#fff';c.fillText(s,x0,size*.36);anotar(s,x0,-size*.5,w,size*(/[ÁÉÍÓÚÑ]/.test(s)?1.0:.98),size,'titulo');c.restore()}
// tag: cartel inclinado con fondo de color
export function tag(s,x,y,size,bg='#fff',col='#1A0E1E',o={}){const p=o.p??1;if(p<=.01)return;c.save();c.translate(x,y);c.scale(p,p);c.rotate(o.a||0);c.font=`400 ${size}px ${F}`;let w=c.measureText(s).width;const max=o.max||960;if(w+size*.8>max){size*=max/(w+size*.8);c.font=`400 ${size}px ${F}`;w=c.measureText(s).width}
 const an=w+size*.8;rr(c,-an/2+6,-size*.72+9,an,size*1.44,size*.18,'rgba(15,6,20,.45)');rr(c,-an/2,-size*.72,an,size*1.44,size*.18,bg);c.textAlign='left';c.fillStyle=col;c.fillText(s,-w/2,size*.37);anotar(s,-an/2,-size*.72,an,size*1.44,size,'cartel');c.restore()}
// pie: fuente del dato. Va a 1515 (debajo del subtítulo) o donde haya lugar
export function pie(s,y=1515,o={}){const size=o.size||32,x=o.x??W/2;c.save();c.globalAlpha*=clamp(o.p??1);let z=size;c.font=`700 ${z}px ${I}`;let w=c.measureText(s).width;if(w>920){z*=920/w;w=920;c.font=`700 ${z}px ${I}`}
 c.textAlign='left';c.lineJoin='round';c.strokeStyle='rgba(20,10,25,.6)';c.lineWidth=7;c.strokeText(s,x-w/2,y);c.fillStyle=o.color||'#fff';c.fillText(s,x-w/2,y);anotar(s,x-w/2,y-z,w,z*1.2,z,'pie');c.restore()}
// ---- fondos (cada uno llena el cuadro; combinarlos y cambiarles los colores) ----
export function cielo(stops,y1=H){c.fillStyle=grad(c,0,0,0,y1,stops);c.fillRect(0,0,W,H)}
export function rayos(x,y,r,n,col,giro=0){c.save();c.translate(x,y);c.rotate(giro);c.fillStyle=col;for(let i=0;i<n;i++){c.rotate(Math.PI*2/n);c.beginPath();c.moveTo(0,0);c.lineTo(r,-r*Math.PI/n*.5);c.lineTo(r,r*Math.PI/n*.5);c.fill()}c.restore()}
export function brillo(x,y,r,col,a=1){const g=c.createRadialGradient(x,y,0,x,y,r),h=[1,3,5].map(i=>parseInt(col.substr(i,2),16)).join();g.addColorStop(0,`rgba(${h},${a})`);g.addColorStop(1,`rgba(${h},0)`);c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)}
export function estrellas(l,n=130,semilla=7,col='#fff'){const r=createRng(semilla),f=typeof r==='function'?r:()=>r.next();c.fillStyle=col;for(let i=0;i<n;i++){const x=f()*W,y=f()*H,z=1+f()*3.2,k=f()*6;c.globalAlpha=.35+.5*Math.abs(Math.sin(l*1.3+k));c.beginPath();c.arc(x,y,z,0,7);c.fill()}c.globalAlpha=1}
export function ruta(l,v=900,o={}){ // atardecer con colinas, pinos y ruta en movimiento
 cielo(o.cielo||[[0,'#3A1C5E'],[.18,'#A02C6B'],[.4,'#FF6B4A'],[.56,'#FFC46B'],[1,'#FFC46B']]);rayos(540,880,1500,22,'rgba(255,240,190,.10)',l*.05);brillo(540,880,620,'#FFE9A8',.9);c.fillStyle='#FFF3C9';c.beginPath();c.arc(540,880,200,0,7);c.fill();
 const k=o.colinas||['#C24A63','#8E2F5F','#5B1F4E'];hills(c,1000,230,210,l*18,k[0]);hills(c,1060,190,150,l*50+300,k[1]);hills(c,1110,120,120,l*110+90,k[2]);
 for(let i=0;i<9;i++){const x=((i*170-l*300)%1530+1530)%1530-200;pine(c,x,1160,150+(i*53%90),o.pinos||'#3A143E')}
 c.fillStyle=grad(c,0,1140,0,H,['#2B1838','#1D1029','#120919']);c.fillRect(0,1140,W,H);c.fillStyle='#F7E4C6';c.fillRect(0,1148,W,7);
 c.fillStyle='#FFD257';for(let i=0;i<6;i++){const x=((i*330-l*v)%1980+1980)%1980-400;c.beginPath();c.moveTo(x,1585);c.lineTo(x+190,1585);c.lineTo(x+170,1609);c.lineTo(x-26,1609);c.fill()}}
export function mitades(a,b,x=540){c.fillStyle=grad(c,0,0,0,H,a);c.fillRect(0,0,x,H);c.fillStyle=grad(c,0,0,0,H,b);c.fillRect(x,0,W-x,H);c.fillStyle='#FFF3E0';c.fillRect(x-6,0,12,H)}
export function focos(l,col='rgba(255,240,200,.30)',piso='#4B2C86'){for(let i=0;i<3;i++){const x=200+i*340,b=x+Math.sin(l*.9+i*2)*90;c.fillStyle=col;c.beginPath();c.moveTo(x-40,0);c.lineTo(x+40,0);c.lineTo(b+260,1220);c.lineTo(b-260,1220);c.fill()}c.fillStyle=grad(c,0,1180,0,H,[piso,mix(piso,'#000000',.7)]);c.fillRect(0,1180,W,H)}
export function ciudad(y,col,luz='rgba(255,226,140,.5)',semilla=3,corr=0){for(let i=-1;i<13;i++){const h=150+((i*semilla*97+500)%310),w=96,x=((i*92-corr)%1190+1190)%1190-100;c.fillStyle=col;c.fillRect(x,y-h,w,h);c.fillStyle=luz;for(let a=0;a<3;a++)for(let b=0;b<Math.floor(h/44)-1;b++)if((a*7+b*5+i*3+99)%4)c.fillRect(x+16+a*25,y-h+22+b*44,13,20)}}
export function piso(y,stops){c.fillStyle=grad(c,0,y,0,H,stops);c.fillRect(0,y,W,H-y)}
// ---- fijo del canal: marca, subtítulos, llamados, cierre ----
export function marca(s){c.save();c.globalAlpha=.92;sinControl(()=>T(s,64,74,Math.min(38,38*13/s.length+13),{align:'left',stroke:'rgba(20,8,26,.75)',sw:7}));c.restore()}
export function subtitulo(t,k){if(!k)return;const p=lerp(.84,1,sp(t,k.start,420,24));let size=76;c.save();c.translate(W/2,1430);c.scale(p,p);const par=k.text.split('*').map((s,i)=>[s,i%2]);c.font=`800 ${size}px ${I}`;
 const w0=par.reduce((z,[s])=>z+c.measureText(s).width,0);if(w0>920){size*=920/w0;c.font=`800 ${size}px ${I}`}const w=Math.min(920,w0);c.textAlign='left';c.lineJoin='round';
 for(const paso of [0,1]){let x=-w/2;for(const [s,h] of par){if(!s)continue;if(!paso){c.strokeStyle='#160B1E';c.lineWidth=20;c.strokeText(s,x,0)}else{c.fillStyle=h?ACENTO[0]:'#fff';c.fillText(s,x,0)}x+=c.measureText(s).width}}
 anotar(k.text.replaceAll('*',''),-w/2,-size*.78,w,size,size,'subtitulo');c.restore()}
export const ACENTO=['#FFD23F'];
export function llamado(tipo,l,dur,o={}){if(l<0||l>dur)return;const s=Math.min(sp(l,0,300,19),1.08)*(1-ez(l,dur-.25,.25,Easing.easeInCubic)),v=Math.abs(Math.sin(l*7))*16;
 c.save();if(tipo==='like'){const y=o.y||1035;c.translate(W-(330*s)+0,y);rr(c,6,-62+8,360,124,62,'rgba(15,6,20,.4)');rr(c,0,-62,360,124,62,'#fff');c.save();c.translate(66,4);c.scale(2.5+.15*Math.sin(l*9),2.5+.15*Math.sin(l*9));c.translate(-12,-12);c.fillStyle='#FF2D55';c.fill(new Path2D('M12 21s-7.5-4.6-10-9.3C.4 8.4 2.3 4.5 6 4.5c2.2 0 3.6 1.3 4.5 2.6.4.6 1.6.6 2 0 .9-1.3 2.3-2.6 4.5-2.6 3.7 0 5.6 3.9 4 7.2C19.5 16.4 12 21 12 21z'));c.restore();
  const tx=o.texto||'LIKE';c.font=`400 66px ${F}`;const z=66*Math.min(1,112/c.measureText(tx).width);sinControl(()=>T(tx,112,0,z,{align:'left',color:'#1A0E1E',stroke:null}));c.strokeStyle='#1A0E1E';c.lineWidth=13;c.lineCap=c.lineJoin='round';c.beginPath();c.moveTo(232+v*.8,0);c.lineTo(296+v*.8,0);c.moveTo(270+v*.8,-26);c.lineTo(296+v*.8,0);c.lineTo(270+v*.8,26);c.stroke()}
 else{c.translate(300,1625+(1-s)*330);rr(c,-224,-56+9,460,118,28,'rgba(15,6,20,.4)');rr(c,-230,-56,460,118,28,'#FF2D55');sinControl(()=>T(o.texto||'SÍGUENOS',-198,4,74,{align:'left',stroke:null}));c.strokeStyle='#fff';c.lineWidth=14;c.lineCap=c.lineJoin='round';c.beginPath();c.moveTo(166,-34+v);c.lineTo(166,28+v);c.moveTo(138,2+v);c.lineTo(166,28+v);c.lineTo(194,2+v);c.stroke()}c.restore()}
export function parrafo(s,y,size,max=900){c.font=`700 ${size}px ${I}`;const L=[];let r='';for(const w of s.split(' ')){const n=r?r+' '+w:w;if(c.measureText(n).width>max&&r){L.push(r);r=w}else r=n}L.push(r);L.forEach((x,i)=>pie(x,y+i*size*1.32,{size}));return L.length}
// nombre, lema y usuario del canal: un solo lugar, lienzo/marca.json
export const MARCA=await fetch('/lienzo/marca.json').then(r=>r.json());
export function cierre(l,esc){if(esc.pregunta){comentar(l,esc,MARCA.nombre);if(l>.5)parrafo(esc.footnote||'',1400,33);return}const [a,b]=esc.brandLines||MARCA.lineas;T(a,540,290,270,{p:pop(l,.05,.6)});T(b,540,570,270,{p:pop(l,.18,.6),color:ACENTO[0]});T((esc.tagline||MARCA.lema).toUpperCase().replace(/\.$/,''),540,770,66,{p:ez(l,.45,.35)});if(l>.5)parrafo(esc.footnote||'',1400,33)}
// ---- gancho y cierre (README, sección «Gancho y cierre») ----
// incognita: el dibujo de la sorpresa en negro, con un signo de pregunta. dib recibe el contexto: g=>A.barril(g,540,1200,1).
// o: x,y del «?», size, rev 0..1 (revela el dibujo a color), brillo (halo), tinta
let SOM=null;
export function incognita(dib,l,o={}){const rev=clamp(o.rev||0);if(!SOM){SOM=document.createElement('canvas');SOM.width=W;SOM.height=H}
 if(rev<1){const g=SOM.getContext('2d');g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-over';g.globalAlpha=1;g.clearRect(0,0,W,H);g.save();dib(g);g.restore();g.globalCompositeOperation='source-in';g.fillStyle=o.tinta||'#0B0614';g.fillRect(0,0,W,H);
  c.save();c.globalAlpha*=1-rev;c.shadowColor=o.brillo||'#FFD23F';c.shadowBlur=38+14*Math.sin(l*5);c.drawImage(SOM,0,0);c.restore()}
 if(rev>0){c.save();c.globalAlpha*=rev;dib(c);c.restore()}
 if(rev<.6)T('?',o.x??W/2,o.y??1050,o.size||330,{p:(1-rev/.6)*(1+.05*Math.sin(l*5)),a:Math.sin(l*2.6)*.07,color:o.color||ACENTO[0]})}
// contador: 1 2 3 arriba a la derecha; el último queda en «?» hasta que se revela. n = cuántos van, fin = ya se mostró el último
export function contador(n,total=3,fin=false){sinControl(()=>{for(let i=1;i<=total;i++){const x=W-64-(total-i)*84,on=i<=n;c.save();c.globalAlpha*=on?1:.8;c.fillStyle=on?ACENTO[0]:'rgba(15,6,20,.72)';c.beginPath();c.arc(x,76,35,0,7);c.fill();c.strokeStyle='#fff';c.lineWidth=5;c.stroke();T(i===total&&!fin?'?':i,x,76,44,{color:on?'#1A0E1E':'#fff',stroke:null});c.restore()}})}
// cierre con pregunta: la pregunta grande, el cuadro de comentarios y la invitación a seguir. pregunta: hasta 2 renglones separados con \n
export function comentar(l,esc,nombre){const R=esc.pregunta.split('\n'),z=R.length>1?190:230;R.forEach((s,i)=>T(s,540,(R.length>1?265:330)+i*205,z,{p:pop(l,.02+i*.1,.7),color:i===R.length-1?ACENTO[0]:'#fff'}));
 const p=pop(l,.45,.6);if(p>.01){c.save();c.translate(540,655);c.scale(p,p);c.fillStyle='rgba(15,6,20,.4)';c.beginPath();c.roundRect(-452,-62+10,920,136,68);c.fill();c.fillStyle='#fff';c.beginPath();c.roundRect(-460,-68,920,136,68);c.fill();c.beginPath();c.moveTo(-330,50);c.lineTo(-372,118);c.lineTo(-250,60);c.fill();
  c.fillStyle='#FF2D55';c.beginPath();c.arc(385,0,46,0,7);c.fill();c.strokeStyle='#fff';c.lineWidth=11;c.lineCap=c.lineJoin='round';const v=Math.sin(l*7)*5;c.beginPath();c.moveTo(385,22+v);c.lineTo(385,-22+v);c.moveTo(367,-4+v);c.lineTo(385,-22+v);c.lineTo(403,-4+v);c.stroke();c.restore();
  T(esc.comenta||'DÉJALO EN LOS COMENTARIOS',-0+495,655,66,{p,color:'#1A0E1E',stroke:null,max:720})}
 tag((MARCA.seguir||'SIGUE A')+' '+nombre.toUpperCase(),540,815,58,ACENTO[0],'#1A0E1E',{p:pop(l,1,.6),max:900})}
// ---- transiciones de entrada: se dibujan encima de la escena que empieza ----
export const TRANS={corte(){},destello(l){if(l<.14){c.fillStyle=`rgba(255,255,255,${.6*(1-l/.14)})`;c.fillRect(0,0,W,H)}},
 barrido(l,col){const p=ez(l,-.1,.36,Easing.easeInOutCubic);if(p<1){c.fillStyle=col||'#1A0E1E';c.beginPath();const x=lerp(-120,W+260,p);c.moveTo(x-140,0);c.lineTo(W+400,0);c.lineTo(W+400,H);c.lineTo(x-300,H);c.fill();c.fillStyle=ACENTO[0];c.beginPath();c.moveTo(x-140,0);c.lineTo(x-90,0);c.lineTo(x-250,H);c.lineTo(x-300,H);c.fill()}},
 circulo(l,col){const p=ez(l,-.12,.42,Easing.easeInOutCubic);if(p<1){c.fillStyle=col||'#1A0E1E';c.beginPath();c.rect(0,0,W,H);c.arc(540,900,p*1250,0,Math.PI*2,true);c.fill('evenodd')}},
 telon(l,col){const p=ez(l,-.1,.36,Easing.easeInOutCubic);if(p<1){c.fillStyle=col||'#1A0E1E';c.fillRect(0,0,W,H/2*(1-p));c.fillRect(0,H-H/2*(1-p),W,H/2*(1-p))}}};
