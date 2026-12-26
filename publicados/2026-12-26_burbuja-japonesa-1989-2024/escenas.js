// Japón, 34 años para volver al récord · escenas ilustradas.
// Los tiempos salen de q (inicio de cada subtítulo) y las alturas de los gráficos, de los datos que cada escena trae en el spec.
import * as B from '/lienzo/base.js'; import * as A from '/lienzo/arte.js';
const {c,W,H,F,T,tag,pie,ez,sp,pop,cuenta,num,lerp,clamp,Easing,mix,rr,grad}=B;
export const musica='editorial_pulse';
const TAU=Math.PI*2,ORO='#FFD23F',TINTA='#1A0E1E',PAPEL='#F0432E';
const osc=(k,p)=>mix(k,'#0c0818',p),cla=(k,p)=>mix(k,'#ffffff',p),suave=t=>{t=clamp(t);return t*t*(3-2*t)};
const hz=n=>{const h=Math.sin(n*127.1+311.7)*43758.5453;return h-Math.floor(h)};                       // azar fijo, 0..1
const en=(x,y,s,a,f)=>{c.save();c.translate(x,y);c.rotate(a||0);Array.isArray(s)?c.scale(s[0],s[1]):c.scale(s,s);f();c.restore()};
const P=(pts,f,s,lw)=>{c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=lw||4;c.lineJoin='round';c.stroke()}};
const disco=(x,y,r,f)=>{c.fillStyle=f;c.beginPath();c.arc(x,y,Math.max(0,r),0,TAU);c.fill()};
const letra=(s,x,y,z,col,bor,g)=>{c.font=`400 ${z}px ${F}`;c.textAlign='center';c.lineJoin='round';if(bor){c.strokeStyle=bor;c.lineWidth=g||z*.1;c.strokeText(s,x,y+z*.36)}c.fillStyle=col;c.fillText(s,x,y+z*.36)};

// ---------- monte nevado (cono volcánico, como los del Japón) ----------
function monte(x,yb,w,h,k={}){const {alto='#6C8FD1',medio='#3F60A8',bajo='#1F3270',nieve='#FFFFFF',velo='#BCD0F2',n=1}=k,s=w/2,t=yb-h;
 const borde=()=>{c.beginPath();c.moveTo(x-s,yb);c.bezierCurveTo(x-s*.58,yb-h*.07,x-s*.3,yb-h*.44,x-s*.125,t+h*.02);c.lineTo(x-s*.085,t+h*.036);c.lineTo(x-s*.045,t+h*.004);c.lineTo(x+s*.012,t+h*.03);c.lineTo(x+s*.07,t);c.lineTo(x+s*.12,t+h*.024);c.bezierCurveTo(x+s*.3,yb-h*.44,x+s*.58,yb-h*.07,x+s,yb);c.closePath()};
 borde();c.fillStyle=grad(c,0,t,0,yb,[alto,medio,bajo]);c.fill();c.save();borde();c.clip();
 c.strokeStyle='rgba(255,255,255,.12)';c.lineWidth=5;for(const u of [-.8,-.55,-.32,.34,.58,.84]){c.beginPath();c.moveTo(x+u*s*.36,t+h*.52);c.quadraticCurveTo(x+u*s*.55,t+h*.8,x+u*s,yb);c.stroke()}
 const D=[[-.6,.44],[-.47,.56],[-.4,.4],[-.33,.62],[-.27,.42],[-.215,.68],[-.165,.44],[-.12,.58],[-.075,.4],[-.02,.74],[.03,.42],[.08,.6],[.125,.4],[.18,.66],[.235,.44],[.3,.6],[.36,.41],[.45,.55],[.6,.44]];
 const nv=(desde,col)=>{c.fillStyle=col;c.beginPath();c.moveTo(x+desde*s,t-20);for(const [u,v] of D)if(u>=desde)c.lineTo(x+u*s,t+h*v*n);c.lineTo(x+s,t-20);c.fill()};nv(-.7,nieve);nv(.012,velo);
 P([[x+s*.012,t-10],[x+s*.03,t+h*.3],[x-s*.01,t+h*.52],[x+s*.09,t+h*.74],[x+s*.04,yb],[x+s*1.1,yb],[x+s*1.1,t-10]],'rgba(10,16,56,.17)');c.restore()}

// ---------- grulla de papel (origami): el personaje del video ----------
function grulla(x,y,s,l,o={}){const k=o.color||PAPEL,g=clamp(o.ala??(.42-.42*Math.cos(l*7.5)));en(x,y,s,o.a||0,()=>{const ty=lerp(-228,46,g),tz=lerp(-205,30,g);
 P([[-34,-10],[52,-12],[34,tz]],osc(k,.42));P([[8,-10],[52,-12],[34,tz]],osc(k,.3));
 P([[-28,-16],[-52,18],[-206,-96]],osc(k,.16));P([[-40,2],[-52,18],[-206,-96]],osc(k,.36));
 P([[34,-22],[74,4],[168,-124]],cla(k,.1));P([[58,-8],[74,4],[168,-124]],osc(k,.22));P([[168,-124],[222,-84],[156,-100]],osc(k,.08));
 P([[-76,-4],[0,-36],[82,-8],[8,52]],k);P([[-76,-4],[8,52],[2,4]],osc(k,.2));P([[82,-8],[8,52],[2,4]],osc(k,.34));
 P([[-52,0],[58,-4],[-26,ty]],cla(k,.26));P([[-52,0],[2,-2],[-26,ty]],cla(k,.06))})}

// ---------- pagoda de cinco pisos ----------
function pagoda(x,y,s,o={}){const k=o.color||'#CE3A2E',te=o.techo||'#28305E';en(x,y,s,0,()=>{rr(c,-150,-26,300,26,4,osc('#8C8FA8',.3));let b=-26;
 for(let i=0;i<5;i++){const w=214-i*30,h=56-i*3;rr(c,-w/2,b-h,w,h,3,grad(c,-w/2,0,w/2,0,[cla(k,.12),k,osc(k,.4)]));c.fillStyle='#FFE9B0';for(let j=0;j<4;j++)c.fillRect(-w/2+w*(.12+j*.21),b-h+14,w*.13,h-26);c.fillStyle=osc(k,.45);c.fillRect(-w/2,b-10,w,10);b-=h;
  const r=w*.86;c.fillStyle=te;c.beginPath();c.moveTo(-r,b-6);c.quadraticCurveTo(-w*.5,b-6,-w*.34,b-40);c.lineTo(w*.34,b-40);c.quadraticCurveTo(w*.5,b-6,r,b-6);c.quadraticCurveTo(r*.9,b+10,r*.72,b+9);c.lineTo(-r*.72,b+9);c.quadraticCurveTo(-r*.9,b+10,-r,b-6);c.fill();c.fillStyle=cla(te,.22);c.fillRect(-w*.36,b-44,w*.72,7);b-=34}
 c.strokeStyle='#E8B53A';c.lineCap='round';c.lineWidth=8;c.beginPath();c.moveTo(0,b);c.lineTo(0,b-92);c.stroke();c.lineWidth=5;for(let i=0;i<5;i++){c.beginPath();c.moveTo(-17+i*2.4,b-18-i*13);c.lineTo(17-i*2.4,b-18-i*13);c.stroke()}})}

