// Dow Jones 50.539: ¿quién pesa más? · escenas ilustradas.
// Los tiempos salen de q (inicio de cada subtítulo). Puestos, pesos, alturas y tamaños salen de los precios guardados en el spec («datos»).
import * as B from '/lienzo/base.js'; import * as A from '/lienzo/arte.js';
const {c,W,H,F,T,tag,pie,ez,sp,pop,num,lerp,clamp,Easing,mix,rr,grad}=B;
export const musica='bento_warm';
const DAT=(await (await fetch('/w/spec.timed.json')).json()).datos,PR=DAT.precios,SUMA=PR.reduce((a,p)=>a+p[1],0);
const precio=n=>PR.find(p=>p[0].startsWith(n))[1],peso=n=>precio(n)/SUMA*100,puesto=n=>PR.findIndex(p=>p[0].startsWith(n))+1;
const TAU=Math.PI*2,ORO='#FFD23F',TINTA='#1A0E1E';
const osc=(k,p)=>mix(k,'#0c0818',p),cla=(k,p)=>mix(k,'#ffffff',p),suave=t=>{t=clamp(t);return t*t*(3-2*t)};
const hz=n=>{const h=Math.sin(n*127.1+311.7)*43758.5453;return h-Math.floor(h)};                 // azar fijo, 0..1
const en=(x,y,s,a,f,g=c)=>{g.save();g.translate(x,y);g.rotate(a||0);Array.isArray(s)?g.scale(s[0],s[1]):g.scale(s,s);f(g);g.restore()};
const P=(pts,f,s,lw,g=c)=>{g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();if(f){g.fillStyle=f;g.fill()}if(s){g.strokeStyle=s;g.lineWidth=lw||4;g.lineJoin='round';g.stroke()}};
const disco=(x,y,r,f,g=c)=>{g.fillStyle=f;g.beginPath();g.arc(x,y,Math.max(0,r),0,TAU);g.fill()};
const aro=(x,y,r,k,w,g=c,a=0,b=TAU)=>{g.strokeStyle=k;g.lineWidth=w;g.beginPath();g.arc(x,y,Math.max(0,r),a,b);g.stroke()};
const linea=(pts,k,w,g=c)=>{g.strokeStyle=k;g.lineWidth=w;g.lineCap=g.lineJoin='round';g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke()};
const letra=(s,x,y,z,col,bor,gr,g=c)=>{g.save();g.font=`400 ${z}px ${F}`;g.textAlign='center';g.lineJoin='round';if(bor){g.strokeStyle=bor;g.lineWidth=gr||z*.12;g.strokeText(s,x,y+z*.36)}g.fillStyle=col;g.fillText(s,x,y+z*.36);g.restore()};
const polvo=(x,y,o,n=12,r=150,k='255,240,215')=>{if(o<=0||o>.7)return;const e=Easing.easeOutCubic(o/.7);for(let i=0;i<n;i++){const a=Math.PI+(i+.5)/n*Math.PI,d=r*e*(.7+.5*hz(i));disco(x+Math.cos(a)*d*1.35,y+Math.sin(a)*d*.42,(16+22*hz(i+5))*(1-e*.55),`rgba(${k},${.75*(1-e)})`)}};
const chispas=(x,y,o,r=200,n=14,k=ORO)=>{if(o<=0||o>.6)return;const e=Easing.easeOutCubic(o/.6);c.save();c.globalAlpha=1-e*e;c.lineCap='round';c.lineWidth=13*(1-e*.5);c.strokeStyle=k;for(let i=0;i<n;i++){const a=i/n*TAU+.2,r0=r*(.45+e*.4),r1=r*(.6+e*.75);c.beginPath();c.moveTo(x+Math.cos(a)*r0,y+Math.sin(a)*r0);c.lineTo(x+Math.cos(a)*r1,y+Math.sin(a)*r1);c.stroke()}c.restore()};

// ================= dibujos propios (reciben el contexto g: así también sirven de silueta) =================
// puerta de bóveda: en negro parece un engranaje; en color se ve que es de un banco. Radio 250
function boveda(g,x,y,s,o={}){en(x,y,s,o.a,()=>{const m=(r,a)=>grad(g,-r,-r,r,r,a);
 for(let i=0;i<12;i++){g.save();g.rotate(i*TAU/12);rr(g,-32,-250,64,110,15,grad(g,-32,0,32,0,['#53668A','#EAF1FA','#A3B5CF','#465877']));rr(g,-26,-245,52,10,5,'rgba(255,255,255,.55)');g.restore()}
 disco(0,0,216,'#3D4D6C',g);disco(0,0,209,m(209,['#F6FAFF','#AEBFD7','#56698B']),g);
 for(let i=0;i<24;i++){const a=(i+.5)*TAU/24;disco(Math.cos(a)*192,Math.sin(a)*192,8.5,'#4C5E7E',g);disco(Math.cos(a)*192-2,Math.sin(a)*192-2.5,5,'#E9F0FA',g)}
 disco(0,0,176,'#3D4D6C',g);disco(0,0,171,m(171,['#54678A','#8EA3C2','#DCE6F2']),g);
 aro(0,0,150,'#8A5203',22,g);aro(0,0,150,m(150,['#FFF3BC','#FFC93C','#C67F0B']),16,g);
 disco(0,0,137,m(137,['#DDE6F1','#94A8C5','#566A8C']),g);g.save();g.beginPath();g.arc(0,0,137,0,TAU);g.clip();g.strokeStyle='rgba(255,255,255,.16)';g.lineWidth=3;for(let i=0;i<36;i++){g.rotate(TAU/36);g.beginPath();g.moveTo(0,0);g.lineTo(137,0);g.stroke()}g.restore();
 g.save();g.rotate(o.rueda||0);aro(0,0,80,'#8A5203',21,g);aro(0,0,80,m(80,['#FFF0AE','#FFC634','#B9760A']),14,g);
 for(let i=0;i<5;i++){g.save();g.rotate(i*TAU/5);rr(g,-12,-126,24,126,10,'#8A5203');rr(g,-8,-126,16,126,8,grad(g,-8,0,8,0,['#C98410','#FFE48F','#B9760A']));disco(0,-126,23,'#8A5203',g);disco(0,-126,19,grad(g,-14,-142,14,-110,['#FFF3BC','#FFBF2B','#A8670A']),g);g.restore()}
 disco(0,0,42,'#8A5203',g);disco(0,0,37,m(37,['#FFF3BC','#FFC634','#B9760A']),g);disco(0,0,17,'#7A4A05',g);disco(-13,-14,7,'rgba(255,255,255,.85)',g);g.restore();
 g.lineCap='round';aro(0,0,201,'rgba(255,255,255,.7)',8,g,Math.PI*1.1,Math.PI*1.45)},g)}

// teléfono genérico, sin marca; (x,y) centro
function telefono(g,x,y,w,h,o={}){const m=Math.min(w,h),r=m*.15,b=m*.042;en(x,y,1,o.a,()=>{
 if(!o.sinSombra)rr(g,-w/2+10,-h/2+14,w,h,r,'rgba(10,6,25,.32)');for(const [u,v] of [[-.24,.1],[-.1,.1]])rr(g,-w/2-m*.018,h*u,m*.04,h*v,4,'#3A4258');rr(g,w/2-m*.022,-h*.18,m*.04,h*.14,4,'#3A4258');
 rr(g,-w/2,-h/2,w,h,r,grad(g,-w/2,-h/2,w/2,h/2,['#F2F5FA','#8C97AE','#DDE3EE','#5A647B']));rr(g,-w/2+b*.4,-h/2+b*.4,w-b*.8,h-b*.8,r*.92,'#0C0F1C');
 g.save();g.beginPath();g.roundRect(-w/2+b,-h/2+b,w-2*b,h-2*b,r*.8);g.clip();g.fillStyle=grad(g,-w/2,-h/2,w/2,h/2,o.pant||['#36C5F0','#4D6BFF','#B04DFF','#FF6FA8']);g.fillRect(-w/2,-h/2,w,h);if(o.dentro)o.dentro(g,w-2*b,h-2*b);
 if(!o.sinReflejo){g.fillStyle='rgba(255,255,255,.10)';g.beginPath();g.moveTo(-w*.1,-h/2);g.lineTo(w*.32,-h/2);g.lineTo(-w*.12,h/2);g.lineTo(-w*.54,h/2);g.fill()}g.restore();
 if(o.sinIsla);else if(w<h)rr(g,-m*.13,-h/2+b*1.9,m*.26,m*.066,m*.033,'#0C0F1C');else rr(g,-w/2+b*1.9,-m*.13,m*.066,m*.26,m*.033,'#0C0F1C')},g)}