// ---------- cerezo que cambia con las estaciones: e = 0 primavera, 1 verano, 2 otoño, 3 invierno (4 = primavera otra vez) ----------
const COPA=[[-150,-330,86],[-62,-392,104],[52,-402,100],[150,-344,88],[-200,-262,64],[196,-268,66],[-92,-292,92],[24,-306,104],[116,-272,78],[-20,-440,72]];
function cerezo(x,y,s,e,l){const K=['#FF9CC2','#4FB765','#F28A2A','#F4F8FF'],G=[1,1.05,.96,.62],i=Math.floor(e)%4,f=suave((e%1-.55)/.45),k=mix(K[i],K[(i+1)%4],f),g=lerp(G[i],G[(i+1)%4],f);
 en(x,y,s,Math.sin(l*1.6)*.012,()=>{c.strokeStyle='#4A2A2C';c.lineCap=c.lineJoin='round';for(const [z,q] of [[46,[[0,0],[-14,-110],[10,-210]]],[26,[[4,-170],[-60,-250],[-130,-310]]],[24,[[8,-190],[70,-262],[136,-316]]],[20,[[8,-200],[4,-300],[-20,-380]]]]){c.lineWidth=z;c.beginPath();c.moveTo(...q[0]);c.quadraticCurveTo(...q[1],...q[2]);c.stroke()}
  for(const [a,b,r] of COPA)disco(a*1.02+8,b+20,r*g,osc(k,.22));for(const [a,b,r] of COPA)disco(a,b,r*g*.95,k);for(const [a,b,r] of COPA)disco(a-r*.22,b-r*.26,r*g*.52,cla(k,.32))})}
function petalos(l,n,k,v=1,y1=1340){for(let i=0;i<n;i++){const u=(hz(i)+l*(.13+.1*hz(i+50))*v)%1,x=((hz(i+9)*1300+l*70*v+Math.sin(l*2+i)*40)%1240)-80,y=lerp(120,y1,u);en(x,y,[1,.5+.5*Math.abs(Math.sin(l*3+i))],l*2+i,()=>{c.fillStyle=k;c.beginPath();c.ellipse(0,0,15,8,0,0,TAU);c.fill()})}}

// ---------- contador de años con cifras que giran ----------
function contador(x,y,v,o={}){const w=o.w||108,h=o.h||156,z=h*.86,g=w+10,n=Math.floor(v),f=v-n;c.save();c.translate(x,y);rr(c,-2*g-16+6,-h/2-18+12,4*g+32,h+36,30,'rgba(10,8,34,.45)');rr(c,-2*g-16,-h/2-18,4*g+32,h+36,30,'#FFF6E3');rr(c,-2*g-16,-h/2-18,4*g+32,h+36,30,null,PAPEL,9);
 for(let i=0;i<4;i++){const p=10**(3-i),d=Math.floor(n/p)%10,X=(i-1.5)*g,gira=(n%p===p-1)||p===1?f:0;c.save();c.beginPath();c.roundRect(X-w/2,-h/2,w,h,14);c.clip();c.fillStyle=grad(c,0,-h/2,0,h/2,['#15122E','#2B2654','#15122E']);c.fillRect(X-w/2,-h/2,w,h);letra(d,X,-gira*h,z,'#fff');if(gira>0)letra((d+1)%10,X,h-gira*h,z,'#fff');c.fillStyle='rgba(0,0,0,.35)';c.fillRect(X-w/2,-2,w,4);c.restore()}c.restore()}

const orilla=(x,y,w,k,k2)=>{c.fillStyle=k;c.beginPath();c.ellipse(x,y+12,w/2,34,0,0,TAU);c.fill();c.fillStyle=k2;c.beginPath();c.ellipse(x,y+2,w/2-8,25,0,0,TAU);c.fill()};

// ---------- 1. gancho: pasan los días y las estaciones ----------
const agua=(y,a,b,l,br='rgba(255,255,255,.16)')=>{c.fillStyle=grad(c,0,y,0,H,[a,b]);c.fillRect(0,y,W,H-y);c.fillStyle=br;for(let i=0;i<22;i++){const z=hz(i+3),yy=y+16+i*26,an=60+z*190,x=((z*1500+l*(16+i))%1300)-160;rr(c,x,yy,an,6,3,br)}};
function gancho(l,q){const t1=q[2]+.55,u=suave((l-.1)/(t1-.1)),a=u*2*TAU,dia=suave((Math.cos(a)+.35)/1.1),mz=(x,y,z)=>z?(dia>.5?mix(z,x,dia*2-1):mix(y,z,dia*2)):mix(y,x,dia);
 B.cielo([[0,mz('#F4D9AC','#0F1646','#E8704F')],[.34,mz('#FAE6C4','#26357F','#F79A62')],[.7,mz('#F3A27C','#6A62A8','#FFC27A')],[1,mz('#F3A27C','#6A62A8','#FFC27A')]]);
 if(dia<.6){c.save();c.globalAlpha=1-dia/.6;B.estrellas(l,70,9);c.restore()}
 const orb=(an,r,f)=>{const x=540+Math.sin(an)*820,y=1330-Math.cos(an)*470;f(x,y,r)};
 orb(a+Math.PI,96,(x,y,r)=>{disco(x,y,r*1.5,'rgba(255,255,255,.10)');disco(x,y,r,'#FFF7DF');disco(x+26,y-18,18,'#E9DDBB');disco(x-30,y+22,24,'#E9DDBB')});
 orb(a,250,(x,y,r)=>{disco(x,y,r*1.16,'rgba(224,49,38,.18)');disco(x,y,r,grad(c,0,y-r,0,y+r,['#F0432E','#D42A26']))});
 for(let i=0;i<4;i++)A.nube(c,((i*390+l*46)%1500)-200,[770,900,820,985][i],.62+.16*(i%2),mz('#FFF3DE','#4A56A2','#FFD9B0'),1);
 const e=u*8,inv=Math.max(0,1-Math.abs((e%4)-3));
 monte(560,1345,1320,520,{alto:mz('#6F93D6','#3E4F9A'),medio:mz('#3F63B0','#27357C'),bajo:mz('#22397F','#141D55'),nieve:mz('#FFFFFF','#CBD6F6'),velo:mz('#C2D5F5','#93A6DC'),n:.8+.32*inv});
 A.hills(c,1375,60,210,120,mz('#2E5B4E','#14304A'));agua(1345,mz('#2F5FA8','#16245F'),'#0B1238',l);
 for(let i=0;i<9;i++){const z=(1-i/11)*330*(.8+.2*Math.sin(l*2.6+i*1.7)),x=540+Math.sin(a)*300+Math.sin(l*1.8+i)*16;rr(c,x-z/2,1356+i*24,z,9,4,`rgba(255,96,64,${.5*dia*(1-i/10)})`)}
 orilla(935,1398,400,mz('#3E7F54','#173B49'),mz('#69B06C','#2B5F63'));orilla(120,1452,430,mz('#3E7F54','#173B49'),mz('#69B06C','#2B5F63'));
 pagoda(930,1396,.9,{color:mz('#CE3A2E','#8E2A3C'),techo:mz('#28305E','#151A45')});cerezo(140,1452,.88,e,l);petalos(l,14,'#FFB4D0');
 contador(540,1232,Math.min(2024,lerp(1989,2024,u)));
 T('LA BOLSA DE JAPÓN TARDÓ',540,176,92,{max:880});T('34 AÑOS',540,452,300,{p:l<q[1]?.9:lerp(.9,1,sp(l,q[1],260,12)),color:ORO});T('EN VOLVER A SU RÉCORD',540,662,96,{p:l<q[2]?.94:lerp(.94,1,sp(l,q[2],260,11))});
 pie('Índice Nikkei 225, sin dividendos. Del 29/12/1989 al 22/2/2024.',1515)}

// ---------- 2. seis torres a escala: cierre de cada año ----------
function torre(x,b,w,h,k,l,i){if(h<6)return;const t=b-h;c.fillStyle=k;c.globalAlpha=.16;rr(c,x-14,t-14,w+28,h+14,16,k);c.globalAlpha=1;rr(c,x,t,w,h,[10,10,0,0],grad(c,x,0,x+w,0,[mix(k,'#1A0F48',.62),mix(k,'#120A36',.76),mix(k,'#08051E',.86)]));
 c.save();c.beginPath();c.roundRect(x,t,w,h,[10,10,0,0]);c.clip();for(let f=0;f*38<h-70;f++)for(let j=0;j<4;j++){const z=hz(i*31+f*7+j*3);if(z<.28)continue;const on=.55+.45*Math.sin(l*1.7+z*40);c.fillStyle=z>.72?'#FFF0B8':k;c.globalAlpha=.35+.6*on;c.fillRect(x+15+j*((w-30)/4)+3,t+24+f*38,(w-30)/4-8,20)}c.globalAlpha=1;c.restore();
 rr(c,x,t,w,h,[10,10,0,0],null,k,5)}
function fuego(x,y,r,k,p){if(p<=0||p>=1)return;c.save();c.globalAlpha=Math.min(1,2.2*(1-p));c.strokeStyle=k;c.lineCap='round';c.lineWidth=9*(1-p*.6);const e=Easing.easeOutCubic(p);for(let i=0;i<14;i++){const a=i/14*TAU+.2,r0=r*e*.55,r1=r*e;c.beginPath();c.moveTo(x+Math.cos(a)*r0,y+Math.sin(a)*r0+p*p*40);c.lineTo(x+Math.cos(a)*r1,y+Math.sin(a)*r1+p*p*60);c.stroke()}for(let i=0;i<14;i++){const a=i/14*TAU+.42;disco(x+Math.cos(a)*r*e*.8,y+Math.sin(a)*r*e*.8+p*p*50,7*(1-p),'#fff')}c.restore()}
const NEON=['#35C4FF','#5E8BFF','#9B6BFF','#E25BFF','#FF5F9E','#FFD23F'];
function torres(l,q,d,s){B.cielo([[0,'#060420'],[.3,'#1B0E4E'],[.55,'#5B1A78'],[.7,'#E0447F'],[1,'#E0447F']]);B.estrellas(l,46,5);B.brillo(540,1330,760,'#FF7AA8',.5);
 disco(210,820,104,'rgba(255,240,210,.12)');disco(210,820,74,'#FFEBC4');disco(236,802,12,'#EBD3A6');disco(188,840,17,'#EBD3A6');
 B.ciudad(1330,'#2A1259','rgba(255,190,240,.24)',5,l*7);
 const D=s.cols,w=142,g=20,x0=(W-6*w-5*g)/2,k=600/D[5].value,al=i=>pop(l,.12+i*(q[1]-.7)/6,.0),b=1330;
 c.fillStyle=grad(c,0,b,0,H,['#1C0C44','#0A0522','#050214']);c.fillRect(0,b,W,H-b);
 D.forEach((v,i)=>{const h=v.value*k*al(i),x=x0+i*(w+g);c.fillStyle=grad(c,0,b,0,b+400,[NEON[i]+'5A',NEON[i]+'00']);c.fillRect(x+6,b,w-12,400);torre(x,b,w,h,NEON[i],l,i);if(h>90){rr(c,x+16,b-74,w-32,62,10,'#0B0626',NEON[i],4);letra(v.label,x+w/2,b-43,46,'#fff')}});
 c.fillStyle='rgba(8,4,30,.62)';for(let j=0;j<15;j++)c.fillRect(0,b+16+j*26+Math.sin(l*2.2+j)*4,W,10+j*.5);c.fillStyle='#FF7AA8';c.fillRect(0,b-3,W,7);
 const X=x0+5*(w+g)+w/2,top=b-600*al(5);c.strokeStyle='#FFE9A8';c.lineWidth=9;c.lineCap='round';if(al(5)>.5){c.beginPath();c.moveTo(X,top);c.lineTo(X,top-64);c.stroke();P([[X,top-64],[X+66,top-46],[X,top-26]],PAPEL);disco(X,top-68,8+3*Math.sin(l*9),'#FF4D4D')}
 for(const [i,x,y,r,k2] of [[0,820,690,150,'#FFD23F'],[1,300,1000,170,'#35C4FF'],[2,600,850,190,'#FF5F9E'],[3,980,900,130,'#7DF0B2']])fuego(x,y,r,k2,(l-q[2]-i*.22)/1.15);
 if(l<q[1]){T('SU PICO',540,190,130,{p:pop(l,0,.7)});T('1989',540,445,335,{color:ORO,p:l<.75?.9:lerp(.9,1,sp(l,.75,260,11))})}
 else{T('EN CINCO AÑOS',540,205,118,{p:pop(l,q[1],.7)});const f=D[5].value/D[0].value;if(l>q[2])T('x'+num(f,1),540,455,335,{color:ORO,p:pop(l,q[2]+.08,.55)});
  T(num(D[0].value),x0+w/2+6,b-D[0].value*k-46,54,{p:pop(l,q[1]+.1),max:190});T(num(D[5].value),X-8,top-116,54,{p:pop(l,q[1]+.3),max:190})}
 pie('Nikkei 225, cierre de cada año, en puntos. Fuente: Nikkei (FRED).',1515)}