const iconos=(g,w,h)=>{const K=['#FFD23F','#FF6B5A','#7DF0B2','#fff','#FF9F43','#5AD1FF','#C9A4FF','#FFE8A8'],z=w*.19;for(let i=0;i<12;i++){const x=-w/2+w*.09+(i%3)*(w*.315),y=-h*.06+Math.floor(i/3)*z*1.42;rr(g,x,y,z,z,z*.26,K[(i*3+1)%8]);g.globalAlpha=.5;disco(x+z/2,y+z/2,z*.24,'#fff',g);g.globalAlpha=1}
 rr(g,-w*.41,-h*.36,w*.82,h*.24,w*.08,'rgba(255,255,255,.92)');linea([[-.33,-.17],[-.2,-.22],[-.08,-.195],[.06,-.26],[.18,-.25],[.33,-.325]].map(p=>[p[0]*w,p[1]*h]),'#19B36B',w*.032,g)};

// chip genérico; medio lado 150, con patitas 186
function chip(g,x,y,s,o={}){en(x,y,s,o.a,()=>{for(let k=0;k<4;k++){g.save();g.rotate(k*Math.PI/2);for(let i=0;i<7;i++){const X=-114+i*38;rr(g,X-9,-188,18,50,6,grad(g,X-9,0,X+9,0,['#A67C1E','#FFE9A6','#B98A20']))}g.restore()}
 rr(g,-142,-138,300,300,30,'rgba(2,8,8,.35)');rr(g,-150,-150,300,300,30,grad(g,-150,-150,150,150,['#4A6078','#22324A','#111B2B']),'#7F9BBD',6);disco(-120,-120,10,'#FFD23F',g);rr(g,-106,-106,212,212,22,'#0A111C');
 g.save();g.beginPath();g.roundRect(-92,-92,184,184,14);g.clip();g.fillStyle=grad(g,-92,-92,92,92,['#FFF08A','#FF9A3C','#F0437A','#6D3BFF']);g.fillRect(-92,-92,184,184);for(let i=0;i<16;i++)rr(g,-85+(i%4)*44,-85+Math.floor(i/4)*44,38,38,7,`rgba(255,255,255,${.08+.3*Math.abs(Math.sin(hz(i)*6+(o.l||0)*3))})`);g.restore()},g)}

// lupa genérica; radio del aro 118
function lupa(g,x,y,s,o={}){en(x,y,s,o.a,()=>{g.save();g.rotate(Math.PI/4);rr(g,108,-28,170,56,28,grad(g,0,-28,0,28,['#FFB56B','#F0622D','#9C2B1B']));rr(g,100,-19,40,38,8,grad(g,0,-19,0,19,['#fff','#A9B6CB','#5B6885']));g.restore();disco(0,0,122,'#4A5570',g);disco(0,0,116,grad(g,-116,-116,116,116,['#fff','#B9C5D8','#66738F']),g);disco(0,0,90,'#4A5570',g);
 const v=g.createRadialGradient(-26,-30,8,0,0,88);v.addColorStop(0,'#F2FCFF');v.addColorStop(.55,'#A5E1FF');v.addColorStop(1,'#4DAEE8');disco(0,0,86,v,g);g.lineCap='round';aro(0,0,62,'rgba(255,255,255,.9)',13,g,Math.PI*1.05,Math.PI*1.4)},g)}

// zapatilla deportiva genérica; mira a la derecha, largo 300, y = piso
function zapatilla(g,x,y,s,k='#FF5A3C'){en(x,y,s,0,()=>{g.fillStyle='#fff';g.beginPath();g.moveTo(-150,-34);g.lineTo(150,-34);g.quadraticCurveTo(168,-4,138,0);g.lineTo(-134,0);g.quadraticCurveTo(-160,-6,-150,-34);g.fill();rr(g,-146,-14,290,10,5,'#C9D2E4');
 g.fillStyle=grad(g,0,-170,0,-30,[cla(k,.3),k,osc(k,.2)]);g.beginPath();g.moveTo(-148,-34);g.lineTo(-146,-120);g.bezierCurveTo(-140,-166,-92,-172,-64,-158);g.bezierCurveTo(-44,-112,-4,-104,34,-96);g.bezierCurveTo(100,-84,148,-76,150,-34);g.fill();g.fillStyle=osc(k,.35);g.beginPath();g.moveTo(94,-34);g.bezierCurveTo(98,-62,118,-72,136,-68);g.bezierCurveTo(148,-58,150,-48,150,-34);g.fill();
 for(let i=0;i<4;i++)linea([[-52+i*25,-124+i*10],[-30+i*25,-98+i*8]],'#fff',9,g);disco(-108,-86,16,'rgba(255,255,255,.55)',g)},g)}
function hamburguesa(g,x,y,s){en(x,y,s,0,()=>{rr(g,-110,-48,220,46,[10,10,30,30],grad(g,0,-48,0,0,['#F2A64B','#C9752A']));rr(g,-120,-80,240,38,19,grad(g,0,-80,0,-42,['#8A4A2A','#5A2A18']));P([[-116,-84],[116,-84],[84,-58],[52,-78],[14,-54],[-30,-78],[-70,-58]],'#FFD23F',null,0,g);g.strokeStyle='#5CC05A';g.lineWidth=17;g.lineCap='round';g.beginPath();for(let i=0;i<=24;i++){const X=-112+i*9.3;g.lineTo(X,-92+Math.sin(i*1.5)*7)}g.stroke();g.fillStyle=grad(g,0,-190,0,-100,['#FFC777','#E8933A']);g.beginPath();g.moveTo(-114,-102);g.bezierCurveTo(-118,-200,118,-200,114,-102);g.closePath();g.fill();for(const [a,b] of [[-60,-140],[-20,-160],[26,-146],[64,-134],[0,-128],[-84,-120]])en(a,b,1,a*.01,()=>{g.fillStyle='#FFF3D6';g.beginPath();g.ellipse(0,0,9,5.5,0,0,TAU);g.fill()},g)},g)}
function tarjeta(g,x,y,s,a=0){en(x,y,s,a,()=>{rr(g,-150,-95,300,190,24,grad(g,-150,-95,150,95,['#5B7BFF','#7A3BE0','#E0439A']));rr(g,-120,-44,58,44,9,'#FFD98A');linea([[-120,-22],[-62,-22]],'#B98A20',3,g);linea([[-91,-44],[-91,0]],'#B98A20',3,g);for(let i=0;i<4;i++)rr(g,-120+i*64,28,48,14,7,'rgba(255,255,255,.85)');rr(g,-120,58,110,10,5,'rgba(255,255,255,.55)')},g)}
function caja(g,x,y,s){en(x,y,s,0,()=>{P([[-130,-150],[0,-112],[0,0],[-130,-38]],'#C98A46',null,0,g);P([[130,-150],[0,-112],[0,0],[130,-38]],'#A66B30',null,0,g);P([[-130,-150],[0,-190],[130,-150],[0,-112]],'#E8B273',null,0,g);P([[-84,-164],[40,-126],[40,-92],[70,-101],[70,-134],[-50,-174]],'#FFF1D6',null,0,g)},g)}

// el puesto 1, tapado: queda arriba a la derecha hasta que se revela
const tapado=l=>B.sinControl(()=>{const v=1+.05*Math.sin(l*5);c.save();c.shadowColor=ORO;c.shadowBlur=16+8*Math.sin(l*5);rr(c,806,44,238,74,37,'#0B0614',ORO,5);c.restore();T('N.º 1:',834,82,46,{align:'left',stroke:null});T('?',984,81,64*v,{color:ORO,stroke:null,a:Math.sin(l*3)*.12})});