// ---------- 3. la tasa sube y el alfiler se acerca al globo ----------
function globo(x,y,r,k,l,tiembla){en(x+Math.sin(l*47)*tiembla,y+Math.cos(l*41)*tiembla,1,Math.sin(l*1.8)*.03,()=>{c.strokeStyle='#7A2040';c.lineWidth=7;c.beginPath();c.moveTo(0,r*1.2);c.bezierCurveTo(40+Math.sin(l*2)*24,r*1.5,-44,r*1.7,6,r*2.2);c.stroke();P([[-30,r*1.24],[30,r*1.24],[0,r*1.1]],osc(k,.3));
 const g=c.createRadialGradient(-r*.34,-r*.4,r*.06,0,0,r*1.16);g.addColorStop(0,cla(k,.62));g.addColorStop(.34,cla(k,.12));g.addColorStop(.74,k);g.addColorStop(1,osc(k,.42));c.fillStyle=g;c.beginPath();c.moveTo(0,r*1.16);c.bezierCurveTo(-r*.46,r*.98,-r*1.02,r*.52,-r,-r*.04);c.bezierCurveTo(-r*.98,-r*.62,-r*.52,-r,0,-r);c.bezierCurveTo(r*.52,-r,r*.98,-r*.62,r,-r*.04);c.bezierCurveTo(r*1.02,r*.52,r*.46,r*.98,0,r*1.16);c.fill();
 en(-r*.48,-r*.5,1,-.7,()=>{c.fillStyle='rgba(255,255,255,.75)';c.beginPath();c.ellipse(0,0,r*.25,r*.11,0,0,TAU);c.fill()});letra('¥',0,0,r*1.12,'#fff',osc(k,.45),r*.1)})}
function alfiler(x,y,giro=0){en(x,y,1,giro,()=>{c.fillStyle='rgba(20,30,60,.22)';c.beginPath();c.moveTo(4,18);c.lineTo(250,34);c.lineTo(250,10);c.fill();P([[0,0],[250,-13],[250,13]],'#E9EEF7');P([[0,0],[250,1],[250,13]],'#8E9BB5');P([[0,0],[250,-13],[250,13]],null,'#3A4563',5);const g=c.createRadialGradient(286,-24,8,304,0,72);g.addColorStop(0,'#FFF3B8');g.addColorStop(.4,ORO);g.addColorStop(1,'#C9820E');disco(304,0,66,g);c.strokeStyle='#7A4A05';c.lineWidth=6;c.beginPath();c.arc(304,0,66,0,TAU);c.stroke();letra('%',304,0,74,'#5B3403')})}
function burbuja(l,q,d,s){const S=s.pasos,tb=q[2]+.5,R=284,gx=384,gy=1005;
 B.cielo(['#0A8F98','#27C3B4','#A9F2D8','#E9FBE6']);B.rayos(gx,gy,1700,24,'rgba(255,255,255,.11)',l*.05);for(let i=0;i<6;i++)A.nube(c,((i*283-l*34)%1500+1500)%1500-200,[770,1290,880,1190,1020,720][i],.6+.2*(i%3),['#C9F7E8','#EFFFF9','#D5FAEE'][i%3],1);
 B.piso(1385,['#12817F','#0A4F57','#063038']);for(let i=0;i<7;i++){c.fillStyle='rgba(255,255,255,.08)';c.beginPath();c.ellipse(90+i*160,1400+(i%2)*26,120,26,0,0,TAU);c.fill()}
 // escalones de la tasa: uno por cada suba (datos del Banco de Japón)
 const t0=.35,t1=q[1]+(q[2]-q[1])*.5;let n=0;for(let i=1;i<S.length;i++)if(l>=lerp(t0,t1,(i-1)/(S.length-2)))n=i;const ti=n?lerp(t0,t1,(n-1)/(S.length-2)):0,v=S[n][1],va=S[Math.max(0,n-1)][1],vv=lerp(va,v,ez(l,ti,.22)),av=(vv-S[0][1])/(S.at(-1)[1]-S[0][1]);
 const roto=l>=tb,px=roto?lerp(gx+R-12,gx+R-70,ez(l,tb,.12)):lerp(980,gx+R+34,av)-ez(l,tb-.24,.24,Easing.easeInCubic)*46;
 if(!roto){const hin=1+.05*av;globo(gx,gy,R*hin,'#FF3D6E',l,av*5+(l>tb-.3?6:0));alfiler(px,gy+6);
  if(l<q[2]){T('TASA DEL BANCO CENTRAL',540,178,96);T(num(v,v%1?(v*10%1?2:1):0)+'%',540,408,300,{color:ORO,p:lerp(.86,1,sp(l,ti,300,13))});tag(S[n][0],540,632,74,'#fff','#0A4F57',{p:lerp(.9,1,sp(l,ti,300,14)),a:-.02})}
  else T('LA BURBUJA',540,215,170,{p:pop(l,q[2],.7)})}
 else{const o=l-tb;c.save();c.beginPath();c.rect(0,0,W,1392);c.clip();for(let i=0;i<14;i++){const u=o-.25-hz(i+61)*.75;if(u>0)A.coin(c,80+hz(i+33)*920,700+u*u*900+u*160,34+hz(i)*14,{simbolo:'¥',spin:u*8+i,a:i})}
  for(let i=0;i<46;i++){const a=i/46*TAU+hz(i)*.5,v0=260+hz(i+7)*980,fr=1-Math.exp(-2.6*o),x=gx+Math.cos(a)*(R*.5+v0*fr*.62),y=gy+Math.sin(a)*(R*.5+v0*fr*.5)+360*o*o;if(i%2)en(x,y,.6+hz(i)*.7,i+o*(6+i%5),()=>{c.fillStyle=i%4===1?'#FF3D6E':'#D81E54';c.beginPath();c.moveTo(-46,-20);c.quadraticCurveTo(6,-54,52,-10);c.quadraticCurveTo(14,4,30,34);c.quadraticCurveTo(-24,24,-46,-20);c.fill();c.fillStyle='rgba(255,255,255,.35)';c.beginPath();c.ellipse(-8,-20,18,6,-.2,0,TAU);c.fill()});else A.coin(c,x,y,40,{simbolo:'¥',spin:o*9+i,a:i})}c.restore();
  const r=ez(o,0,.5);c.strokeStyle=`rgba(255,255,255,${1-r})`;c.lineWidth=46*(1-r)+1;c.beginPath();c.arc(gx,gy,R+r*620,0,TAU);c.stroke();c.strokeStyle=`rgba(255,210,63,${1-ez(o,0,.7)})`;c.lineWidth=16;c.lineCap='round';for(let i=0;i<16;i++){const a=i/16*TAU,z=R*.7+r*430;c.beginPath();c.moveTo(gx+Math.cos(a)*z,gy+Math.sin(a)*z);c.lineTo(gx+Math.cos(a)*(z+110*(1-r)),gy+Math.sin(a)*(z+110*(1-r)));c.stroke()}
  alfiler(px+60*ez(o,0,.4),gy+6,0);T('LA BURBUJA',540,188,112);T('ESTALLÓ',540,435,280,{color:ORO,p:pop(l,tb,.55)});tag('-48% EN 9 MESES',540,650,92,'#D81E54','#fff',{p:pop(l,tb+.28),a:-.03})}
 pie(l<q[2]?'Tasa oficial de descuento, 1989–1990. Fuente: Banco de Japón.':'Nikkei 225: del 29/12/1989 al 1/10/1990. Fuente: Nikkei (FRED).',1515)}

// ---------- 4. de 100 monedas quedan 18 ----------
function yen(x,y,r,sx=1,a=0,al=1){c.save();c.globalAlpha*=al;c.translate(x,y);c.rotate(a);c.scale(sx,1);const ani=(R,h)=>{c.beginPath();c.arc(0,0,R,0,TAU);c.arc(0,0,h,0,TAU,true)};c.fillStyle='#8A5407';c.save();c.translate(2.5,3.5);ani(r,r*.3);c.fill();c.restore();c.fillStyle=grad(c,-r,-r,r,r,['#FFF0B0','#FFCB45','#E3930F']);ani(r,r*.3);c.fill();c.strokeStyle='#B9760A';c.lineWidth=r*.09;c.beginPath();c.arc(0,0,r*.76,0,TAU);c.stroke();c.beginPath();c.arc(0,0,r*.42,0,TAU);c.stroke();c.restore()}
function cien(l,q,d,s){const n0=s.dots.count,fin=s.value,cae=n0-fin,t0=q[2]+.1,t1=q[2]+(d-q[2])*.52;
 B.cielo(['#1A0730','#45103F','#8C1D3F','#C2362F']);
 // al fondo, el perfil real del índice de 1989 a 2009
 const N=s.serie.filter(p=>p[0]<2009.3),X=y=>lerp(-20,1100,(y-N[0][0])/(N.at(-1)[0]-N[0][0])),Y=v=>1385-v*.0172;for(const [dy,k] of [[-26,'rgba(255,170,120,.10)'],[0,'rgba(22,4,34,.62)']]){c.fillStyle=k;c.beginPath();c.moveTo(-20,1420);N.forEach(p=>c.lineTo(X(p[0]),Y(p[1])+dy));c.lineTo(1100,1420);c.fill()}
 B.piso(1384,['#1B0628','#0D0316','#07010D']);c.fillStyle='rgba(255,255,255,.10)';for(let i=0;i<12;i++){const y=((i*311+l*1150)%2100)-240;c.fillRect((i*211+60)%1080,y,6,170)}
 const caidas=i=>t0+(i/cae)*(t1-t0),quedan=n0-Math.round(cae*clamp((l-t0)/(t1-t0))),pa=62,x0=112,y0=744,r=28;
 rr(c,x0-52,y0-50,9*pa+104,9*pa+100,34,'rgba(12,2,22,.55)');rr(c,x0-52,y0-50,9*pa+104,9*pa+100,34,null,'rgba(255,210,63,.35)',4);
 const orden=i=>{const f=Math.floor(i/10),col=i%10;return [x0+col*pa,y0+f*pa]};
 for(let i=0;i<n0;i++){const [x,y]=orden(i),a=sp(l,.04+(i%10+Math.floor(i/10))*.022,300,17);if(i<cae&&l>caidas(i)){c.strokeStyle='rgba(255,210,63,.30)';c.lineWidth=3;c.setLineDash([7,7]);c.beginPath();c.arc(x,y,r-4,0,TAU);c.stroke();c.setLineDash([])}else if(a>.02){const late=i>=cae&&l>t1?1+.10*Math.max(0,Math.sin((l-t1)*8))*Math.exp(-(l-t1)*1.2):1;yen(x,y,r*a*late)}}
 c.save();c.beginPath();c.rect(0,0,W,1384);c.clip();for(let i=0;i<cae;i++){const o=l-caidas(i);if(o<=0||o>1.3)continue;const [x,y]=orden(i),vx=(hz(i)-.32)*620;yen(x+vx*o,y-260*o*hz(i+4)+1750*o*o,r*1.06,Math.max(.15,Math.abs(Math.cos(o*9+i))),o*6*(hz(i)-.5))}c.restore();
 if(l<q[2]){T('EN EL PICO DE 1989',540,205,118,{p:pop(l,0,.7)});T('100 YENES',540,455,300,{color:ORO,p:pop(l,.1,.7)})}
 else{T(l>t1?'EN 2009 QUEDABAN':'DE 1989 A 2009',540,205,118,{p:l>t1?lerp(.9,1,sp(l,t1)):pop(l,q[2],.8)});T(quedan+' YENES',540,455,300,{color:l>t1?'#FF8A6B':ORO,p:l<t1?1:lerp(.86,1,sp(l,t1,260,11)),max:900});if(l>t1)tag('-82%',874,1186,92,'#fff','#A3122F',{p:pop(l,t1+.3),a:.05})}
 pie('Cálculo: 7.054,98 ÷ 38.915,87. Cierre del 10/3/2009. Fuente: Nikkei.',1515)}