// ================= 1. la feria: cae lo más pesado y el índice sube =================
function noria(x,y,r,giro,o={}){const n=o.n||12,k=o.color||'#8A4FD0';linea([[x-r*.52,y+r*1.28],[x,y],[x+r*.52,y+r*1.28]],o.pata||'#4A2480',r*.075);
 aro(x,y,r,k,r*.05);aro(x,y,r*.86,k,r*.03);for(let i=0;i<n;i++){const a=giro+i*TAU/n;linea([[x,y],[x+Math.cos(a)*r,y+Math.sin(a)*r]],k,r*.022)}disco(x,y,r*.1,ORO);disco(x,y,r*.055,'#fff');
 for(let i=0;i<n*3;i++){const a=giro+i*TAU/(n*3);disco(x+Math.cos(a)*r,y+Math.sin(a)*r,r*.027,(i+Math.floor((o.l||0)*5))%3?'#FFE9A0':'#fff')}
 for(let i=0;i<n;i++){const a=giro+i*TAU/n,X=x+Math.cos(a)*r,Y=y+Math.sin(a)*r;if(o.cabina)o.cabina(i,X,Y);else{const q=['#FF5A7A','#FFB03A','#3CC8C0','#8FA2FF'][i%4],z=r*.13;linea([[X,Y],[X,Y+z*.6]],k,r*.02);rr(c,X-z,Y+z*.55,z*2,z*1.35,z*.45,q);rr(c,X-z*.72,Y+z*.78,z*1.44,z*.5,z*.18,'rgba(255,240,190,.9)')}}}
function carpa(x,b,w,h,k,l){const n=8;c.save();c.beginPath();c.rect(x-w/2,b-h*.52,w,h*.52);c.clip();for(let i=0;i<n;i++){c.fillStyle=i%2?k:'#FFF1D6';c.fillRect(x-w/2+i*w/n,b-h*.52,w/n+1,h*.52)}c.fillStyle='rgba(30,8,50,.28)';c.fillRect(x-w/2,b-h*.52,w,h*.1);c.restore();
 for(let i=0;i<n;i++)P([[x,b-h],[x-w*.56+i*w*1.12/n,b-h*.52],[x-w*.56+(i+1)*w*1.12/n,b-h*.52]],i%2?osc(k,.12):'#FFF8E8');for(let i=0;i<n;i++){c.fillStyle=i%2?'#FFF8E8':k;c.beginPath();c.arc(x-w*.56+(i+.5)*w*1.12/n,b-h*.52,w*.07,0,Math.PI);c.fill()}linea([[x,b-h],[x,b-h-46]],'#FFE9A0',6);P([[x,b-h-46],[x+48+Math.sin(l*6)*6,b-h-34],[x,b-h-20]],ORO)}
const guirnalda=(l,y0=14)=>{for(const [a,b,h] of [[-30,560,80],[540,1110,86]]){c.strokeStyle='#2B1147';c.lineWidth=5;c.beginPath();for(let i=0;i<=20;i++){const u=i/20;c.lineTo(lerp(a,b,u),y0+h*4*u*(1-u))}c.stroke();for(let i=1;i<9;i++){const u=i/9,x=lerp(a,b,u),y=y0+h*4*u*(1-u)+12,on=.6+.4*Math.sin(l*6+i*2),k=['#FF6B8A','#FFD23F','#6FE3D0','#9DB2FF'][i%4];B.brillo(x,y+5,42,k,.5*on);disco(x,y+5,10,k);disco(x-3,y+2,3.5,'#fff')}}};
function feria(l,q,d,s){const {desde:v0,valor:v1,marca:m}=s,yb=1216,yt=806,Y=v=>lerp(yb,yt,(v-v0)/(v1-v0));
 const tc=q[1]-.14,tg=tc+.34,tp=q[2]+.36,tz=q[3]-.14,z=ez(l,tz,.75,Easing.easeInOutCubic),Z=lerp(1,1.6,z),R=.82,gx=317;
 const gy=lerp(918+Math.sin(l*3)*8*(l<tc?1:0),1048,ez(l,tc,tg-tc,Easing.easeInCubic)),fr=clamp((gy-978)/70),rot=lerp(.13,-.13,fr);
 const su=ez(l,tg,tp-tg,Easing.easeOutQuad),bote=l>tp?Math.abs(Math.sin((l-tp)*13))*34*Math.exp(-(l-tp)*5):0,py=lerp(yb,yt,su)+bote,pas=py<=Y(m)+6;
 const tem=l>tg?Math.sin((l-tg)*58)*13*Math.exp(-(l-tg)*7):0;
 B.cielo([[0,'#130A45'],[.34,'#4A1583'],[.58,'#C2327F'],[.68,'#FF7F5C'],[1,'#FF7F5C']]);B.estrellas(l,80,13);
 c.save();c.translate(540,lerp(960,1012,z));c.scale(Z,Z);c.translate(-lerp(540,gx,z),-lerp(960,1048,z)+tem);
 B.brillo(540,1290,720,'#FFC27A',.65); noria(500,915,288,l*.32,{l,color:'#7C46C4'});carpa(66,1294,330,330,'#E8364B',l);carpa(1030,1294,300,280,'#2FA9B8',l+1);
 c.fillStyle=grad(c,0,1288,0,1560,['#6A2A72','#34124C','#1B082C']);c.fillRect(-400,1288,1900,900);for(const [a,b,k] of [[250,1400,'#FF6B8A'],[840,1380,'#FFB03A'],[560,1700,'#7C46C4'],[120,1760,'#FF6B8A'],[960,1660,'#FFB03A']])B.brillo(a,b,330,k,.20);c.strokeStyle='rgba(255,200,150,.14)';c.lineWidth=4;for(let i=0;i<9;i++){c.beginPath();c.moveTo(-400,1312+i*i*7);c.lineTo(1500,1312+i*i*7);c.stroke()}
 // torre: abajo, el cierre del 18; arriba, el del 24
 c.fillStyle='rgba(20,4,34,.4)';c.beginPath();c.ellipse(850,1296,140,18,0,0,TAU);c.fill();rr(c,850-88,1246,176,50,12,'#8E1F4F');rr(c,850-66,734,132,524,24,grad(c,784,0,916,0,['#FFF8E6','#FFE8B8']),'#E8364B',11);
 for(let i=0;i<11;i++)for(const e of [-1,1]){const on=(i+Math.floor(l*7))%2;disco(850+e*66,756+i*46,8.5,on?'#FFF3B0':'#FF9A3C')}
 rr(c,850-17,776,34,462,17,'#2A1238');if(yb-py>4)rr(c,850-12,py,24,yb-py+14,12,grad(c,0,yt,0,yb,['#FFD23F','#FF6B3C','#FF2D6E']));for(let v=49600;v<50540;v+=100)linea([[850+28,Y(v)],[850+46,Y(v)]],'#B07A4A',5);
 linea([[778,Y(m)],[850+20,Y(m)]],pas?'#FF2D6E':'#8E1F4F',9);rr(c,850-50,py-18,100,36,11,ORO,TINTA,6);
 en(850,704,1,l>tp?Math.sin((l-tp)*34)*.16*Math.exp(-(l-tp)*3.2):0,()=>{c.fillStyle=grad(c,-60,0,60,0,['#FFF0AE','#FFC634','#B9760A']);c.beginPath();c.arc(0,20,58,Math.PI,0);c.lineTo(70,40);c.lineTo(-70,40);c.fill();disco(0,46,13,'#8A5203');disco(0,-42,11,'#FFE08A');c.lineCap='round';aro(0,20,42,'rgba(255,255,255,.75)',8,c,Math.PI*1.15,Math.PI*1.45)});
 if(z<.25)tag('50.000',672,Y(m),56,pas?ORO:'#fff',TINTA,{p:(1-z*4)*(1+(pas?.16*Math.exp(-Math.max(0,l-tg-.42*(tp-tg))*5):0))});if(l>tp-.02&&z<.25)tag('50.539',672,yt,56,'#fff','#C2185B',{p:pop(l,tp)*(1-z*4)});chispas(850,700,l-tp,200,14);
 // palanca y silueta
 P([[585,1248],[528,1298],[642,1298]],'#3A1456');P([[585,1248],[585,1298],[642,1298]],'#260A3C');en(585,1262,1,rot,()=>{rr(c,-372,-13,638,28,14,grad(c,0,-13,0,15,['#FFC777','#C9752A']));rr(c,-366,-44,196,34,17,grad(c,0,-44,0,-10,['#FF6B7F','#C41E46']));rr(c,190,-34,84,24,10,'#FFB03A')});disco(585,1262,13,'#FFE9A0');
 polvo(gx,1280,l-tg,14,210);B.incognita(g=>boveda(g,gx,gy,R*(1+.035*z*Math.sin(l*5)),{a:.12}),l,{x:gx,y:gy,size:270,brillo:ORO});c.restore();
 if(z<.98)guirnalda(l,14-z*200);
 if(l<tz+.12){const a=1-ez(l,tz,.12);T('DOW JONES',540,190,116,{alpha:a});T('50.539',540,432,316,{color:ORO,alpha:a,p:l<tp?.94:lerp(.94,1,sp(l,tp,260,10))});tag('¿QUIÉN PESA MÁS?',500,646,76,'#fff','#7A1F8E',{p:a*(1+.03*Math.sin(l*5)),a:-.02})}
 else{T('LA EMPRESA QUE',540,186,104,{p:pop(l,tz+.08,.75)});T('MÁS PESA',540,430,244,{color:ORO,p:l<q[4]?.88*pop(l,tz+.1,.75):lerp(.88,1,sp(l,q[4],280,10))});if(l>q[5]-.05)tag('NO ES LA QUE PIENSAS',540,620,88,'#fff','#C2185B',{p:pop(l,q[5]-.05),a:-.03})}
 pie(l<tz+.12?'Cierre del 24/12/2026: +1,9% en la semana. Fuente: S&P, vía FRED.':'El Dow Jones reúne a 30 grandes empresas de EE. UU.',1515)}