// ---------- 5. el bambú tiene que crecer de 1 a 5,5 tramos ----------
const hoja=(x,y,a,s,k)=>en(x,y,s,a,()=>{c.fillStyle=k;c.beginPath();c.moveTo(0,0);c.bezierCurveTo(34,-26,92,-22,136,0);c.bezierCurveTo(92,16,36,16,0,0);c.fill();c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=3;c.beginPath();c.moveTo(8,0);c.lineTo(112,-1);c.stroke()});
function cana(x,y,w,h1,n,k){for(let i=0;i<Math.ceil(n);i++){const a=Math.min(1,n-i),h=h1*a,b=y-i*h1;if(h<4)continue;c.fillStyle=grad(c,x-w/2,0,x+w/2,0,[osc(k,.42),k,cla(k,.5),k,osc(k,.5)]);c.beginPath();c.moveTo(x-w/2,b);c.quadraticCurveTo(x-w*.44,b-h/2,x-w/2,b-h);c.lineTo(x+w/2,b-h);c.quadraticCurveTo(x+w*.44,b-h/2,x+w/2,b);c.fill();rr(c,x-w/2-7,b-h-9,w+14,18,9,osc(k,.4));rr(c,x-w/2-4,b-h-9,w+8,7,4,cla(k,.55))}}
function bambu(l,q,d,s){const f=s.factor,h1=104,b=1345,x=372,yR=b-f*h1;
 B.cielo(['#F7FBD0','#CFF08C','#7CCB62','#2C8A4B']);B.rayos(120,60,2300,20,'rgba(255,255,230,.20)',l*.02);
 for(let i=0;i<9;i++){const z=hz(i+2),X=60+i*125+z*40+Math.sin(l*.9+i)*5,w=30+z*34;c.globalAlpha=.34+z*.2;cana(X,1400,w,150+z*50,9,mix('#A5DD7C','#6CBF66',z));c.globalAlpha=1}c.fillStyle='rgba(240,255,196,.28)';c.fillRect(0,0,W,1360);
 for(let i=0;i<9;i++)hoja((hz(i+30)*1300+l*40)%1240-80,(hz(i+60)*900+l*70)%1200+120,l+i,.42,'rgba(46,140,72,.55)');
 c.fillStyle='#1C6A3E';c.beginPath();c.moveTo(0,H);c.lineTo(0,1352);c.quadraticCurveTo(300,1312,620,1346);c.quadraticCurveTo(880,1370,1080,1332);c.lineTo(1080,H);c.fill();c.fillStyle=grad(c,0,1400,0,H,['rgba(10,52,34,0)','#0A3422']);c.fillRect(0,1400,W,H-1400);c.fillStyle='#2F8F4E';for(let i=0;i<30;i++){const X=i*37+hz(i)*20,z=24+hz(i+5)*26;P([[X,1362],[X+7,1362-z],[X+16,1362]],i%2?'#2F8F4E':'#48AE5C')}
 // meta: el nivel de 1989
 const m=ez(l,.15,.5);c.save();c.setLineDash([30,18]);c.lineCap='butt';c.strokeStyle='#fff';c.lineWidth=18;c.beginPath();c.moveTo(60,yR);c.lineTo(lerp(60,1020,m),yR);c.stroke();c.strokeStyle=PAPEL;c.lineWidth=11;c.stroke();c.restore();
 // crecimiento por tramos, del nivel de 2009 (1) al de 1989 (5,5)
 const g0=q[2]+.1,g1=lerp(q[2],d,.62),pasos=[2,3,4,5,f];let n=1;pasos.forEach((v,i)=>{const t=lerp(g0,g1,i/4.6),a=i?pasos[i-1]:1;if(l>=t)n=lerp(a,v,clamp(sp(l,t,260,20),0,1.04))});
 const ta=p=>lerp(g0,g1,p/4.6);
 en(x,b,1,Math.sin(l*2.1)*.006*n,()=>{cana(0,0,166,h1,n,'#2FA24B');for(let i=1;i<=Math.floor(n+.02);i++){const a=i===1?1:clamp(sp(l,ta(i-2)+.12,240,14),0,1.15),z=i%2?1:-1;hoja(z*78,-i*h1,z>0?-.5:Math.PI+.5,a*1.05,'#2E9A4A');hoja(z*78,-i*h1,z>0?.12:Math.PI-.12,a*.86,'#57C063')}for(let i=1;i<=Math.min(5,Math.floor(n+.02));i++)letra('x'+i,0,-(i-.5)*h1-2,60*(i===1?1:clamp(sp(l,ta(i-2)+.05,260,14),0,1.12)),'#fff','#0F4A28',9)});
 grulla(812+Math.sin(l*1.4)*14,lerp(1150,985,ez(l,g0,1.5,Easing.easeInOutCubic))+Math.sin(l*2.6)*12,.78,l,{a:-.1});
 tag('PICO DE 1989',770,yR-6,72,PAPEL,'#fff',{p:pop(l,.25),a:.0});tag('MÍNIMO DE 2009',748,b-h1/2,62,'#fff','#1C6A3E',{p:pop(l,.4)});
 if(l<q[1])T('PARA RECUPERARLOS',540,205,118,{p:pop(l,0,.7)});else T('TENÍA QUE CRECER',540,205,118,{p:pop(l,q[1],.8)});
 if(l>=q[1]&&l<ta(4))T('¿CUÁNTO?',540,455,225,{p:pop(l,q[1]+.12,.6)});if(l>=ta(4))T('x'+num(f,1),540,462,340,{color:ORO,p:pop(l,ta(4),.6)});
 pie('Cálculo propio: 38.915,87 ÷ 7.054,98 = 5,5 veces.',1515)}

// ---------- 6. la grulla recorre los 34 años del índice ----------
function olas(y,l){c.fillStyle='#134A97';c.fillRect(0,y+30,W,H-y);for(let f=0;f<11;f++){const yy=y+84+f*56,u=f/10,ca=[mix('#2C74CE','#0A2A63',u),mix('#8FC0F2','#1F4C93',u),mix('#1B5BB0','#08214F',u)];for(let i=-1;i<9;i++){const x=i*152+(f%2)*76+Math.sin(l*.9+f)*9;[[86,1],[78,0],[56,1],[49,2],[28,1],[21,0]].forEach(([r,k])=>disco(x,yy,r,ca[k]))}}
 c.fillStyle=grad(c,0,1350,0,1600,['rgba(6,20,58,0)','rgba(6,20,58,.62)','rgba(6,20,58,.62)','rgba(6,20,58,0)']);c.fillRect(0,1350,W,250)}