// ================= 2. el ascensor: de la más valiosa al puesto 9 =================
function ascensor(l,q,d,s){const t0=q[2]-.28,t1=t0+.85,f=lerp(1,puesto('APPLE'),ez(l,t0,t1-t0,Easing.easeInOutCubic)),n=Math.round(f),Hf=640,y0=690,reb=l>t1?Math.sin((l-t1)*24)*15*Math.exp(-(l-t1)*6.5):0;
 B.cielo(['#1591DA','#5FC8F3','#CDF2FF','#F3FCFF']);B.brillo(880,330,430,'#FFF6CF',.9);for(let i=0;i<8;i++)A.nube(c,((i*263+l*24)%1400)-160,((i*371-f*170)%1900+1900)%1900-60,.7+.35*(i%3),'#fff',.9);
 for(let k=Math.floor(f)-2;k<=Math.ceil(f)+1;k++){const y=y0+(k-f)*Hf-reb*.4;if(y>H+40||y+Hf<-40)continue;
  if(k<1){if(k===0){rr(c,410,y+Hf-250,260,250,14,grad(c,410,0,670,0,['#F0A52A','#C77A12']));rr(c,-20,y+Hf-54,1120,70,0,'#0A4A73');linea([[180,y+Hf-54],[180,y+Hf-270]],'#0A4A73',10);disco(180,y+Hf-276,13,Math.sin(l*8)>0?'#FF4D4D':'#8E1F2F')}continue}
  c.fillStyle=k%2?'#0F6FA6':'#0D6397';c.fillRect(0,y,W,Hf);for(const x of [22,830])for(const yy of [58,346]){rr(c,x,y+yy,228,254,14,grad(c,x,y+yy,x+228,y+yy+254,['#BDF0FF','#62C3EE','#2C8FC9']));c.save();c.beginPath();c.roundRect(x,y+yy,228,254,14);c.clip();P([[x+40,y+yy-10],[x+110,y+yy-10],[x-10,y+yy+230],[x-80,y+yy+230]],'rgba(255,255,255,.35)');c.restore()}
  c.fillStyle='#EAF4FA';c.fillRect(0,y-18,W,38);c.fillStyle='#9FC1D6';c.fillRect(0,y+20,W,10);
  const va=clamp((y+330-770)/110)*clamp((1330-(y+330))/110);if(va>.02)B.sinControl(()=>{c.save();c.globalAlpha=va;T(k,136,y+322,k>9?190:250,{color:'#fff',max:230});if(k>1){const p=PR[k-1];rr(c,834,y+232,222,196,20,'#fff','#0A4A73',7);T(p[0],945,y+280,54,{stroke:null,color:'#0A4A73',max:190});T(num(p[1]/SUMA*100,1)+'%',945,y+364,96,{stroke:null,color:'#E8541F',max:200})}else{rr(c,834,y+232,222,196,20,'#0B0614',ORO,7);T('?',945,y+330,160,{color:ORO,stroke:null})}c.restore()})}
 // hueco, rieles y cabina de vidrio
 if(f>0){const top=Math.max(0,y0+(1-f)*Hf);c.fillStyle='rgba(6,34,60,.86)';c.fillRect(276,top,528,H-top);for(const x of [292,776]){c.fillStyle=grad(c,x-9,0,x+9,0,['#5B7C98','#DCEBF5','#5B7C98']);c.fillRect(x-9,top,18,H-top)}c.fillStyle='rgba(140,190,220,.35)';for(let i=-1;i<8;i++){const y=((i*320-(f%1)*Hf)%2560+2560)%2560-200;if(y>top)c.fillRect(292,y,484,12)}}
 for(const x of [522,558])linea([[x+Math.sin(l*40)*(l>t0&&l<t1?2:0),Math.max(-20,y0+(1-f)*Hf-60)],[x,716]],'#C9DDEA',8);
 en(540,1012+reb,1,l>t0&&l<t1?Math.sin(l*30)*.004:0,()=>{rr(c,-236,-300,472,600,26,grad(c,0,-300,0,300,['#FFF0C2','#FFD98A','#F5B14C']));B.brillo(0,-250,230,'#FFFFFF',.9);rr(c,-90,-286,180,16,8,'#fff');c.fillStyle='rgba(180,96,20,.28)';c.beginPath();c.ellipse(0,262,170,24,0,0,TAU);c.fill();
  telefono(c,0,2,262,500,{dentro:iconos});linea([[-214,70],[-150,70]],'#C77A12',12);linea([[214,70],[150,70]],'#C77A12',12);
  c.fillStyle='rgba(255,255,255,.16)';P([[-236,-120],[-60,-300],[40,-300],[-236,-10]],'rgba(255,255,255,.2)');rr(c,-236,-300,472,600,26,null,'#F08A1C',22);rr(c,-252,-322,504,40,14,grad(c,0,-322,0,-282,['#FFC04A','#E07A10']));rr(c,-252,282,504,42,14,grad(c,0,282,0,324,['#FFC04A','#C9660A']))});
 c.fillStyle=grad(c,0,1330,0,1560,['rgba(4,24,46,0)','rgba(4,24,46,.72)','rgba(4,24,46,.86)']);c.fillRect(0,1330,W,H-1330);
 // puertas del ascensor: abren la escena
 const p=ez(l,.04,.42,Easing.easeInOutCubic);if(p<1)for(const e of [-1,1]){const x=e<0?-540*p:540+540*p;c.fillStyle=grad(c,x,0,x+540,0,e<0?['#8FA1BA','#DCE5F0','#A9B8CC']:['#A9B8CC','#DCE5F0','#8FA1BA']);c.fillRect(x,0,540,H);c.fillStyle='#4A5A74';c.fillRect(e<0?x+528:x,0,12,H);for(let i=0;i<4;i++){c.fillStyle='rgba(60,78,104,.22)';c.fillRect(x+60+i*120,0,8,H)}}
 if(l<q[1]-.06)T('¿APPLE?',540,372,330,{p:pop(l,.14,.6),color:ORO});
 else if(l<t0){T('LA MÁS VALIOSA DEL DOW',540,195,108,{p:pop(l,q[1]-.06,.8),max:900});T('5 BILLONES',540,396,250,{color:ORO,p:pop(l,q[1]+.12,.6)});tag('DE DÓLARES EN LA BOLSA',540,592,70,'#fff','#0A4A73',{p:pop(l,q[1]+.4)})}
 else{T('PUESTO '+n,540,345,300,{color:ORO,p:l>t1?lerp(.92,1,sp(l,t1,260,11)):.92});if(l>t1)tag('PESA '+num(peso('APPLE'),1)+'%',540,582,104,'#fff','#0A4A73',{p:pop(l,t1+.05),a:-.02})}
 if(l>.4)tapado(l);
 pie(l<t0?'5,02 millones de millones: acciones (SEC) × precio del 24/12/2026.':'Puesto según su peso, 24/12/2026. Fuente: State Street.',1515)}

// ================= 3. la escalera: los 30 pesos, de mayor a menor =================
const CAM=[0,3,6,9,12,15,18,21,23];
function escalera(l,q,d,s){const n0=PR.length,x0=52,an=976/n0,k=57,b=1330,ts=q[1]-.16,th=q[1]+.12,dt=.105,j=clamp((l-th)/dt,0,CAM.length-1),i=Math.min(CAM.length-2,Math.floor(j)),u=j-i,fin=l>=th+dt*(CAM.length-1),h=v=>v/SUMA*100*k;
 const X=a=>x0+(a+.5)*an,top=a=>b-h(PR[a][1]);
 B.cielo(['#02110F','#063A35','#0B6A55','#12A071']);
 // circuito de fondo
 c.lineJoin='round';for(let i=0;i<13;i++){const y=130+i*112,x1=140+hz(i)*420,x2=x1+90,e=i%2?1:-1,x3=640+hz(i+9)*300;c.strokeStyle='rgba(120,255,190,.17)';c.lineWidth=7;const R=[[-20,y],[x1,y],[x2,y+e*70],[x3,y+e*70],[x3+60,y+e*20],[1100,y+e*20]];c.beginPath();R.forEach((p,z)=>z?c.lineTo(...p):c.moveTo(...p));c.stroke();disco(x1,y,12,'rgba(120,255,190,.35)');disco(x3,y+e*70,12,'rgba(120,255,190,.35)');
  const t=(l*.55+hz(i+3))%1*(R.length-1),a=Math.floor(t),w=t-a,p=[lerp(R[a][0],R[a+1][0],w),lerp(R[a][1],R[a+1][1],w)];B.brillo(p[0],p[1],46,'#B6FF7A',.8);disco(p[0],p[1],8,'#EFFFD0')}
 B.brillo(540,1180,700,'#7DFFB0',.22);c.fillStyle=grad(c,0,b,0,H,['#062B28','#021110','#010807']);c.fillRect(0,b,W,H-b);c.fillStyle='#7DFFB0';c.fillRect(0,b-3,W,6);
 const sal=a=>sp(l,.05+a*.016,230,18);
 for(let a=0;a<n0;a++){const H1=h(PR[a][1])*sal(a),x=x0+a*an+2.5,w=an-5,act=l>th&&CAM.includes(a)&&l>=th+dt*CAM.indexOf(a)&&l<th+dt*CAM.indexOf(a)+.22,es=fin&&a===s.puesto-1;if(!a){c.save();c.shadowColor=ORO;c.shadowBlur=22;rr(c,x-2,b-H1,w+4,H1,[9,9,0,0],'#0B0614',ORO,4);c.restore()}else rr(c,x,b-H1,w,H1,[7,7,0,0],es?grad(c,0,b-H1,0,b,['#FFE27A','#FF8A3C']):act?'#F4FFD8':grad(c,0,b-570,0,b,['#D7FF8A','#4FE08A','#128C5E']))}
 if(l>.3)B.sinControl(()=>T('?',X(0)+4,top(0)-50,92,{color:ORO,a:Math.sin(l*3)*.1}));
 // el chip salta de barra en barra
 const g=ez(l,ts,th-ts,Easing.easeInOutCubic),ch=.50,al=186*ch;let x=lerp(540,X(0)+34,g),y=lerp(1010,top(0)-al,g),z=lerp(1.22*Math.min(1,sp(l,.08,220,13)),ch,g),a=lerp(Math.sin(l*2)*.05,0,g);
 if(l>=th){x=lerp(X(CAM[i]),X(CAM[i+1]),u)+34*(1-Math.min(1,j));y=lerp(top(CAM[i]),top(CAM[i+1]),u)-al-Math.sin(Math.PI*u)*70*(fin?0:1);a=(i+u)*Math.PI/2;if(fin){x=X(23);y=top(23)-al-Math.abs(Math.sin((l-th-dt*8)*12))*26*Math.exp(-(l-th-dt*8)*6);a=0}}
 if(z>.02)chip(c,x,y,z,{a,l});
 if(fin){const o=l-th-dt*8;chispas(X(23),top(23)-al,o,190,12,ORO);tag(num(peso('NVIDIA'),1)+'%',X(23)-8,top(23)-2*al-64,84,'#fff','#0B5A48',{p:pop(l,th+dt*8+.1)})}
 if(l<ts+.12)T('¿Y NVIDIA?',540,372,300,{p:pop(l,.06,.6),color:ORO});else{const v=CAM[Math.round(j)]+1;T('PUESTO '+v,540,345,300,{color:ORO,p:fin?lerp(.92,1,sp(l,th+dt*8,260,11)):.92});if(fin)tag('DE '+n0,540,580,120,'#fff','#0B5A48',{p:pop(l,th+dt*8+.05),a:-.02})}
 tapado(l);pie('Peso de las 30 acciones, según su precio del 24/12/2026.',1515)}

// ================= 4. el supermercado: una acción de cada empresa =================
function estantes(l){const x0=-((l*70)%240);B.cielo(['#F59A14','#FFC23A','#FFE08A']);for(let i=0;i<4;i++){const x=((i*330-l*70)%1320+1320)%1320-160;rr(c,x-110,26,220,20,10,'#FFF9E3');B.brillo(x,60,230,'#FFFDF0',.55)}
 rr(c,-10,700,1100,500,0,'#C96B12');for(let f=0;f<3;f++){const b=846+f*164;c.fillStyle='#A8520A';c.fillRect(0,b-150,W,150);for(let i=0;i<20;i++){const j=i+Math.floor(l*70/240)*4,x=x0+i*60+((i%4)*0),t=hz(j*3.7+f*11),h=62+t*62,K=['#FF6B5A','#4FC3C7','#FFF1D6','#7B61D9','#F7D046','#62C370','#FF9FB5','#3E8EDE'][Math.floor(hz(j*1.9+f*5)*8)];if(t<.33)disco(x+27,b-34,27,K);if(t<.33){rr(c,x+9,b-66,36,16,6,osc(K,.25))}else{rr(c,x+3,b-h,48,h,t>.7?14:5,K);rr(c,x+3,b-h*.68,48,h*.3,0,'rgba(255,255,255,.55)')}}c.fillStyle='#FFE9B8';c.fillRect(0,b,W,18);c.fillStyle='rgba(90,36,0,.35)';c.fillRect(0,b+18,W,9);for(let i=0;i<7;i++)rr(c,((i*180-l*70)%1260+1260)%1260-90,b+1,62,16,4,i%2?'#fff':'#FF5A3C')}
 c.fillStyle='rgba(255,196,80,.30)';c.fillRect(0,700,W,500);c.fillStyle=grad(c,0,1188,0,H,['#FFF3D2','#F2CF8E','#C99447','#8A5A22']);c.fillRect(0,1188,W,H-1188);c.strokeStyle='rgba(150,90,20,.30)';c.lineWidth=4;for(let i=-9;i<14;i++){const x=((i*150-l*110)%3450+3450)%3450-1200;c.beginPath();c.moveTo(540+(x-540)*.8,1188);c.lineTo(540+(x-540)*2.6,H);c.stroke()}for(const y of [1236,1312,1430,1600,1800]){c.beginPath();c.moveTo(0,y);c.lineTo(W,y);c.stroke()}}