function vuelo(l,q,d,s){const tl=Math.min(d-1.25,q[1]+1.5),D=s.serie,rec=D[0][1],fin=D.at(-1),X=a=>lerp(96,892,(a-D[0][0])/(fin[0]-D[0][0])),Y=v=>1318-v*.0139;
 B.cielo([[0,'#3FA4EE'],[.3,'#9BD8FF'],[.52,'#FFE3EC'],[.7,'#FFC9B8'],[1,'#FFC9B8']]);B.brillo(640,1240,620,'#FFF3C4',.9);for(let i=0;i<6;i++)A.nube(c,((i*263+l*28)%1480)-200,[860,1010,700,930,1110,640][i],.5+.2*(i%3),['#F3FAFF','#FFF6F6','#E9F6FF'][i%3],1);
 const p=ez(l,.12,tl-.12,Easing.easeInOutCubic),A0=lerp(D[0][0],fin[0],p),N=[];for(let i=0;i<D.length&&D[i][0]<=A0+1e-6;i++)N.push([X(D[i][0]),Y(D[i][1])]);const k=D.findIndex(v=>v[0]>A0);if(k>0){const r=(A0-D[k-1][0])/(D[k][0]-D[k-1][0]);N.push([X(A0),Y(lerp(D[k-1][1],D[k][1],r))])}const u=N.at(-1);
 c.save();c.setLineDash([24,16]);c.strokeStyle='#fff';c.lineWidth=15;c.beginPath();c.moveTo(60,Y(rec));c.lineTo(1020,Y(rec));c.stroke();c.strokeStyle=PAPEL;c.lineWidth=8;c.stroke();c.restore();
 c.fillStyle=grad(c,0,760,0,1330,['rgba(28,72,150,.62)','rgba(28,72,150,.10)']);c.beginPath();c.moveTo(N[0][0],1350);N.forEach(n=>c.lineTo(...n));c.lineTo(u[0],1350);c.fill();for(const [col,w] of [['#14234F',30],[ORO,17]]){c.strokeStyle=col;c.lineWidth=w;c.lineJoin=c.lineCap='round';c.beginPath();N.forEach((n,i)=>i?c.lineTo(...n):c.moveTo(...n));c.stroke()}
 disco(N[0][0],N[0][1],19,'#14234F');disco(N[0][0],N[0][1],11,'#fff');
 const mi=D.reduce((a,b)=>b[1]<a[1]?b:a);if(A0>mi[0]){const a=pop(l,.12+(tl-.12)*.5);disco(X(mi[0]),Y(mi[1]),19*a,'#14234F');disco(X(mi[0]),Y(mi[1]),11*a,'#fff')}
 olas(1346,l);for(const [a,t] of [[1990,'1989'],[2000,'2000'],[2009.19,'2009'],[2024.14,'2024']])T(t,clamp(X(a),104,970),1306,50);
 const lle=p>=.999,ang=lle?0:clamp(Math.atan2(u[1]-(N.at(-2)||u)[1],Math.max(8,u[0]-(N.at(-2)||[u[0]-9])[0])),-.6,.6);
 T('LO LOGRÓ EN',540,190,112,{p:pop(l,0,.7)});if(l>=q[1]-.05){T('FEB 2024',540,405,280,{color:ORO,p:pop(l,q[1],.55)})}
 T('38.916',212,728,54,{p:pop(l,.2)});
 if(p>.985){const z=ez(l,tl+.12,.45),y=872;c.strokeStyle='#14234F';c.fillStyle='#14234F';c.lineWidth=11;c.lineCap='butt';const m=490,e0=lerp(m-150,150,z),e1=lerp(m+150,842,z);if(z>0){c.beginPath();c.moveTo(e0,y);c.lineTo(e1,y);c.stroke();P([[e0-26,y],[e0+16,y-24],[e0+16,y+24]],'#14234F');P([[e1+26,y],[e1-16,y-24],[e1-16,y+24]],'#14234F')}T('34 AÑOS',m,y,104,{p:pop(l,tl+.2)});
  const o=l-(tl-.05);tag('39.099: NUEVO RÉCORD',418,600,72,PAPEL,'#fff',{p:clamp(sp(l,tl-.1,260,14),0,1.1),a:-.02});fuego(u[0]-20,u[1],190,ORO,o/.9);fuego(u[0]-20,u[1],120,PAPEL,(o-.15)/.9)}
  grulla(u[0],u[1]-66-(lle?14*Math.sin(l*4):0),.74,l,{a:ang*.7});
 pie('Nikkei 225: cierre de cada año, mínimo de 2009 y 22/2/2024 (FRED).',1515)}

// ---------- 7. el bebé del pico ya sopla 34 velitas ----------
function cochecito(x,y,s,l,giro){en(x,y,s,Math.sin(l*5)*.02,()=>{c.fillStyle='rgba(60,20,10,.28)';c.beginPath();c.ellipse(0,6,290,24,0,0,TAU);c.fill();c.strokeStyle='#4B4F6B';c.lineCap=c.lineJoin='round';c.lineWidth=18;c.beginPath();c.moveTo(-150,-80);c.lineTo(110,-250);c.moveTo(150,-80);c.lineTo(-110,-250);c.stroke();c.lineWidth=20;c.beginPath();c.moveTo(212,-296);c.quadraticCurveTo(300,-330,322,-430);c.stroke();c.strokeStyle='#E8364B';c.lineWidth=30;c.beginPath();c.moveTo(316,-402);c.lineTo(324,-442);c.stroke();
 // bebé genérico, sin rasgos: cabecita con rulo y chupete
 disco(56,-352,84,'#F4BE93');disco(14,-338,17,'#E9A777');c.strokeStyle='#6B3E22';c.lineWidth=10;c.beginPath();c.arc(66,-444,20,2.2,6.6);c.stroke();disco(100,-322,24,'#4DB6FF');disco(100,-322,13,'#DFF3FF');
 // capota y canasta
 c.fillStyle='#2F7FD6';c.beginPath();c.moveTo(0,-290);c.arc(0,-290,226,Math.PI,Math.PI*1.52);c.closePath();c.fill();for(let i=0;i<4;i++){c.fillStyle=i%2?'#5AA9F0':'#2F7FD6';c.beginPath();c.moveTo(0,-290);c.arc(0,-290,226,Math.PI+i*.41,Math.PI+(i+1)*.41);c.closePath();c.fill()}c.strokeStyle='#1B4F94';c.lineWidth=9;c.beginPath();c.arc(0,-290,226,Math.PI,Math.PI*1.52);c.stroke();
 c.fillStyle=grad(c,0,-296,0,-90,['#3B8FE6','#1F62B4','#174C8E']);c.beginPath();c.moveTo(-232,-296);c.lineTo(232,-296);c.bezierCurveTo(222,-150,130,-92,0,-92);c.bezierCurveTo(-130,-92,-222,-150,-232,-296);c.fill();rr(c,-244,-314,488,42,21,'#FFE9C2');rr(c,-244,-296,488,24,12,'#F3CF95');c.fillStyle='rgba(255,255,255,.85)';for(const [a,b] of [[-120,-210],[-10,-170],[110,-214],[50,-240],[-62,-248]])P([0,1,2,3,4,5,6,7,8,9].map(i=>[a+Math.sin(i*TAU/10)*(i%2?9:21),b-Math.cos(i*TAU/10)*(i%2?9:21)]),'#FFE27A');
 for(const wx of [-150,150])en(wx,-78,1,giro,()=>{disco(0,0,80,'#2B2D42');disco(0,0,62,'#F5F7FB');c.strokeStyle='#9AA3BC';c.lineWidth=8;for(let i=0;i<4;i++){c.rotate(TAU/8);c.beginPath();c.moveTo(-60,0);c.lineTo(60,0);c.stroke()}disco(0,0,18,'#E8364B')})})}