const COMPRA=[['NIKE','NIKE','#FF7A4A'],['NVIDIA','NVIDIA','#2FB58A'],['GOOGLE','ALPHABET','#4C8DFF'],['APPLE','APPLE','#C77DFF'],['?','GOLDMAN',null]];
function carrito(l,q,d){estantes(l);const kp=.6,tl=q[5]-.04,cae=i=>i<4?q[2]-.05+i*(q[4]-q[2]-.15)/4:tl-.3,hund=l>tl?14*(1-Math.exp(-(l-tl)*9)*Math.cos((l-tl)*26)):0,tem=l>tl?Math.sin((l-tl)*56)*12*Math.exp(-(l-tl)*7):0,ent=lerp(-840,0,ez(l,0,.65,Easing.easeOutBack)),b=1222+hund,ri=1092+hund,zm=ez(l,tl-.12,.55,Easing.easeInOutCubic),Z=lerp(1,1.13,zm);
 c.save();c.translate(ent+lerp(0,132,zm)+420,1352+tem);c.scale(Z,Z);c.translate(-420,-1352);c.fillStyle='rgba(110,60,10,.30)';c.beginPath();c.ellipse(420,1354,370,24,0,0,TAU);c.fill();
 P([[108,ri],[746,ri],[714,b+8],[166,b+8]],'rgba(70,90,120,.24)');
 const rot=[];COMPRA.forEach(([n,cl,k],i)=>{const t=cae(i),u=(l-t)/.3;if(u<=0)return;const p=precio(cl),h=p*kp,w=108,x=172+i*w,y=lerp(-h-200,b,u>=1?1:u*u)-(u>=1?Math.abs(Math.sin((l-t-.3)*20))*12*Math.exp(-(l-t-.3)*10):0),m=x+w/2-3;
  if(k){rr(c,x,y-h,w-7,h,6,grad(c,x,0,x+w,0,[cla(k,.28),k,osc(k,.25)]));if(h>60)rr(c,x+8,y-h+8,w-23,h-16,6,'rgba(255,255,255,.26)');if(i===0)zapatilla(c,m,y-h,.34,'#E8364B');if(i===1)chip(c,m,y-h/2,.2);if(i===2)lupa(c,m-8,y-h/2-8,.32);if(i===3)telefono(c,m,y-h/2,66,134,{sinSombra:1});if(u>=1)rot.push([n,num(p),m,Math.min(y-h,ri-16),l-t-.3])}
  else{c.save();c.shadowColor=ORO;c.shadowBlur=30+12*Math.sin(l*6);rr(c,x,y-h,w-2,h,9,'#0B0614',ORO,6);c.restore();B.sinControl(()=>letra('?',m,y-h*.6,190,ORO))}});
 // alambre
 c.lineCap='round';const G='#3E5472',L='#EAF2FA',M='rgba(62,84,114,.75)';for(let i=0;i<=10;i++){const u=i/10,p=[lerp(108,746,u),ri],q2=[lerp(166,714,u),b+8];linea([p,q2],M,9);linea([p,q2],L,4)}for(let i=1;i<=2;i++){const u=i/3,y=lerp(ri,b+8,u),x1=lerp(108,166,u),x2=lerp(746,714,u);linea([[x1,y],[x2,y]],M,9);linea([[x1,y],[x2,y]],L,4)}
 linea([[98,ri],[756,ri]],G,26);linea([[98,ri],[756,ri]],L,13);linea([[166,b+8],[714,b+8]],G,20);linea([[166,b+8],[714,b+8]],L,10);
 linea([[104,ri],[62,ri-118]],G,24);linea([[66,ri-118],[24,ri-118]],'#C41E46',36);linea([[66,ri-118],[24,ri-118]],'#FF5A6E',21);linea([[166,b+8],[124,1300+hund*.4],[712,1300+hund*.4],[694,b+8]],G,18);
 for(const x of [172,664]){const Y0=1324;disco(x,Y0,33,'#2A3448');disco(x,Y0,21,'#C9D6E6');en(x,Y0,1,-l*4,()=>{for(let i=0;i<3;i++){c.rotate(TAU/3);rr(c,-3,-18,6,18,3,'#5B7090')}});disco(x,Y0,7,'#FF5A6E')}
 for(const [n,v,x,y,o] of rot){const a=pop(o,.0,.5);if(a>0)B.sinControl(()=>en(x,y-6,a,0,()=>{letra(n,0,-84,37,'#fff',TINTA,10);letra(v,0,-35,60,ORO,TINTA,13)}))}
 polvo(420,1342,l-tl,14,340);c.restore();
 c.fillStyle=grad(c,0,1370,0,1560,['rgba(90,44,0,0)','rgba(90,44,0,.55)','rgba(70,32,0,.62)']);c.fillRect(0,1370,W,H-1370);
 if(l<q[2]-.05){T('EL DOW ES COMO',540,188,112,{p:pop(l,.05,.75)});if(l>q[1]-.05)T('UN CARRITO',540,410,255,{p:pop(l,q[1]-.05,.6)})}
 else if(l<q[4]-.1){T('1 ACCIÓN',540,320,246,{p:pop(l,q[2]-.05,.6)});if(l>q[3]-.05)T('DE CADA EMPRESA',540,528,128,{p:pop(l,q[3]-.05,.7)})}
 else{T('PESA MÁS',540,190,108,{p:pop(l,q[4]-.1,.7)});T('LA MÁS CARA',540,425,224,{p:pop(l,tl,.6)})}
 tapado(l);pie('El Dow pondera por precio (S&P Dow Jones). En USD, 24/12/2026.',1515)}

// ================= 5. la pista: en Apple cabrían 21 =================
function pista(l,q,d,s){B.cielo(['#3D0B52','#A3177A','#FF4F8B','#FFB08A']);const cy=1030;for(let i=9;i>0;i--){aro(540,cy,((i*130+l*95)%1170),`rgba(255,255,255,${.13*(1-((i*130+l*95)%1170)/1170)})`,26)}B.rayos(540,cy,1700,18,'rgba(255,225,170,.09)',-l*.12);
 const N=s.caben,ce=126,w=7*ce+34,h=3*ce+34,ap=ez(l,q[2]-.18,.5,Easing.easeOutBack),ch=ez(l,q[1]-.05,.5,Easing.easeInOutCubic),mv=ez(l,q[2]-.12,.42,Easing.easeInOutCubic),t0=q[3]-.1,vu=ez(l,q[4]-.16,.42,Easing.easeInOutCubic),n=l<t0?1:Math.min(N,1+Math.floor((l-t0)/.026)),ce0=[540-3*ce,cy-ce],pos=i=>[540-3*ce+(i%7)*ce,cy-ce+Math.floor(i/7)*ce];
 if(ap>.01&&vu<1)en(540,cy,lerp(1.7,1,Math.min(1,ap))*(ap>1?ap:1)*(1-.45*vu),0,()=>{c.globalAlpha=Math.min(1,ap*1.6)*(1-vu);telefono(c,0,0,w+38,h+38,{pant:['#FFF6FB','#FFE3EF','#FFD0B8'],sinReflejo:1,sinIsla:1});c.strokeStyle='rgba(163,23,122,.22)';c.lineWidth=4;c.setLineDash([12,10]);for(let i=1;i<7;i++){c.beginPath();c.moveTo(-3.5*ce+i*ce,-1.5*ce);c.lineTo(-3.5*ce+i*ce,1.5*ce);c.stroke()}for(let i=1;i<3;i++){c.beginPath();c.moveTo(-3.5*ce,-1.5*ce+i*ce);c.lineTo(3.5*ce,-1.5*ce+i*ce);c.stroke()}c.setLineDash([])});
 const an=ch*(1-mv);if(an>.02){c.save();c.globalAlpha=an;c.setLineDash([30,24]);aro(540,1010,284,'rgba(255,255,255,.85)',9,c,l*.4,l*.4+TAU);c.setLineDash([]);for(let i=0;i<4;i++){const a=Math.PI/4+i*Math.PI/2,r0=236-22*Math.sin(l*9),r1=r0-108;A.flecha(c,540+Math.cos(a)*r0,1010+Math.sin(a)*r0,540+Math.cos(a)*r1,1010+Math.sin(a)*r1,34,ORO,ch)}c.restore()}
 // las copias, en negro: al final se juntan todas en la incógnita
 for(let i=1;i<n&&vu<1;i++){const [px,py]=pos(i),a=pop(l,t0+(i-1)*.026,.2);negra(lerp(px,540,vu),lerp(py,1012,vu),.215*a)}
 // la incógnita: enorme primero, después a escala y otra vez enorme
 const m=ch*(1-vu),x=lerp(lerp(540,ce0[0],mv),540,vu),y=lerp(lerp(1010,ce0[1],mv),1012,vu),z=lerp(lerp(1.12*Math.min(1,.75+.25*sp(l,.02,200,12)),.215,ch),1.2*(1+.03*Math.sin(l*7)),vu);
 B.incognita(g=>{boveda(g,x,y,z,{a:m*1.2+vu*Math.sin(l*3)*.12})},l,{x,y,size:lerp(350,84,m),brillo:m>.6?'#FF4F8B':vu>.5?ORO:'#fff'});
  if(l<q[1]-.05)T('¿DE QUIÉN ES?',540,330,220,{p:pop(l,.05,.6),color:ORO});
 else if(l<q[2]-.1){T('UNA EMPRESA',540,186,108,{p:pop(l,q[1]-.05,.75)});T('PEQUEÑA',540,440,256,{color:ORO,p:pop(l,q[1]+.1,.6)})}
 else if(l>q[4]-.1){T('¿YA SABES',540,218,168,{p:pop(l,q[4]-.1,.7)});T('CUÁL ES?',540,496,256,{color:ORO,p:pop(l,q[4]+.08,.6)})}
 else{T('EN APPLE CABRÍAN',540,188,114,{p:pop(l,q[2]-.1,.8)});if(l>t0)T(String(n),540,450,330,{color:ORO,p:n<N?.94:lerp(.94,1,sp(l,t0+.026*(N-1),280,10))});if(n>=N)tag('SEGÚN LO QUE VALEN EN LA BOLSA',540,672,58,'#fff','#A3177A',{p:pop(l,t0+.026*(N-1)+.15)})}
 pie('Apple: USD 5,02 billones. La incógnita: 0,236 billones (24/12/2026).',1515)}
// copia en negro de la silueta (engranaje de 12 dientes), con «?» chico
function negra(x,y,s){en(x,y,s,0,()=>{c.fillStyle='#0B0614';for(let i=0;i<12;i++){c.save();c.rotate(i*TAU/12);c.beginPath();c.roundRect(-34,-252,68,112,15);c.fill();c.restore()}disco(0,0,216,'#0B0614')});if(s>.12)B.sinControl(()=>T('?',x,y,74,{color:ORO,stroke:null}))}

// ================= 6. la revelación: la puerta de una bóveda =================
const lingote=(x,y,s,g=c)=>en(x,y,s,0,()=>{P([[-86,0],[-60,-58],[60,-58],[86,0]],'#E79F1B',null,0,g);P([[-60,-58],[-38,-82],[84,-82],[60,-58]],'#FFF0A8',null,0,g);P([[60,-58],[84,-82],[110,-26],[86,0]],'#B87408',null,0,g);P([[-56,-10],[-42,-46],[42,-46],[56,-10]],'#FFCB45',null,0,g)},g);
function accion(x,y,s,a,v,l,de='1 ACCIÓN',k='#1746C9'){en(x,y,s,a,()=>{rr(c,-262,-162,540,350,16,'rgba(8,8,40,.40)');rr(c,-270,-175,540,350,16,grad(c,-270,-175,270,175,['#FFFDF2','#FFF1CF','#F7DFA6']));rr(c,-250,-155,500,310,10,null,'#B9860A',8);rr(c,-236,-141,472,282,8,null,'#E3BE5C',4);
 for(const [u,w] of [[-1,-1],[1,-1],[-1,1]])en(u*226,w*131,1,Math.PI/4,()=>rr(c,-14,-14,28,28,4,'#B9860A'));B.sinControl(()=>{letra(de,0,-98,66,'#7A4A05');T('USD '+Math.round(v),0,8,166,{color:k,stroke:'#fff',sw:14,max:432})});linea([[-186,112],[-20,112]],'#C9A24A',6);P([[184,132],[220,132],[230,186],[202,170],[174,186]],'#B3261E');disco(202,118,31,'#D9382C');disco(202,118,21,'#F2604F')})}
function revelacion(l,q,d,s){const rev=ez(l,.05,.26),ta=q[1]+.42,ab=ez(l,ta,.75,Easing.easeInOutCubic),tp=q[2]+.12,cx=540,cy=1012,z=1.18;
 B.cielo(['#071A5E','#1338B0','#2E63F0','#5E9BFF']);B.rayos(cx,cy,1800,22,'rgba(255,214,90,.26)',l*.16);B.brillo(cx,cy,760,'#FFD86B',.35+.35*ab);
 c.fillStyle=grad(c,0,1296,0,H,['#0A1F6B','#050F3C','#030824']);c.fillRect(0,1296,W,H-1296);c.fillStyle='#FFD23F';c.fillRect(0,1292,W,7);
 // marco y tesoro
 if(ab>0){disco(cx,cy,262*z,'#0A1645');disco(cx,cy,250*z,grad(c,0,cy-300,0,cy+300,['#7E93B4','#D5E0EE','#5C6F90']));c.save();c.beginPath();c.arc(cx,cy,218*z,0,TAU);c.clip();const g=c.createRadialGradient(cx,cy,20,cx,cy,240*z);g.addColorStop(0,'#FFFBE0');g.addColorStop(.45,'#FFD95A');g.addColorStop(1,'#B9680A');c.fillStyle=g;c.fillRect(0,600,W,900);for(let f=0;f<3;f++)for(let i=0;i<5-f;i++)lingote(cx-4*88+i*176+f*88,cy+216-f*64,.98);c.restore();for(let i=0;i<12;i++){const a=i*TAU/12;disco(cx+Math.cos(a)*236*z,cy+Math.sin(a)*236*z,9,'#0A1645')}}
 // puerta: gira la rueda y se abre sobre la bisagra izquierda
 const an=ab*1.95,co=Math.cos(an),bx=cx-226*z;c.save();c.translate(bx,cy);c.transform(1,-.10*Math.sin(an)*Math.sign(co||1),0,1,0,0);c.scale(Math.abs(co)<.05?.05*Math.sign(co||1):co,1);c.translate(226*z,0);
 if(rev<1)B.incognita(g=>boveda(g,0,0,z*1.04,{rueda:0}),l,{x:0,y:0,size:350,rev});if(rev>=1){if(ab>0&&co<.99){c.save();c.translate(-26*Math.sin(an),0);disco(0,0,216*z,'#2A3856');c.restore()}if(co>0)boveda(c,0,0,z*lerp(1.12,1,sp(l,.3,200,12)),{rueda:-ez(l,q[1]-.35,ta-q[1]+.35,Easing.easeInOutCubic)*4.4});else{disco(0,0,214*z,grad(c,-200,0,200,0,['#8A9DBB','#4C5E7E','#7E93B4']));aro(0,0,170*z,'#3D4D6C',14);aro(0,0,90*z,'#3D4D6C',14)}}c.restore();
 chispas(cx,cy,l-.08,470,20,'#fff');if(l>ta){for(let i=0;i<26;i++){const u=((l-ta)*.7+hz(i))%1;if((l-ta)*.7+hz(i)<1&&hz(i)>.6)continue;disco(cx+(hz(i+9)-.5)*820,1290-u*700,5+7*hz(i+2),`rgba(255,240,170,${.85*(1-u)})`)}}
 // sale una acción, con su precio
 const u=ez(l,tp,.6,Easing.easeOutBack);const ap=q[3]+.42,w=ez(l,ap,.45,Easing.easeOutBack);if(l>tp)accion(lerp(cx+20,cx-32,w),lerp(1080,1062,u)-34*w+Math.sin(l*2.2)*6,lerp(.2,1.24,u)-.06*w,lerp(-.5,-.05,u)+Math.sin(l*1.7)*.015,s.precio,l);if(l>ap)accion(lerp(1400,818,w),1234+Math.sin(l*2.2+1)*5,.56,.07+Math.sin(l*1.9)*.015,precio('APPLE'),l,'APPLE','#C2335B');
 if(l<q[1]-.03){T('ES UN',540,184,112,{p:pop(l,.1,.7)});T('BANCO',540,438,316,{color:ORO,p:pop(l,.22,.55)})}
 else if(l<q[2]-.05){T('GOLDMAN',540,280,248,{p:pop(l,q[1]-.03,.6)});T('SACHS',540,525,248,{color:ORO,p:pop(l,q[1]+.16,.6)})}
 else{T('GOLDMAN SACHS',540,192,126,{p:pop(l,q[2]-.05,.8)});T('PUESTO 1',540,414,256,{color:ORO,p:pop(l,q[2]+.08,.6)});tag('PESA '+num(s.peso,1)+'% DEL DOW',540,606,92,'#fff','#1338B0',{p:pop(l,q[2]+.5),a:-.02})}
 pie(l<q[2]-.05?'Banco de inversión de EE. UU.':'Cierre: USD 819,19 (24/12/2026). Peso en el índice: State Street.',1515)}