function torta(x,y,s,l,prende){en(x,y,s,0,()=>{c.fillStyle='rgba(90,20,10,.30)';c.beginPath();c.ellipse(0,20,380,34,0,0,TAU);c.fill();c.fillStyle='#fff';c.beginPath();c.ellipse(0,0,366,40,0,0,TAU);c.fill();c.fillStyle='#D8DEEC';c.beginPath();c.ellipse(0,9,366,36,0,0,Math.PI);c.fill();
 const piso=(w,h,b,k,g)=>{c.fillStyle=grad(c,-w/2,0,w/2,0,[cla(k,.18),k,osc(k,.24)]);c.beginPath();c.moveTo(-w/2,b-h);c.lineTo(-w/2,b);c.ellipse(0,b,w/2,30,0,Math.PI,0,true);c.lineTo(w/2,b-h);c.fill();c.fillStyle='rgba(255,255,255,.85)';for(let i=0;i<9;i++)disco(-w/2+w*(i+.5)/9,b-14+18*Math.sin(Math.PI*(i+.5)/9),13,i%2?'#FFE27A':'#FFFFFF');c.fillStyle=g;c.beginPath();c.moveTo(-w/2-10,b-h);const m=8;for(let i=0;i<m;i++){const a=-w/2-10+(w+20)*i/m,z=(w+20)/m,q=b-h+44+30*hz(i+w);c.bezierCurveTo(a,q+20,a+z,q+20,a+z,b-h+18)}c.lineTo(w/2+10,b-h);c.ellipse(0,b-h,w/2+10,34,0,0,Math.PI,true);c.fill();c.fillStyle=cla(g,.45);c.beginPath();c.ellipse(0,b-h-4,w/2-8,25,0,0,TAU);c.fill()};
 piso(600,150,-6,'#FF8FB1','#FFF3E2');piso(430,120,-164,'#FFD9E4','#E8364B');for(let i=0;i<5;i++){const a=-240+i*120;if(Math.abs(a)>215){disco(a,-186,22,'#E8364B')}}
 [['3',-92,'#2F7FD6'],['4',92,'#18A558']].forEach(([t,X,k],i)=>{const a=pop(l,prende+i*.12,.3);if(a<=0)return;en(X,-286,a,0,()=>{c.save();c.font=`400 250px ${F}`;c.textAlign='center';c.lineJoin='round';c.strokeStyle='#fff';c.lineWidth=26;c.strokeText(t,0,0);c.fillStyle=grad(c,0,-210,0,0,[cla(k,.3),k]);c.fillText(t,0,0);c.restore();c.strokeStyle='#5B3403';c.lineWidth=9;c.lineCap='round';c.beginPath();c.moveTo(0,-222);c.lineTo(0,-250);c.stroke();if(l>prende+.3+i*.12){B.brillo(0,-290,150,'#FFE9A0',.55);A.llama(c,0,-244,.36*pop(l,prende+.3+i*.12,.2),l+i*.4)}})})})}
const papelitos=(l,n,desde)=>{if(l<desde)return;const K=['#FF3D6E','#FFD23F','#18A558','#2F7FD6','#fff'];for(let i=0;i<n;i++){const o=l-desde-hz(i+80)*.5;if(o<0)continue;const x=hz(i)*1080+Math.sin(o*3+i)*34,y=-60+hz(i+20)*-300+o*(420+hz(i+40)*380);if(y>1380)continue;en(x,y,[1,Math.cos(o*8+i)],o*4+i,()=>{c.fillStyle=K[i%5];c.fillRect(-13,-8,26,16)})}};
function edad(l,q){const f=ez(l,q[2]-.22,.5,Easing.easeInOutCubic);B.cielo(['#FFB01F','#FF8A2B','#FF6A3D']);B.rayos(540,1080,1800,22,'rgba(255,240,170,.20)',l*.12);
 c.strokeStyle='#8C2B1B';c.lineWidth=5;c.beginPath();for(let x=0;x<=1080;x+=20)c.lineTo(x,-2+Math.sin(x/1080*Math.PI*3)*9);c.stroke();const K=['#FF3D6E','#2F7FD6','#18A558','#FFF3E2'];for(let i=0;i<14;i++){const x=12+i*82,y=-2+Math.sin(x/1080*Math.PI*3)*9;P([[x-29,y],[x+29,y],[x+Math.sin(l*2.4+i)*6,y+48]],K[i%4])}
 B.piso(1330,['#B8402B','#7A2320','#481318']);c.fillStyle='rgba(255,220,150,.22)';c.fillRect(0,1330,W,8);
 const xc=lerp(lerp(-420,520,ez(l,.0,.75)),-760,f);if(f<1){cochecito(xc,1344,1.18,l,xc/80);if(l<q[2]){T('NACIDO EN EL PICO',540,205,116,{p:pop(l,0,.7)});T('1989',540,450,300,{color:'#fff',p:pop(l,q[1],.6)})}}
 if(f>0){torta(lerp(1560,540,f),1330,1.0,l,q[2]+.2);papelitos(l,70,q[2]+.35);if(l>=q[2]){T('YA TENÍA',540,182,96,{p:pop(l,q[2],.8)});T('34 AÑOS',540,462,292,{color:ORO,p:pop(l,q[2]+.12,.6)})}}
 pie('Del 29/12/1989 al 22/2/2024: 34 años, 1 mes y 24 días.',1515)}

// ---------- 8. cierre: el mismo monte, de noche ----------
function noche(l){B.cielo([[0,'#0A0E33'],[.4,'#1D2C73'],[.68,'#5A5CB0'],[1,'#5A5CB0']]);B.estrellas(l,110,21);disco(838,930,118,'rgba(255,246,214,.12)');disco(838,930,82,'#FFF4D2');disco(866,908,13,'#E8D9AC');disco(812,952,19,'#E8D9AC');
 monte(470,1345,1240,410,{alto:'#4C64B4',medio:'#2C3F8C',bajo:'#151F58',nieve:'#E6EDFF',velo:'#A9BBE8'});A.hills(c,1378,56,210,120,'#101A47');agua(1345,'#1B2C70','#070B26',l,'rgba(255,240,200,.13)');orilla(938,1352,330,'#101A47','#1C2C66');pagoda(938,1350,.66,{color:'#A8324A',techo:'#0F1640'});grulla(lerp(-160,560,ez(l,.1,2.6)),1120-Math.sin(l*1.3)*26,.8,l,{a:-.08})}

export const escenas=[
 {efectos:q=>[[.05,'riser',.4],[q[1]+.05,'stamp',.6],[q[2]+.5,'chime',.4]],dibujo:gancho},
 {entra:'telon',colorEntra:'#0A0726',efectos:q=>[[.14,'data_tick',.5],[q[1]-.45,'stamp',.45],[q[2]+.3,'sub_drop',.6]],dibujo:torres},
 {entra:'barrido',colorEntra:'#0A8F98',efectos:q=>[[.35,'data_tick',.5],[q[1]+(q[2]-q[1])*.5,'radar_ping',.4],[q[2]+.5,'sub_drop',.75],[q[2]+.5,'pop',.7]],dibujo:burbuja},
 {entra:'destello',efectos:(q,d)=>[[.06,'pop',.45],[q[2]+.1,'riser',.45],[q[2]+(d-q[2])*.52,'sub_drop',.6]],dibujo:cien},
 {entra:'circulo',colorEntra:'#1C6A3E',efectos:(q,d)=>[[q[2]+.1,'pop',.5],[lerp(q[2]+.1,lerp(q[2],d,.62),2/4.6),'pop',.5],[lerp(q[2]+.1,lerp(q[2],d,.62),4/4.6),'stamp',.55]],dibujo:bambu},
 {entra:'barrido',colorEntra:'#3FA4EE',efectos:(q,d)=>[[.15,'whoosh',.5],[Math.min(d-1.25,q[1]+1.5),'chime',.6]],dibujo:vuelo},
 {entra:'telon',colorEntra:'#FF6A3D',efectos:q=>[[.1,'whoosh',.4],[q[2]+.2,'pop',.55],[q[2]+.5,'chime',.5]],dibujo:edad},
 {entra:'circulo',colorEntra:'#0A0E33',efectos:q=>[[q[3],'chime',.5]],dibujo:noche},
];