// ================= 7. el subibaja: ni las tres juntas lo levantan =================
function arbol(x,y,s,k){en(x,y,s,0,()=>{rr(c,-14,-90,28,90,8,'#8A5A34');for(const [a,b,r] of [[-46,-120,58],[46,-124,56],[0,-176,70],[0,-112,58]])disco(a+5,b+8,r,osc(k,.2));for(const [a,b,r] of [[-46,-124,54],[46,-128,52],[0,-182,66],[0,-116,52]])disco(a,b,r,k);for(const [a,b,r] of [[-58,-140,22],[-16,-208,28],[40,-146,20]])disco(a,b,r,cla(k,.28))})}
function subibaja(l,q,d,s){const ta=q[1]-.02,tn=lerp(q[1],q[2],.52),tg=q[2]+.02,G=peso('GOLDMAN'),E=[['APPLE',ta],['NVIDIA',tn],['ALPHABET',tg]],b=1322;
 B.cielo(['#2BB3EE','#8FDDF8','#E3F8FF']);B.brillo(170,250,420,'#FFF3B8',.95);disco(170,250,0,'#FFE27A');for(let i=0;i<5;i++)A.nube(c,((i*297+l*30)%1420)-170,[660,250,760,430,600][i],[.8,.6,.95,.7,.5][i],'#fff',.95);
 A.hills(c,1230,220,240,l*6,'#8AD66B');A.hills(c,1276,150,190,300+l*6,'#5DBB55');arbol(70,1290,1.15,'#3FA653');arbol(1004,1262,.95,'#4DB65C');arbol(890,1244,.6,'#5BC269');
 c.fillStyle=grad(c,0,1282,0,H,['#6FCB4E','#3E9A3F','#1F6A35','#124A2A']);c.beginPath();c.moveTo(0,H);c.lineTo(0,1296);c.quadraticCurveTo(540,1262,1080,1296);c.lineTo(1080,H);c.fill();for(let i=0;i<34;i++){const x=hz(i)*1080,y=1330+hz(i+7)*560;linea([[x,y],[x-7,y-20]],'rgba(200,245,140,.45)',5);linea([[x+4,y],[x+13,y-17]],'rgba(200,245,140,.45)',5)}for(let i=0;i<9;i++){const x=60+i*124,y=1356+(i%3)*8;for(let j=0;j<5;j++)disco(x+Math.cos(j*TAU/5)*9,y+Math.sin(j*TAU/5)*9,6.5,i%2?'#fff':'#FFB6D0');disco(x,y,6,ORO)}
 // cada empresa que cae sacude la tabla; la última casi la levanta
 let an=.165;const tr=tg+.3+.72;for(const [i,t] of [[0,ta+.3],[1,tn+.3],[2,tg+.3]]){const o=l-t;if(o>0)an-=[.05,.085,.175][i]*Math.exp(-o*(i===2?1.2:6))*Math.max(0,Math.sin(Math.min(Math.PI,o*(i===2?Math.PI/.72:10))))}if(l>tr)an+=.022*Math.sin((l-tr)*30)*Math.exp(-(l-tr)*7);const tem=l>tr?Math.sin((l-tr)*56)*10*Math.exp(-(l-tr)*7):0;
 const px=528,py=1234,L=410,pt=(u,v)=>[px+u*Math.cos(an)-v*Math.sin(an),py+u*Math.sin(an)+v*Math.cos(an)];
 c.save();c.translate(0,tem);P([[px,1218],[px-78,b],[px+78,b]],'#E8364B');P([[px,1218],[px,b],[px+78,b]],'#B3203A');rr(c,px-100,b-8,200,20,10,'#8E1F2F');
 en(px,py,1,an,()=>{rr(c,-L-40,-16,2*L+80,32,16,grad(c,0,-16,0,16,['#FFD66B','#E08A1C']));rr(c,-L-40,-16,2*L+80,9,5,'rgba(255,255,255,.4)');for(const e of [-1,1])rr(c,e*(L-28)-74,-30,148,20,10,'#3D6BE0');
  // Goldman, sentado a la derecha
  boveda(c,L-52,-30-250*.6,.6,{a:0,rueda:l*.6});
  const col=(y,o)=>lerp(y-900,y,Math.min(1,o/.3)**2);
  if(l>ta)telefono(c,-L+34,col(-30-72,l-ta),276,142,{sinSombra:1,dentro:(g,w,h)=>{for(let i=0;i<8;i++)rr(g,-w*.36+(i%4)*w*.2,-h*.3+Math.floor(i/4)*h*.36,w*.13,w*.13,8,['#FFD23F','#fff','#7DF0B2','#FF9F43'][i%4])}});
  if(l>tn)chip(c,-L+34,col(-30-144-84,l-tn),.45,{l});
  if(l>tg)lupa(c,-L+20,col(-30-144-168-84,l-tg),.72,{a:-.12})});
 disco(px,py,20,'#8E1F2F');disco(px,py,10,'#FFC0C8');for(const t of [ta,tn,tg])chispas(px-L+34,py-120,l-t-.3,150,10,'#fff');polvo(px+L-52,b+4,l-tr,12,190,'235,255,215');c.restore();
 let su=0;for(const [n,t] of E)if(l>t+.26)su+=peso(n);
 T('GOLDMAN PESA MÁS QUE',540,190,108,{p:pop(l,.05,.8)});
 [['APPLE',200,ta],['NVIDIA',522,tn],['GOOGLE',856,tg]].forEach(([n,x,t],i)=>tag(n,x,345,96,['#C77DFF','#FF9A3C','#4C8DFF'][i],'#fff',{p:pop(l,t),a:[-.03,.02,-.02][i],max:330}));B.sinControl(()=>{if(l>tn)T('+',361,345,96,{p:pop(l,tn)});if(l>tg)T('+',686,345,96,{p:pop(l,tg)})});
 const f=l>tg+.3;if(su)T('= '+num(su,1)+'%',540,540,190,{p:f?lerp(.92,1,sp(l,tg+.3,260,11)):.92});chispas(834,800,l-tr,250,16,'#fff');T(num(G,1)+'%',834,812,l>tr?230:190,{color:ORO,p:l>tr?pop(l,tr,.75):pop(l,.2,.7),max:390})
 pie('Peso en el Dow, 24/12/2026: 4,1% + 1,7% + 3,4% contra 9,6%.',1515)}

// ================= 8. cierre: otra feria, de día, con una empresa en cada cabina =================
function cierre(l){B.cielo(['#0A6C78','#17A79B','#8FE0B0','#FFE3A0']);B.rayos(540,1112,1700,24,'rgba(255,250,210,.15)',l*.08);B.brillo(540,1112,620,'#FFF6C8',.55);A.hills(c,1372,90,230,l*8,'#0F7F78');c.fillStyle=grad(c,0,1340,0,H,['#0C6A66','#064744','#032B2B']);c.fillRect(0,1340,W,H-1340);
 const D=[g=>telefono(g,0,0,40,74,{sinSombra:1}),g=>chip(g,0,0,.19),g=>lupa(g,-7,-7,.29),g=>A.avion(g,2,0,.088),g=>hamburguesa(g,0,36,.36),g=>tarjeta(g,0,0,.27,-.12),g=>caja(g,0,36,.36),g=>zapatilla(g,0,24,.27,'#FF5A3C')],K=['#FFF3D6','#D9F5FF','#FFE1EA','#E6E0FF','#FFF3D6','#D9F5FF','#FFE1EA','#E6E0FF'];
 noria(540,1108,176,l*.42,{n:8,l,color:'#F0622D',pata:'#C8431B',cabina:(i,x,y)=>{const a=pop(l,.1+i*.06,.2);if(a<.02)return;en(x,y,a,Math.sin(l*2+i)*.05,()=>{disco(4,7,57,'rgba(4,50,50,.35)');disco(0,0,56,['#E8364B','#F2A01E','#2F6FE0','#7B3FD0'][i%4]);disco(0,0,47,K[i]);D[i](c)})}})}

export const escenas=[
 {efectos:q=>[[.04,'riser',.35],[q[1]+.2,'sub_drop',.75],[q[2]+.36,'chime',.65],[q[4],'stamp',.5]],dibujo:feria},
 {entra:'corte',efectos:q=>[[q[1]+.1,'chime',.4],[q[2]-.28,'riser',.35],[q[2]+.57,'stamp',.55]],dibujo:ascensor},
 {entra:'barrido',colorEntra:'#02110F',efectos:q=>[...CAM.slice(1).map((_,i)=>[q[1]+.12+(i+1)*.105,'data_tick',.42]),[q[1]+.98,'stamp',.5]],dibujo:escalera},
 {entra:'circulo',colorEntra:'#F59A14',efectos:q=>[...[0,1,2,3].map(i=>[q[2]+.25+i*(q[4]-q[2]-.15)/4,'pop',.45]),[q[5]-.04,'sub_drop',.75]],dibujo:carrito},
 {entra:'telon',colorEntra:'#3D0B52',efectos:q=>[[q[1]-.05,'whoosh',.45],[q[3]-.1,'riser',.35],[q[3]+.42,'stamp',.55],[q[4]-.1,'sub_drop',.6]],dibujo:pista},
 {entra:'destello',efectos:q=>[[0,'stamp',.75],[.06,'chime',.6],[q[1],'sub_drop',.5],[q[1]+.42,'whoosh',.5],[q[2]+.2,'chime',.5],[q[3]+.42,'paper_flip',.55]],dibujo:revelacion},
 {entra:'barrido',colorEntra:'#2BB3EE',efectos:q=>[[q[1]+.28,'pop',.6],[(q[1]*.48+q[2]*.52)+.3,'pop',.6],[q[2]+.32,'pop',.6],[q[2]+1.04,'sub_drop',.7],[q[2]+1.06,'chime',.45]],dibujo:subibaja},
 {entra:'circulo',colorEntra:'#0A6C78',efectos:q=>[[.1,'pop',.45],[q[3],'chime',.5]],dibujo:cierre},
];
