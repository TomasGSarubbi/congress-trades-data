// Meta: 45 millones de dólares por día · escenas ilustradas.
// Los tiempos salen de q (inicio de cada subtítulo). Las cifras y las cantidades dibujadas salen de «datos», en el spec.
import * as B from '/lienzo/base.js'; import * as A from '/lienzo/arte.js';
const {c,W,H,F,T,tag,pie,ez,sp,pop,num,lerp,clamp,Easing,mix,rr,grad}=B;
export const musica='cyber_grid';
const DAT=(await (await fetch('/w/spec.timed.json')).json()).datos,RL=DAT.reality_labs;
const PORDIA=RL.perdida_operativa/DAT.dias,GASTO=(RL.ventas+RL.perdida_operativa)/RL.ventas,PUBLI=DAT.ingresos_publicidad/DAT.ingresos_totales*100,PERSONA=DAT.ingresos_por_persona_usd;
const TAU=Math.PI*2,ORO='#FFD23F',TINTA='#1A0E1E';
const osc=(k,p)=>mix(k,'#0c0818',p),cla=(k,p)=>mix(k,'#ffffff',p);
const hz=n=>{const h=Math.sin(n*127.1+311.7)*43758.5453;return h-Math.floor(h)};                 // azar fijo, 0..1
const en=(x,y,s,a,f,g=c)=>{g.save();g.translate(x,y);g.rotate(a||0);Array.isArray(s)?g.scale(s[0],s[1]):g.scale(s,s);f(g);g.restore()};
const P=(pts,f,g=c,s,lw)=>{g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();if(f){g.fillStyle=f;g.fill()}if(s){g.strokeStyle=s;g.lineWidth=lw||4;g.lineJoin='round';g.stroke()}};
const disco=(x,y,r,f,g=c)=>{g.fillStyle=f;g.beginPath();g.arc(x,y,Math.max(0,r),0,TAU);g.fill()};
const elip=(x,y,rx,ry,f,g=c,a=0)=>{g.fillStyle=f;g.beginPath();g.ellipse(x,y,Math.max(0,rx),Math.max(0,ry),a,0,TAU);g.fill()};
const linea=(pts,k,w,g=c)=>{g.strokeStyle=k;g.lineWidth=w;g.lineCap=g.lineJoin='round';g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke()};
const letra=(s,x,y,z,col,g=c,al='center')=>{g.save();g.font=`400 ${z}px ${F}`;g.textAlign=al;g.fillStyle=col;g.fillText(s,x,y+z*.36);g.restore()};
const usd=(x,y,r,o={})=>A.coin(c,x,y,r,{simbolo:'$',...o});
const chispas=(x,y,o,r=200,n=14,k=ORO)=>{if(o<=0||o>.6)return;const e=Easing.easeOutCubic(o/.6);c.save();c.globalAlpha=1-e*e;c.lineCap='round';c.lineWidth=13*(1-e*.5);c.strokeStyle=k;for(let i=0;i<n;i++){const a=i/n*TAU+.2,r0=r*(.45+e*.4),r1=r*(.6+e*.75);c.beginPath();c.moveTo(x+Math.cos(a)*r0,y+Math.sin(a)*r0);c.lineTo(x+Math.cos(a)*r1,y+Math.sin(a)*r1);c.stroke()}c.restore()};
const golpe=(l,t,a=14,f=46,k=7)=>l>t?Math.sin((l-t)*f)*a*Math.exp(-(l-t)*k):0;                    // sacudón que se apaga

// ================= dibujos propios =================
// visor de realidad virtual genérico: en negro parece una cartera. Ancho 568, de -326 a 150 de alto
const carcasa=g=>{g.beginPath();g.moveTo(-190,-128);g.bezierCurveTo(-80,-148,80,-148,190,-128);g.bezierCurveTo(262,-116,284,-68,284,-4);g.bezierCurveTo(284,74,256,140,176,149);g.bezierCurveTo(122,155,92,146,66,122);g.bezierCurveTo(40,100,-40,100,-66,122);g.bezierCurveTo(-92,146,-122,155,-176,149);g.bezierCurveTo(-256,140,-284,74,-284,-4);g.bezierCurveTo(-284,-68,-262,-116,-190,-128);g.closePath()};
const cristal=g=>{g.beginPath();g.moveTo(-172,-96);g.bezierCurveTo(-70,-112,70,-112,172,-96);g.bezierCurveTo(230,-86,248,-52,248,-6);g.bezierCurveTo(248,58,224,108,166,115);g.bezierCurveTo(126,119,104,112,80,88);g.bezierCurveTo(48,62,-48,62,-80,88);g.bezierCurveTo(-104,112,-126,119,-166,115);g.bezierCurveTo(-224,108,-248,58,-248,-6);g.bezierCurveTo(-248,-52,-230,-86,-172,-96);g.closePath()};
function visor(g,x,y,s,o={}){const l=o.l||0;en(x,y,s,o.a,g=>{g.lineCap='butt';
 // aro que rodea la cabeza y correa de arriba
 for(const [k,w] of [['#241F4E',66],[grad(g,-230,0,230,0,['#5A5FA6','#A4ACE8','#7F87CC','#4A4E92']),52]]){g.strokeStyle=k;g.lineWidth=w;g.beginPath();g.ellipse(0,-88,226,206,0,Math.PI*.98,TAU*1.01);g.stroke()}
 g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=5;g.setLineDash([20,16]);g.beginPath();g.ellipse(0,-88,212,192,0,Math.PI*1.04,TAU*.98);g.stroke();g.setLineDash([]);
 rr(g,-45,-326,90,214,34,'#241F4E');rr(g,-38,-319,76,206,28,grad(g,-38,0,38,0,['#6D74BE','#C3C9F8','#6D74BE']));for(let i=0;i<4;i++)rr(g,-20,-286+i*38,40,14,7,'rgba(36,31,78,.55)');
 // espuma y brazos
 g.fillStyle='#1B1838';g.beginPath();g.moveTo(-214,-100);g.bezierCurveTo(-180,-176,180,-176,214,-100);g.lineTo(200,-60);g.lineTo(-200,-60);g.fill();
 for(const e of [-1,1]){rr(g,e*268-27,-120,54,122,24,'#241F4E');rr(g,e*268-20,-113,40,108,19,grad(g,0,-113,0,-5,['#FFFFFF','#B9C2DE']));disco(e*268,-60,9,'#7A84AE',g)}
 // carcasa y frente de vidrio
 g.save();carcasa(g);g.strokeStyle='#241F4E';g.lineWidth=13;g.stroke();g.fillStyle=grad(g,-120,-140,90,160,['#FFFFFF','#F1F4FC','#CBD3E8','#98A3C6']);g.fill();g.restore();
 g.save();cristal(g);g.fillStyle=grad(g,0,-110,0,120,['#1B0F4A','#3A1A86','#0B0826']);g.fill();g.clip();
 if(!o.simple){const m=grad(g,0,-110,0,40,['#22105E','#7A2BC4','#FF5FA8','#FFB45E']);g.fillStyle=m;g.fillRect(-260,-120,520,172);disco(0,14,66,grad(g,0,-52,0,60,['#FFF2A8','#FFC23E','#FF5F7E']),g);g.fillStyle='#22105E';g.save();g.beginPath();g.arc(0,14,66,0,TAU);g.clip();for(let i=0;i<4;i++)g.fillRect(-80,2+i*14,160,3+i*2);g.restore();
  g.fillStyle=grad(g,0,40,0,120,['#2A1172','#0C0730']);g.fillRect(-260,44,520,90);g.strokeStyle='#4DF0FF';g.lineWidth=3.5;for(let i=-9;i<=9;i++){g.beginPath();g.moveTo(i*12,44);g.lineTo(i*62,124);g.stroke()}for(let i=0;i<5;i++){const u=((i/5+l*.35)%1),yy=44+u*u*80;g.globalAlpha=Math.min(1,u*3);g.beginPath();g.moveTo(-260,yy);g.lineTo(260,yy);g.stroke();g.globalAlpha=1}
  P([[-262,44],[-210,-14],[-172,20],[-130,-34],[-84,44]],'#3B1690',g);P([[262,44],[216,-26],[170,24],[132,-8],[92,44]],'#3B1690',g);for(let i=0;i<14;i++)disco(-230+hz(i)*460,-98+hz(i+20)*70,2+hz(i+9)*2.4,'rgba(255,255,255,.9)',g)}
 g.fillStyle='rgba(255,255,255,.20)';g.beginPath();g.moveTo(-150,-130);g.lineTo(-50,-130);g.lineTo(-170,130);g.lineTo(-270,130);g.fill();g.fillStyle='rgba(255,255,255,.12)';g.beginPath();g.moveTo(-26,-130);g.lineTo(6,-130);g.lineTo(-114,130);g.lineTo(-146,130);g.fill();g.restore();
 cristal(g);g.strokeStyle='#120B33';g.lineWidth=7;g.stroke();
 for(const e of [-1,1]){disco(e*203,72,19,'#07041A',g);disco(e*203,72,12,'#2B2F7A',g);disco(e*203-4,67,5,'#BFF6FF',g)}
 g.lineCap='round';g.strokeStyle='rgba(255,255,255,.95)';g.lineWidth=9;g.beginPath();g.moveTo(-262,-34);g.quadraticCurveTo(-256,-100,-190,-114);g.stroke()},g)}

// lentes inteligentes genéricos: marco grueso, dos cámaras chicas. Ancho 660
function lentes(g,x,y,s,o={}){const l=o.l||0;en(x,y,s,o.a,g=>{
 for(const e of [-1,1]){P([[e*316,-84],[e*346,-112],[e*318,-186],[e*276,-190],[e*282,-120]],'#15102B',g,'#15102B',10);P([[e*311,-90],[e*333,-113],[e*310,-177],[e*284,-180],[e*288,-118]],'#4A3F78',g)}
 for(const e of [-1,1]){const X=e*166;rr(g,X-166,-128,332,258,[76,76,108,108],'#15102B');rr(g,X-158,-121,316,243,[70,70,102,102],grad(g,X-158,-121,X+158,122,['#6A5AA8','#2F2656','#1C1538']));}
 rr(g,-34,-74,68,46,20,'#15102B');rr(g,-30,-70,60,36,17,'#4A3F78');
 for(const e of [-1,1]){const X=e*166;g.save();g.beginPath();g.roundRect(X-122,-86,244,176,[50,50,78,78]);g.fillStyle=grad(g,X-122,-86,X+122,90,e<0?['#7FF3FF','#5C9CFF','#8F6BFF']:['#8F6BFF','#FF7AC8','#FFC06B']);g.fill();g.clip();
  g.fillStyle='rgba(255,255,255,.30)';g.beginPath();g.moveTo(X-60,-100);g.lineTo(X+6,-100);g.lineTo(X-88,110);g.lineTo(X-154,110);g.fill();
  if(e<0){const p=.5+.5*Math.sin(l*5);rr(g,X-46,-44,128,70,22,'#fff');P([[X-20,20],[X-30,50],[X+10,24]],'#fff',g);for(let i=0;i<3;i++)disco(X-14+i*32,-9,9+(Math.floor(l*4)%3===i?3:0),'#4B3BC9',g)}
  else{en(X+6,2,1+.08*Math.sin(l*6),0,g=>{g.fillStyle='#fff';g.beginPath();for(const [a,b,r] of [[0,0,58],[56,-44,24]]){g.moveTo(a,b-r);g.quadraticCurveTo(a+r*.16,b-r*.16,a+r,b);g.quadraticCurveTo(a+r*.16,b+r*.16,a,b+r);g.quadraticCurveTo(a-r*.16,b+r*.16,a-r,b);g.quadraticCurveTo(a-r*.16,b-r*.16,a,b-r)}g.fill()},g)}
  g.restore();g.beginPath();g.roundRect(X-122,-86,244,176,[50,50,78,78]);g.strokeStyle='#15102B';g.lineWidth=7;g.stroke();
  disco(e*300,-88,20,'#07041A',g);disco(e*300,-88,12,'#33408E',g);disco(e*300-4,-92,5,'#CFFBFF',g)}
 g.lineCap='round';g.strokeStyle='rgba(255,255,255,.6)';g.lineWidth=8;for(const e of [-1,1]){g.beginPath();g.moveTo(e*166-134,-58);g.quadraticCurveTo(e*166-128,-106,e*166-78,-108);g.stroke()}},g)}

// íconos de apps genéricas (sin marcas): 0 mensajes, 1 foto, 2 video, 3 música, 4 correo, 5 mapa
const KAPP=[['#38D1E8','#1570D6'],['#FF9E5E','#E0457E'],['#FF6B6B','#B8265C'],['#9B7BFF','#5B34D1'],['#FFCB52','#F0822E'],['#6FE3A0','#1D9B78']];
function app(g,x,y,s,t,a=0){en(x,y,s,a,g=>{rr(g,-70+5,-70+8,140,140,36,'rgba(10,6,30,.30)');rr(g,-70,-70,140,140,36,grad(g,-70,-70,70,70,KAPP[t]));rr(g,-58,-62,116,34,17,'rgba(255,255,255,.22)');g.fillStyle='#fff';
 if(t===0){rr(g,-44,-36,88,60,24,'#fff');P([[-24,16],[-34,44],[4,20]],'#fff',g);for(let i=-1;i<2;i++)disco(i*22,-6,7.5,'#1570D6',g)}
 if(t===1){rr(g,-44,-38,88,76,12,'#fff');rr(g,-36,-30,72,60,6,'#7FD9FF');disco(16,-12,9,'#FFD23F',g);P([[-36,30],[-12,-6],[8,16],[18,6],[36,30]],'#2FA06B',g)}
 if(t===2){g.beginPath();g.moveTo(-24,-36);g.lineTo(38,0);g.lineTo(-24,36);g.closePath();g.lineJoin='round';g.lineWidth=12;g.strokeStyle='#fff';g.stroke();g.fill()}
 if(t===3){linea([[-16,26],[-16,-32],[30,-42],[30,14]],'#fff',10,g);elip(-28,28,17,13,'#fff',g,-.3);elip(18,16,17,13,'#fff',g,-.3)}
 if(t===4){rr(g,-46,-32,92,64,10,'#fff');linea([[-40,-24],[0,8],[40,-24]],'#F0822E',8,g)}
 if(t===5){g.beginPath();g.arc(0,-12,30,Math.PI*.86,Math.PI*2.14);g.quadraticCurveTo(14,18,0,42);g.quadraticCurveTo(-14,18,-28,0);g.fill();disco(0,-13,12,'#1D9B78',g)}},g)}

// megáfono genérico, mira a la derecha
function megafono(g,x,y,s,a=0,k='#FF4F6D'){en(x,y,s,a,g=>{linea([[-40,34],[-22,96]],osc(k,.45),34,g);rr(g,-104,-44,86,88,20,osc(k,.25));P([[-34,-46],[78,-108],[78,108],[-34,46]],k,g);P([[-34,-46],[78,-108],[78,-40],[-34,-16]],cla(k,.4),g);elip(80,0,30,110,'#fff',g);elip(82,0,18,78,osc(k,.35),g)},g)}

// teléfono genérico; dentro(g,w,h) dibuja la pantalla, con el origen en el centro
function movil(g,x,y,w,h,o={}){const m=w,r=m*.15,b=m*.045;en(x,y,1,o.a,g=>{if(!o.sinSombra)rr(g,-w/2+14,-h/2+20,w,h,r,'rgba(20,6,30,.30)');rr(g,w/2-6,-h*.2,14,h*.13,6,'#262042');rr(g,-w/2,-h/2,w,h,r,'#1A1433');rr(g,-w/2+5,-h/2+5,w-10,h-10,r*.95,grad(g,-w/2,0,w/2,0,['#6E6AA0','#2A2450','#2A2450','#5A5590']));rr(g,-w/2+b*.62,-h/2+b*.62,w-b*1.24,h-b*1.24,r*.84,'#0C0820');
 g.save();g.beginPath();g.roundRect(-w/2+b,-h/2+b,w-2*b,h-2*b,r*.74);g.clip();g.fillStyle=o.fondo||'#F4F1FF';g.fillRect(-w/2,-h/2,w,h);o.dentro&&o.dentro(g,w-2*b,h-2*b);g.restore();rr(g,-m*.11,-h/2+b*1.75,m*.22,m*.052,m*.026,'#0C0820')},g)}

// ================= 1. el remolino: 45 millones por día =================
function remolino(cx,cy,R,l,giro){const k=.47,h=170,N=34,y0=u=>cy+h*Math.pow(1-u,1.9),pt=(r,a)=>{const u=clamp(r/R);return [cx+Math.cos(a)*r,y0(u)+Math.sin(a)*r*k]},agua=u=>mix('#20B4C6','#010D18',Math.pow(1-u,.74));
 elip(cx,cy+6,R*1.05,R*1.05*k,'rgba(120,235,238,.20)');for(let i=0;i<=N;i++){const u=1-i/N;elip(cx,y0(u),R*u,R*u*k,agua(u))}
 // cada brazo es una cinta de espuma que se afina hacia el fondo
 for(let j=0;j<9;j++){const a0=j*TAU/9+giro,cl=j%3===0,n=46;let q0=null;for(let i=0;i<=n;i++){const t=i/n,r=R*(1.0-t*.88),a=a0+t*3.7,p=pt(r,a),w=lerp(cl?17:10,1.2,t)*Math.min(1,t*7),m=pt(r+w,a),o=pt(r-w,a);if(q0){c.fillStyle=mix(agua(clamp(r/R)),cl?'#EFFFFC':'#8DEDEE',(cl?.86:.5)*Math.sin(Math.PI*Math.pow(clamp(t*.96+.02),.62)));c.beginPath();c.moveTo(...q0[0]);c.lineTo(...m);c.lineTo(...o);c.lineTo(...q0[1]);c.closePath();c.fill();c.strokeStyle=c.fillStyle;c.lineWidth=1.2;c.stroke()}q0=[m,o]}}
 // cresta de espuma en el borde
 c.lineCap='round';for(let i=0;i<22;i++){const a=i*TAU/22+giro*.5,e=.10+.09*hz(i);c.strokeStyle=`rgba(235,255,252,${.35+.4*hz(i+5)})`;c.lineWidth=5+7*hz(i+9);c.beginPath();c.ellipse(cx,cy,R*(.99+.03*hz(i+2)),R*k*(.99+.03*hz(i+2)),0,a,a+e);c.stroke()}
 return pt}
function hundir(pt,R,l,n=20){const V=[];for(let i=0;i<n;i++){const u=(l*.17+hz(i+3))%1,r=R*(1.02-.92*Math.pow(u,1.15)),a=i*2.399+u*3.4+l*.55,[x,y]=pt(r,a);V.push([x,y,lerp(1,.24,u),i,u,a])}V.sort((a,b)=>a[1]-b[1]);
 for(const [x,y,s,i,u,a] of V){c.save();c.globalAlpha=clamp(u*9)*clamp((1-u)*7);if(i%3===0)A.billete(c,x,y,.40*s,{a:a+Math.sin(l*2+i)*.3});else usd(x,y,46*s,{a:a*.6,spin:l*2.6+i});c.restore()}}
function boya(x,y,t,l,i,o=-1){const s=o>0&&o<.6?Math.sin(Math.PI*o/.6):0,b=Math.sin(l*2.3+i*2)*12-64*s;elip(x,y+86,104,24,'rgba(1,24,40,.42)');c.strokeStyle='rgba(220,255,252,.65)';c.lineWidth=7;for(const k of [0,1]){const u=(l*.7+k*.5+i*.3)%1;c.globalAlpha=(1-u)*.9;c.beginPath();c.ellipse(x,y+84,70+u*78,16+u*18,0,0,TAU);c.stroke()}c.globalAlpha=1;app(c,x,y+b,1.02+.24*s,t,Math.sin(l*1.9+i)*.12)}
function gancho(l,q,d){const cx=540,cy=948,R=690,te=q[4]+.12,z=ez(l,te,.6,Easing.easeOutBack),su=golpe(l,q[3],13);
 B.cielo([[0,'#031730'],[.18,'#07355A'],[.335,'#16798F'],[1,'#16798F']]);B.estrellas(l,70,21);B.brillo(150,596,300,'#BFFBEF',.55);disco(150,598,50,'#EFFFF6');disco(136,586,10,'#CFEFE2');disco(164,610,8,'#CFEFE2');
 c.fillStyle=grad(c,0,640,0,H,[[0,'#1FA5B8'],[.42,'#1390A8'],[.60,'#0A6483'],[.74,'#063F5C'],[1,'#02131F']]);c.fillRect(0,640,W,H);
 for(let i=0;i<26;i++){const y=654+Math.pow(i/26,1.5)*1200,w=(60+hz(i)*120)*(1+i*.05),x=((hz(i+40)*1300+l*(22+i*3))%1400)-160;linea([[x,y],[x+w*.5,y-7],[x+w,y]],`rgba(190,250,250,${.30-i*.007})`,4+i*.22)}
 c.save();c.translate(0,su);const pt=remolino(cx,cy,R,l,l*1.25);hundir(pt,R,l+.8,24);
 // cuando la voz dice la cifra, llueve plata sobre el remolino
 for(let i=0;i<22;i++){const u=(l-q[3]-.02-i*.075)/.85;if(u<=0||u>=1)continue;const x0=50+hz(i+60)*980,yf=800+hz(i+31)*330,x=lerp(x0,lerp(x0,cx,.35),u*u),y=lerp(-90,yf,u*u*.55+u*.45),e=lerp(1,.55,clamp((u-.6)/.4));c.save();c.globalAlpha=clamp((1-u)*6);if(i%2)A.billete(c,x,y,.50*e,{a:Math.sin(l*6+i)*.6+i});else usd(x,y,56*e,{spin:l*9+i,a:hz(i)*.6});c.restore()}
 boya(142,770,0,l,0,l-q[1]-.02);boya(938,770,1,l,1,l-lerp(q[1],q[2],.5));
 const s=lerp(1.0,1.3,z),y=lerp(985,1072,z)+Math.sin(l*2.2)*7;B.brillo(cx,y-40*s,400*s,ORO,.20+.18*z);chispas(cx,y-60,l-te,430,18,'#EFFFFB');
 B.incognita(g=>visor(g,cx,y,s,{a:Math.sin(l*1.7)*.035,simple:1}),l,{x:cx,y:y+4*s,size:300*s,brillo:ORO});c.restore();
 T('LA DUEÑA DE WHATSAPP',540,194,112,{max:940});
 const p=l<q[3]?.95:lerp(.95,1,sp(l,q[3],260,9));T('-'+num(Math.round(PORDIA)),252,436,318,{p,color:ORO});T('MILLONES',764,376,170,{p,max:520});tag('DE DÓLARES POR DÍA',770,530,70,'#fff','#063D5B',{p:l<q[4]?1:lerp(1,1.05,sp(l,q[4],300,9)),max:505,a:-.02});
 pie('Una sola división, jul.–sep. 2026. Fuente: Meta (SEC).',1515)}

// ================= 2. el viaje en colectivo: lo que deja cada usuario =================
function tarjeta(g,t,w,h,l){rr(g,-w/2,-h/2,w,h,24,'#fff');disco(-w/2+38,-h/2+36,20,['#FFB23E','#6FD3FF','#FF8FB1','#9B7BFF'][t%4],g);rr(g,-w/2+68,-h/2+22,w*.36,12,6,'#C9C2E6');rr(g,-w/2+68,-h/2+42,w*.22,9,4.5,'#E2DDF4');const y0=-h/2+72,H2=h-72-52,x0=-w/2+16,W2=w-32;g.save();g.beginPath();g.roundRect(x0,y0,W2,H2,16);g.clip();
 if(t===0){g.fillStyle=grad(g,0,y0,0,y0+H2,['#6FD0FF','#CFF3FF']);g.fillRect(x0,y0,W2,H2);disco(w*.22,y0+44,26,'#FFD23F',g);P([[x0,y0+H2],[x0+W2*.3,y0+H2*.34],[x0+W2*.56,y0+H2]],'#3FA66B',g);P([[x0+W2*.36,y0+H2],[x0+W2*.7,y0+H2*.5],[x0+W2,y0+H2]],'#2C8A5C',g)}
 if(t===2){g.fillStyle=grad(g,x0,y0,x0+W2,y0+H2,['#7A5BFF','#C04DDB']);g.fillRect(x0,y0,W2,H2);disco(0,y0+H2/2,42,'rgba(255,255,255,.92)',g);P([[-12,y0+H2/2-22],[24,y0+H2/2],[-12,y0+H2/2+22]],'#7A3BE0',g)}
 if(t===1||t===3){g.fillStyle=grad(g,x0,y0,x0+W2,y0+H2,['#FFE27A','#FFB52E']);g.fillRect(x0,y0,W2,H2);megafono(g,-W2*.30,y0+H2/2,H2/335,-.12);letra('ANUNCIO',W2*.20,y0+H2/2,H2*.29,TINTA,g)}
 g.restore();g.fillStyle='#FF5A7A';g.beginPath();const hx=-w/2+40,hy=h/2-26;g.moveTo(hx,hy+13);g.bezierCurveTo(hx-26,hy-4,hx-14,hy-22,hx,hy-9);g.bezierCurveTo(hx+14,hy-22,hx+26,hy-4,hx,hy+13);g.fill();rr(g,hx+34,hy-6,w*.3,11,5.5,'#D8D2EE')}
function viaje(l,q,d){const sac=Math.sin(l*8.5)*2.2+Math.sin(l*5.1)*2;
 // techo del vehículo
 c.fillStyle=grad(c,0,0,0,640,['#D9364F','#F2596099'.slice(0,7),'#FF8A73']);c.fillRect(0,0,W,H);for(let i=0;i<3;i++){const x=60+i*350;rr(c,x,8,260,22,11,'#FFE9C9');B.brillo(x+130,20,230,'#FFF3D0',.38)}for(let i=0;i<5;i++){c.fillStyle='rgba(150,24,56,.16)';c.fillRect(i*270-3,0,6,604)}
 // ventana con la ciudad que pasa
 c.save();c.beginPath();c.roundRect(-30,628+sac,1140,560,46);c.clip();c.fillStyle=grad(c,0,628,0,1190,['#3FC3EE','#A8ECF2','#FFF0C4']);c.fillRect(0,600,W,620);B.brillo(250,760,300,'#FFF6CF',.9);disco(250,760,58,'#FFF3B8');
 for(const [v,y,k,w,a,b,f] of [[46,1190,'#9ADDE0',128,150,190,5],[120,1190,'#58B7C4',170,120,230,11]])for(let i=0;i<9;i++){const T0=9*w,x=((i*w-l*v)%T0+T0)%T0-w,h=a+hz(i*3+f)*b;c.fillStyle=k;c.fillRect(x,y-h,w-14,h+20);c.fillStyle='rgba(255,250,214,.6)';for(let m=0;m<3;m++)for(let n=0;n<Math.floor(h/46)-1;n++)if(hz(i*17+m*5+n*3+f)>.35)c.fillRect(x+18+m*(w-40)/3,y-h+20+n*46,(w-70)/3,22)}
 for(let i=0;i<4;i++){const x=((i*420-l*470)%1680+1680)%1680-240;c.fillStyle='#2C7F6B';c.beginPath();c.arc(x,1160,86,0,TAU);c.arc(x+90,1180,70,0,TAU);c.arc(x-84,1186,64,0,TAU);c.fill();rr(c,x+230,860,16,360,8,'#2A5C7A');rr(c,x+170,852,130,16,8,'#2A5C7A')}
 c.fillStyle='rgba(255,255,255,.18)';P([[690,600],[860,600],[640,1200],[470,1200]],'rgba(255,255,255,.16)');P([[900,600],[950,600],[730,1200],[680,1200]],'rgba(255,255,255,.16)');c.restore();
 c.strokeStyle='#FFE9C9';c.lineWidth=20;c.beginPath();c.roundRect(-30,628+sac,1140,560,46);c.stroke();c.strokeStyle='#B32642';c.lineWidth=6;c.beginPath();c.roundRect(-42,616+sac,1164,584,56);c.stroke();
 // pared y asiento de adelante
 c.fillStyle=grad(c,0,1196,0,H,['#E2475C','#A82A4E','#5C1A40','#360F2C']);c.fillRect(0,1200+sac,W,H);rr(c,-40,1262+sac,1160,900,70,grad(c,0,1262,0,H,['#2C6F9E','#1D4A78','#10294C','#0A1A34']));rr(c,-40,1262+sac,1160,30,15,'rgba(255,255,255,.22)');
 // pasamanos y manijas
 rr(c,-20,604,1120,22,11,grad(c,0,604,0,626,['#FFFDF4','#D9CDBB','#A99C8C']));for(const [x,i] of [[118,0],[964,1]])en(x,618,1,Math.sin(l*2.6+i)*.16,()=>{rr(c,-9,0,18,84,6,'#7A2238');c.strokeStyle='#FFF6E2';c.lineWidth=17;c.beginPath();c.moveTo(-42,150);c.lineTo(42,150);c.lineTo(0,80);c.closePath();c.lineJoin='round';c.stroke()});
 // calendario de tres meses
 const mes=['JUL','AGO','SEP'],k=clamp((l-q[1])/(q[3]-q[1]+.1))*3,im=Math.min(2,Math.floor(k)),fl=l>q[1]?1-.35*Math.sin(Math.PI*clamp((k-im)*3)):1;
 en(890,860+sac,[1,l>q[1]&&k<3?fl:1],.05,()=>{rr(c,-104,-104,216,226,26,'rgba(20,10,40,.28)');rr(c,-112,-112,216,226,26,'#fff');c.save();c.beginPath();c.roundRect(-112,-112,216,226,26);c.clip();c.fillStyle='#E8364B';c.fillRect(-112,-112,216,64);c.restore();for(const i of [-60,52])rr(c,i-8,-134,16,44,8,'#3A3550');letra('2026',-4,-80,44,'#fff');letra(mes[im],-4,32,112,TINTA)});
 // la mano y el teléfono
 const tk=[q[0]+.25,q[1]+.05,lerp(q[1],q[2],.55),q[2]+.02,lerp(q[2],q[3],.5),q[3]+.02,q[3]+.55],des=tk.reduce((a,t)=>a+ez(l,t,.34,Easing.easeInOutCubic),0),ult=tk.filter(t=>l>t).at(-1),pu=ult===undefined?0:Math.sin(Math.PI*clamp((l-ult)/.42));
 en(478,990+sac*1.6,1,-.045+Math.sin(l*1.6)*.012,()=>{const K='#E9A678',K2='#C97E52',K3='#F6C49B';
  // palma y muñeca detrás
  c.fillStyle='#1F9D8B';c.beginPath();c.moveTo(10,560);c.lineTo(330,470);c.lineTo(520,1100);c.lineTo(40,1100);c.fill();c.fillStyle='#17806F';c.beginPath();c.moveTo(4,566);c.lineTo(336,470);c.lineTo(352,524);c.lineTo(16,626);c.fill();
  c.fillStyle=grad(c,-100,0,330,0,[K2,K,K]);c.beginPath();c.moveTo(30,560);c.bezierCurveTo(-40,420,-150,330,-190,190);c.lineTo(230,120);c.bezierCurveTo(300,250,330,360,312,476);c.closePath();c.fill();
  movil(c,0,0,400,740,{fondo:'#E9E4FB',dentro:(g,w,h)=>{const ch=318,of=(des*ch);for(let i=0;i<10;i++){const y=-h/2+96+ch/2+i*ch-of;if(y<-h||y>h)continue;en(0,y,1,0,g=>tarjeta(g,[0,1,2,3][i%4],w-28,ch-20,l),g)}g.fillStyle='rgba(255,255,255,.92)';g.fillRect(-w/2,-h/2,w,84);for(let i=0;i<4;i++){disco(-w/2+54+i*82,-h/2+58,0,'#fff',g)}rr(g,-w/2,h/2-64,w,64,0,'rgba(255,255,255,.95)');for(let i=0;i<4;i++)rr(g,-w/2+44+i*(w-88)/3-16,h/2-46,32,32,10,i===0?'#7A3BE0':'#C9C2E6')}});
  // dedos que abrazan el borde y pulgar que desliza
  for(let i=0;i<4;i++){en(186,40+i*78,1,-.12+i*.03,()=>{rr(c,-6,-33,86,66,33,K2);rr(c,-10,-35,84,62,31,K);rr(c,-6,-31,40,20,10,K3)})}
  const ty=lerp(150,-10,pu);c.strokeStyle=K2;c.lineCap='round';c.lineWidth=92;c.beginPath();c.moveTo(-196,330);c.quadraticCurveTo(-190,250,-92,ty+34);c.stroke();c.strokeStyle=K;c.lineWidth=80;c.beginPath();c.moveTo(-196,326);c.quadraticCurveTo(-188,246,-94,ty+30);c.stroke();en(-84,ty+18,1,.55,()=>{rr(c,-21,-30,42,50,20,'#FFE1CC')})});
 // las monedas salen del teléfono hacia el contador
 const tm=[q[1]+.1,lerp(q[1],q[2],.55),q[2]+.05,lerp(q[2],q[3],.5),q[3]+.08,q[3]+.5];tm.forEach((t,i)=>{const u=(l-t)/.62;if(u<=0||u>=1)return;const e=Easing.easeInOutCubic(u),x=lerp(500,540+(i%2?150:-150),e)+Math.sin(u*Math.PI)*(i%2?120:-120),y=lerp(700,430,e)-Math.sin(u*Math.PI)*60;c.save();c.globalAlpha=clamp((1-u)*5);usd(x,y,62*(.6+.4*Math.sin(u*Math.PI)),{spin:l*9});c.restore()});
 if(l<q[1]-.06){T('NO SON',540,205,140,{p:pop(l,.05,.7)});T('SUS APPS',540,430,290,{p:pop(l,q[0]+.22,.6),color:ORO})}
 else{const v=PERSONA*ez(l,q[1]+.12,q[2]-q[1]+.35,Easing.easeInOutQuad);T('CADA USUARIO DEJA',540,194,112,{p:pop(l,q[1]-.06,.8),max:950});T('USD '+num(v,2),540,382,236,{color:ORO,p:l>q[2]+.47?lerp(.94,1,sp(l,q[2]+.47,260,9)):.94});if(l>q[3]-.05)tag('EN 3 MESES',540,551,62,'#fff','#B32642',{p:pop(l,q[3]-.05),a:-.02})}
 pie('Ingreso promedio por usuario diario. Fuente: Meta (SEC).',1515)}

// ================= 3. el cartel de luces: 98 de cada 100 =================
const PIX={preg:['..XXXXXX..','.XX....XX.','.XX....XX.','.......XX.','.....XXX..','....XX....','....XX....','..........','....XX....','....XX....'],mega:['........X.','......XXX.','XXXXXXXXX.','XXXXXXXXXX','XXXXXXXXXX','XXXXXXXXX.','......XXX.','.XX.....X.','.XX.......','.XXX......']};
function edificio(x,b,w,h,k,luz,f,l){c.fillStyle=grad(c,x,0,x+w,0,[cla(k,.10),k,osc(k,.3)]);c.fillRect(x,b-h,w,h);const n=Math.max(2,Math.floor(w/44));for(let m=0;m<n;m++)for(let i=0;i<Math.floor(h/52)-1;i++){const r=hz(m*7+i*13+f);c.fillStyle=r>.45?luz:'rgba(0,0,0,.28)';c.globalAlpha=r>.45?.55+.4*Math.sin(l*(.6+r)+i*3+m)*.5:1;c.fillRect(x+14+m*(w-20)/n,b-h+22+i*52,(w-20)/n-12,28)}c.globalAlpha=1}
function cartel(l,q,d){B.cielo(['#050B33','#101F6E','#2C46B8','#5F86F0'],1400);B.estrellas(l,60,33);for(let i=0;i<3;i++){const x=120+i*420,a=Math.sin(l*.8+i*2.1)*.26;en(x,1420,1,a,()=>{c.fillStyle=grad(c,0,-1300,0,0,['rgba(160,200,255,0)','rgba(170,210,255,.28)']);c.beginPath();c.moveTo(-26,0);c.lineTo(26,0);c.lineTo(180,-1300);c.lineTo(-180,-1300);c.fill()})}
 for(let i=0;i<8;i++)edificio(-40+i*150,1420,132,330+hz(i+2)*330,'#16246B','#6E8BE8',i,l);edificio(800,1420,300,720,'#0E1850','#FFD98A',40,l);edificio(744,1420,96,420,'#0B1240','#FFC66B',60,l);edificio(-60,1420,130,300,'#0B1240','#FFC66B',70,l);
 c.fillStyle='#0B1244';c.fillRect(0,1296,W,120);for(let i=0;i<9;i++){const x=-30+i*130;rr(c,x,1268+hz(i+4)*22,96,80,4,'#0B1244')}c.fillStyle=grad(c,0,1380,0,H,['#0B1244','#070A2B','#04061C']);c.fillRect(0,1392,W,H);
 // patas y pasarela
 for(const x of [190,610]){rr(c,x-15,1290,30,130,4,'#2B2140');linea([[x,1310],[x+(x<400?90:-90),1400]],'#2B2140',14)}rr(c,56,1300,688,20,6,'#3B2E58');
 const x0=78,y0=650,w=644,cel=60,ox=x0+22,oy=y0+22,ap=sp(l,.05,150,14);c.save();c.translate(400,970);c.scale(1,Math.min(1.03,ap));c.translate(-400,-970);
 rr(c,x0-10+10,y0-10+16,w+20,w+20,34,'rgba(3,5,30,.5)');rr(c,x0-12,y0-12,w+24,w+24,34,grad(c,0,y0,0,y0+w,['#FF6B5E','#E32B49','#9C1637']));rr(c,x0+6,y0+6,w-12,w-12,22,'#150A24');
 const f1=q[1]-.06,f2=q[2]-.04,n=PUBLI*ez(l,f2,.95,Easing.easeInOutQuad);
 for(let j=0;j<10;j++)for(let i=0;i<10;i++){const X=ox+i*cel+30,Y=oy+j*cel+30,id=(9-j)*10+i;let v;if(l<f1)v=PIX.preg[j][i]==='X'?ez(l,.12+(i+j)*.012,.12):0;else if(l<f2)v=PIX.mega[j][i]==='X'?ez(l,f1+i*.018,.12):0;else v=clamp(n-id);
  disco(X,Y,24,'#2A1B3E');if(v>.02){c.save();c.globalAlpha=v;B.brillo(X,Y,46,l<f2?(l<f1?'#6FE8FF':'#FF6F91'):ORO,.55);const g=c.createRadialGradient(X-6,Y-7,2,X,Y,24);g.addColorStop(0,'#FFFFFF');g.addColorStop(.45,l<f2?(l<f1?'#A8F3FF':'#FFB3C4'):'#FFE98A');g.addColorStop(1,l<f2?(l<f1?'#2FB8EE':'#FF3F6C'):'#FFB51F');disco(X,Y,22.5,g);const w=(l-f2-1.2)/.8*24-3-(i+9-j);if(l>f2+1.2&&Math.abs(w)<3)disco(X,Y,22.5,`rgba(255,255,255,${.85*(1-Math.abs(w)/3)})`);c.restore()}else disco(X-7,Y-8,5,'rgba(255,255,255,.16)')}
 // las que quedan apagadas
 const tr=f2+2.05;if(l>tr){const a=.55+.45*Math.sin(l*9);c.strokeStyle=`rgba(255,255,255,${a})`;c.lineWidth=6;c.beginPath();c.roundRect(ox+8*cel-1,oy+1,2*cel+2,58,29);c.stroke()}
 c.restore();
 if(l<f1)T('¿QUIÉN PAGA?',540,350,270,{p:pop(l,.04,.6),color:ORO});else{T('LOS ANUNCIOS',540,l<f2?212:200,l<f2?150:124,{p:pop(l,f1,.7)});if(l>f2){T(num(Math.min(98,Math.ceil(n)))+' DE CADA 100',540,404,222,{color:ORO,p:l>f2+.95?lerp(.95,1,sp(l,f2+.95,260,9)):.95*pop(l,f2,.7)});if(l>f2+.75)tag('DÓLARES QUE LE ENTRAN',540,566,66,'#fff','#9C1637',{p:pop(l,f2+.75),a:-.02})}else megafono(c,540,452,1.3+.06*Math.sin(l*16),-.08+Math.sin(l*16)*.03)}
 if(l>tr){A.flecha(c,776,702,722,702,22,'#fff',ez(l,tr+.05,.25));tag('RESTO: '+num(100-PUBLI,1)+'%',890,702,42,'#fff','#101F6E',{p:pop(l,tr)})}
 pie('Publicidad: 97,6% de sus ingresos, jul.–sep. 2026.',1515)}

// ================= 4. la caldera: entra 1, gasta más de 10 =================
function ladrillos(l){B.cielo(['#1B0709','#3A0F10','#5A1A12','#3A0F10','#160406']);const w=138,h=62;for(let j=0;j<32;j++)for(let i=-1;i<9;i++){const x=i*w+(j%2?w/2:0),y=j*h,t=hz(i*9+j*31);rr(c,x+4,y+4,w-8,h-8,8,mix('#5E1F17','#7E2C1C',t));c.fillStyle='rgba(255,170,110,.10)';c.fillRect(x+10,y+7,w-20,6)}c.fillStyle=grad(c,0,0,0,700,['rgba(12,2,6,.86)','rgba(12,2,6,.35)']);c.fillRect(0,0,W,700)}
function fuego(x0,x1,b,h,l){for(const [k0,k1,z,n,v,f] of [['#FF7A2A','#F0481A',1,6,2.6,0],['#FF9F2E','#FF7A1F',.80,7,3.3,1.7],['#FFC94A','#FFA024',.56,8,4.1,3.1],['#FFF6BE','#FFDB5E',.32,9,4.8,4.4]]){c.fillStyle=grad(c,0,b,0,b-h*z,[k0,k0,k1]);c.beginPath();c.moveTo(x0,b);const w=(x1-x0)/n,ya=b-h*z*.26;c.lineTo(x0,ya);for(let i=0;i<n;i++){const xa=x0+i*w,o=Math.sin(l*v+i*2.1+f),xm=xa+w*(.5+.2*o),al=h*z*(.70+.30*Math.sin(l*v*.9+i*1.9+f));c.bezierCurveTo(xa+w*.02,ya-(al-h*z*.26)*.45,xm-w*.10,b-al*.78,xm+w*.10*o,b-al);c.bezierCurveTo(xm+w*.16,b-al*.72,xa+w*1.0,ya-(al-h*z*.26)*.38,xa+w,ya)}c.lineTo(x1,b);c.fill()}}
function caldera(l,q,d){ladrillos(l);const cx=540,cy=1020,r=322,b=1334,fu=1+.05*Math.sin(l*13)+.03*Math.sin(l*21);B.brillo(cx,cy+60,720*fu,'#FF7A1F',.55);
 // boca del horno
 c.fillStyle='#2A1210';c.beginPath();c.arc(cx,cy,r+92,Math.PI,0);c.lineTo(cx+r+92,b);c.lineTo(cx-r-92,b);c.fill();for(let i=0;i<15;i++){const a0=Math.PI+i*Math.PI/15+.012,a1=Math.PI+(i+1)*Math.PI/15-.012;c.fillStyle=grad(c,0,cy-r-90,0,cy,[i%2?'#A9A2A8':'#C4BCC0',i%2?'#6E646C':'#857A82']);c.beginPath();c.arc(cx,cy,r+84,a0,a1);c.arc(cx,cy,r+12,a1,a0,true);c.fill()}
 for(const e of [-1,1])for(let i=0;i<4;i++)rr(c,cx+e*(r+48)-36,cy+6+i*78,72,70,8,i%2?'#7F747B':'#968B92');
 c.save();c.beginPath();c.arc(cx,cy,r,Math.PI,0);c.lineTo(cx+r,b);c.lineTo(cx-r,b);c.closePath();const g=c.createRadialGradient(cx,b-40,30,cx,cy+60,r*1.5);g.addColorStop(0,'#FFF6B0');g.addColorStop(.35,'#FFB52E');g.addColorStop(.72,'#F0481A');g.addColorStop(1,'#7A1208');c.fillStyle=g;c.fill();c.clip();
 fuego(cx-r-20,cx+r+20,b+6,470*fu,l);c.restore();
 // la incógnita, delante del fuego
 const s=.98*(1+.04*l/d),y=1092+Math.sin(l*2.4)*8;linea([[cx,cy-r+6],[cx,y-318*s]],'#0B0614',14);B.incognita(g=>visor(g,cx,y,s,{a:Math.sin(l*1.9)*.05,simple:1}),l,{x:cx,y:y+4,size:300,brillo:'#FFF1B0'});
 c.fillStyle=grad(c,0,b-8,0,H,['#4A1A14','#2A0D0E','#120406']);c.fillRect(0,b-4,W,H);rr(c,cx-r-120,b-16,2*r+240,30,10,'#8A7F86');rr(c,cx-r-120,b-16,2*r+240,10,5,'#C4BCC0');
 for(let i=0;i<26;i++){const u=(l*(.22+hz(i)*.2)+hz(i+7))%1;disco(cx+(hz(i+3)-.5)*760+Math.sin(l*2+i)*30,b-u*860,3+5*hz(i+11),`rgba(255,${170+Math.floor(80*hz(i))},90,${.9*(1-u)*clamp(u*8)})`)}
 const t1=q[2]+.2,t2=q[3]-.05,mon=i=>[472+(i%6)*101,536+Math.floor(i/6)*92];
 // monedas que caen al fuego: una de un lado, más de diez del otro
 const cae=(x0,y0,t,i,x1=540,r0=40)=>{const u=(l-t)/.62;if(u<=0||u>=1)return;c.save();c.globalAlpha=clamp((1-u)*4);usd(lerp(x0,x1,u),lerp(y0,1180,u*u)-Math.sin(u*Math.PI)*110,r0*(1-.35*u),{spin:l*10+i});c.restore()};
 cae(208,560,t1+.7,0);for(let k=0;k<3;k++)for(let i=0;i<11;i++)cae(...mon(i),t2+.8+i*.075+k*.83,i,450+hz(i+k)*180,34);
 if(l<t1){const gi=ez(l,q[1]+.2,.4,Easing.easeOutBack);T('ESTE NEGOCIO',540,206,140,{p:pop(l,.02,.75)});if(l>q[1]-.08)T('VA AL REVÉS',540,438,262,{p:pop(l,q[1]-.08,.6),color:ORO,a:Math.PI*(1-gi)})}
 else{T('ENTRA',208,200,108,{p:pop(l,t1,.7)});T('USD 1',208,374,150,{p:pop(l,t1+.1,.6),color:'#7DF0B2',max:320});const pm=pop(l,t1+.25,.3);if(pm>0)usd(208,560,58*pm,{a:Math.sin(l*2)*.1});
  if(l>t2){T('GASTA',726,200,108,{p:pop(l,t2,.7)});T('USD '+num(GASTO*ez(l,t2+.05,.55),1),726,380,204,{p:l>t2+.6?lerp(.95,1,sp(l,t2+.6,260,9)):.95*pop(l,t2,.7),color:'#FF7A5E',max:620});
   for(let i=0;i<Math.ceil(GASTO);i++){const p=pop(l,t2+.12+i*.045,.2);if(!p)continue;const [x,yy]=mon(i),fr=Math.min(1,GASTO-i);c.save();if(fr<1){c.beginPath();c.rect(x-46,yy-54,92*fr,108);c.clip()}usd(x,yy,41*p,{a:Math.sin(l*2+i)*.08});c.restore()}}}
 pie('Vendió USD 443 M y gastó USD 4.572 M (jul.–sep. 2026).',1515)}

// ================= 5. la revelación: el mundo virtual =================
function isla(x,y,s,k,i,l){en(x,y+Math.sin(l*1.3+i*2)*14,s,0,()=>{P([[-150,0],[-96,92],[-20,150],[36,124],[104,70],[150,0]],'#8C6BD9');P([[-150,0],[-96,92],[-20,150],[-34,20]],'#A98BF0');P([[36,124],[104,70],[150,0],[40,20]],'#6C4DBE');elip(0,0,152,36,osc(k,.12));elip(0,-8,150,34,k);
 if(i%3===0){P([[-40,-10],[10,-150],[60,-10]],'#FFD86B');P([[10,-150],[60,-10],[24,-10]],'#F0A63C')}
 if(i%3===1){for(const [a,z] of [[-46,1],[50,.75]]){rr(c,a-9,-64*z,18,60*z,6,'#B8763E');P([[a-52*z,-50*z],[a,-168*z],[a+52*z,-50*z]],'#2FC98F');P([[a,-168*z],[a+52*z,-50*z],[a+8,-50*z]],'#1D9E74')}}
 if(i%3===2){P([[-56,-44],[0,-18],[0,-92],[-56,-120]],'#5AA9FF');P([[56,-44],[0,-18],[0,-92],[56,-120]],'#2F6FD8');P([[-56,-120],[0,-92],[56,-120],[0,-148]],'#A8D6FF')}})}
function mundo(l){B.cielo(['#35D9E0','#8CEBF0','#D9D2FF','#FFB7DD','#FF8FC4'],1330);B.rayos(540,980,1800,24,'rgba(255,255,255,.20)',l*.1);for(let i=0;i<6;i++)A.nube(c,((i*241+l*26)%1400)-160,[690,820,1180,1010,760,1130][i],[.6,.9,.8,.55,.7,.6][i],'#fff',.7);
 c.fillStyle=grad(c,0,1290,0,H,['#C86BE0','#7A3BD0','#3A1B8E','#1A0C52']);c.fillRect(0,1290,W,H);c.save();c.beginPath();c.rect(0,1290,W,H);c.clip();c.strokeStyle='rgba(255,230,255,.42)';c.lineWidth=4;for(let i=-16;i<=16;i++){c.beginPath();c.moveTo(540+i*46,1290);c.lineTo(540+i*260,H);c.stroke()}for(let i=0;i<9;i++){const u=((i/9+l*.16)%1),y=1290+u*u*640;c.globalAlpha=clamp(u*4);c.beginPath();c.moveTo(0,y);c.lineTo(W,y);c.stroke()}c.restore()}
function revelacion(l,q,d){mundo(l);const rev=ez(l,.05,.24),t2=q[2]-.1,m=ez(l,t2,.55,Easing.easeInOutCubic);
 isla(120,770,.86,'#7DF0B2',1,l);isla(980,740,.8,'#8DF5E0',0,l);isla(70,1140,.62,'#FFE27A',2,l);isla(1010,1130,.7,'#7DF0B2',4,l);
 B.brillo(540,1000,620,'#FFFFFF',.55);c.strokeStyle='rgba(255,255,255,.8)';for(let i=0;i<3;i++){const u=(l*.5+i/3)%1;c.globalAlpha=(1-u)*.8;c.lineWidth=16*(1-u)+3;c.beginPath();c.ellipse(540,1010,300+u*420,230+u*340,0,0,TAU);c.stroke()}c.globalAlpha=1;
 const s0=lerp(.98,1.33,sp(l,.02,170,11)),s=lerp(s0,.74,m),x=lerp(540,300,m),y=lerp(1085,880,m)+Math.sin(l*2.2)*9,a=lerp(Math.sin(l*1.8)*.03,-.13+Math.sin(l*1.8)*.03,m);
 elip(x,lerp(1322,1322,m),lerp(330,190,m),26,'rgba(70,20,120,.28)');
 if(rev<1)B.incognita(g=>visor(g,x,y,s,{a,l}),l,{x,y:y+4,size:300*s,rev,brillo:'#fff'});else visor(c,x,y,s,{a,l});
 chispas(540,1000,l-.06,560,22,'#fff');
 if(m>0){const p=ez(l,t2+.1,.6,Easing.easeOutBack);elip(630,1326,300*p,24,'rgba(70,20,120,.30)');lentes(c,lerp(1500,642,p),1186+Math.sin(l*2.2+1)*8,1.12,{a:lerp(.5,.05,p)+Math.sin(l*1.7)*.02,l});chispas(640,1160,l-t2-.5,420,18,'#fff')}
 if(l<q[1]-.05)T('LOS VISORES',540,350,270,{p:pop(l,.1,.55),color:ORO});
 else if(l<t2){T('VISORES DE',540,196,132,{p:pop(l,q[1]-.05,.8)});T('REALIDAD VIRTUAL',540,398,212,{p:pop(l,q[1]+.02,.7),color:ORO})}
 else{T('Y LENTES',540,196,132,{p:pop(l,t2,.8)});T('INTELIGENTES',540,404,250,{p:pop(l,t2+.08,.6),color:ORO})}
 if(l>q[1]+.35)tag('PIERDEN USD 45 MILLONES POR DÍA',540,580,62,'#fff','#7A1FA8',{p:pop(l,q[1]+.35),a:-.02});
 pie('Reality Labs, de Meta: perdió USD 4.129 M en 92 días.',1515)}

// ================= 6. el puente: largo plazo, pagado con anuncios =================
function meseta(x,y,w,h,k){P([[x,y+h],[x+w*.10,y+h*.34],[x+w*.18,y],[x+w*.80,y-6],[x+w*.90,y+h*.40],[x+w,y+h]],k);P([[x+w*.52,y+h],[x+w*.60,y+h*.3],[x+w*.80,y-6],[x+w*.90,y+h*.40],[x+w,y+h]],osc(k,.12));c.fillStyle=cla(k,.22);c.fillRect(x+w*.18,y-3,w*.62,9)}
function risco(x0,x1,y,e){const K=['#E98B5B','#D86F47','#C2583B','#A84532','#8C3429','#6E2622'],b=1700;for(let i=0;i<6;i++){const a=y+i*96,ondas=j=>Math.sin(j*1.7+i*2.1)*9;const bor=e>0?x1:x0;c.fillStyle=K[i];c.beginPath();const D=v=>bor-e*(i*9+(v%2?10:0)+hz(i*5+v)*12);if(e>0){c.moveTo(x0,a);c.lineTo(D(0),a);c.lineTo(D(1),a+48);c.lineTo(D(2)-6,a+100);c.lineTo(x0,a+100)}else{c.moveTo(x1,a);c.lineTo(D(0),a);c.lineTo(D(1),a+48);c.lineTo(D(2)+6,a+100);c.lineTo(x1,a+100)}c.fill()}
 c.fillStyle='#F7C07A';c.fillRect(Math.min(x0,x1),y-16,Math.abs(x1-x0),20);c.fillStyle='#8FC75A';rr(c,Math.min(x0,x1)-(e<0?8:0),y-22,Math.abs(x1-x0)+8,14,7,'#9CCB5C')}
function puente(l,q,d){B.cielo(['#1E86D8','#5DB7F0','#BFE6FA','#FFE3B5'],1180);B.brillo(545,760,430,'#FFF3C4',.9);disco(545,760,78,'#FFF8DA');for(let i=0;i<5;i++)A.nube(c,((i*283+l*20)%1420)-170,[640,770,600,850,700][i],[.75,.5,.9,.45,.6][i],'#F3FBFF',1);
 meseta(-60,950,360,330,'#E9A983');meseta(270,1010,260,260,'#EDB48F');meseta(560,960,330,320,'#E6A17A');meseta(830,1000,330,280,'#EAAC87');
 c.fillStyle=grad(c,0,1240,0,H,['#D9825C','#A84D3A','#6A2B2C','#35151E']);c.fillRect(0,1240,W,H);
 // río al fondo
 c.fillStyle='#3FB5D8';c.beginPath();c.moveTo(470,1240);c.bezierCurveTo(550,1300,470,1360,520,1420);c.bezierCurveTo(570,1500,440,1600,480,H);c.lineTo(690,H);c.bezierCurveTo(700,1600,650,1500,615,1420);c.bezierCurveTo(580,1350,620,1290,550,1240);c.fill();c.strokeStyle='rgba(255,255,255,.55)';c.lineWidth=6;c.lineCap='round';for(let i=0;i<5;i++){const y=1290+i*90+(l*60%90);c.beginPath();c.moveTo(518+i*11,y);c.quadraticCurveTo(544+i*11,y+12,572+i*11,y);c.stroke()}
 const y0=1150,xa=372,xb=742;risco(-60,xa,y0,1);risco(xb,1140,y0,-1);
 // el tablero se arma moneda a moneda y todavía no llega al otro lado
 const n=5,paso=(xb-xa)/n,te=q[2]-.05,lle=i=>i<1?.35:te+.12+(i-1)*.52;for(let i=0;i<n;i++){const X=xa+paso*(i+.5);c.save();c.setLineDash([11,12]);c.lineCap='butt';c.strokeStyle='rgba(255,255,255,.85)';c.lineWidth=5;c.beginPath();c.arc(X,y0+22,32,0,TAU);c.stroke();c.restore()}
 // teléfono con anuncios, en la orilla de este lado
 const la=[0,1,2,3].map(i=>l-lle(i)),em=Math.max(0,...la.map(o=>o>0&&o<.3?Math.sin(Math.PI*o/.3):0));
 elip(194,y0-16,160,17,'rgba(90,30,20,.35)');en(192,y0-18,pop(l,.02,.75)*(1+.03*em),-.025+Math.sin(l*2)*.008,()=>movil(c,0,-252,268,496,{sinSombra:1,dentro:(g,w,h)=>{const pi=172,of=l*165;for(let i=-1;i<5;i++){const k=i+Math.floor(of/pi),y=-h/2+92+i*pi-(of%pi)+pi*.5,am=((k%3)+3)%3;en(0,y,1,0,g=>{rr(g,-w/2+14,-76,w-28,152,20,['#FFD257','#FF9DB4','#8FE3FF'][am]);megafono(g,-w*.25,2,.37,-.1,['#E8364B','#7A3BE0','#F0622D'][am]);letra('ANUNCIO',w*.175,2,34,TINTA,g)},g)}}}));
 for(let i=0;i<n-1;i++){const o=la[i],u=o/.62;if(u<=0)continue;const X=xa+paso*(i+.5),e=Math.min(1,u),px=lerp(300,X,Easing.easeOutQuad(e)),py=u>=1?y0+22+golpe(l,lle(i)+.62,8,40,9):lerp(790,y0+22,e*e)-Math.sin(e*Math.PI)*150;usd(px,py,lerp(56,38,e),{a:u>=1?0:l*8});if(o>.62&&o<.9)elip(X,y0+60,44*(o-.62)/.28+20,8,`rgba(255,240,210,${.5*(1-(o-.62)/.28)})`)}
 // el destino: el visor, en la otra orilla
 elip(882,y0-18,140,16,'rgba(90,30,20,.35)');en(882,y0-108+Math.sin(l*2.1)*8,pop(l,.14,.6),0,()=>visor(c,0,0,.555,{a:Math.sin(l*1.7)*.04,l}));
 if(l>q[1]+.3)tag('¿PRÓXIMA DÉCADA?',862,770,46,'#fff','#A84532',{p:pop(l,q[1]+.3),a:.03,max:340});
 if(l<te){T('APUESTA A',540,204,140,{p:pop(l,.05,.75)});if(l>q[1]-.06)T('LARGO PLAZO',540,420,256,{p:pop(l,q[1]-.06,.6),color:ORO})}
 else{T('LA PAGAN',540,204,140,{p:pop(l,te,.75)});if(l>q[3]-.06)T('LOS ANUNCIOS',540,420,248,{p:pop(l,q[3]-.06,.6),color:ORO})}
 pie('Según Meta, muchas inversiones apuntan a la próxima década.',1515)}

// ================= 7. el cierre: suena el despertador =================
function cuarto(l,q){B.cielo(['#7C6BD6','#B78BE0','#F3A9C4','#FFD0A8'],1340);B.rayos(300,1040,1500,18,'rgba(255,244,200,.14)',l*.05);
 // ventana con el amanecer
 en(540,1080,1,0,()=>{rr(c,-452,-196,420,440,30,'#FFF6EA');c.save();c.beginPath();c.roundRect(-428,-172,372,392,16);c.clip();c.fillStyle=grad(c,0,-172,0,220,['#FF8FB0','#FFB27A','#FFE6A0']);c.fillRect(-430,-176,380,400);const s=ez(l,0,2.6,Easing.easeOutCubic);B.brillo(-242,lerp(240,90,s),240,'#FFF6CF',.9);disco(-242,lerp(240,90,s),74,'#FFF8D6');c.fillStyle='#C9638E';c.beginPath();c.moveTo(-430,220);c.quadraticCurveTo(-330,90,-220,150);c.quadraticCurveTo(-130,190,-50,110);c.lineTo(-50,230);c.lineTo(-430,230);c.fill();c.restore();rr(c,-248,-196,12,440,4,'#FFF6EA');rr(c,-452,16,420,12,4,'#FFF6EA');rr(c,-476,236,468,26,10,'#FFE3CC')});
 c.fillStyle=grad(c,0,1336,0,H,['#8A4A7E','#5A2C66','#34184A','#1E0D30']);c.fillRect(0,1336,W,H);
 // mesa de luz
 rr(c,-30,1300,1140,46,18,grad(c,0,1300,0,1346,['#E2A36B','#B87442']));rr(c,-30,1300,1140,12,6,'#F7CB98');
 // despertador
 const t=l<q[1]+.6?1:.25,v=Math.sin(l*52)*.05*t;en(760,1180,1,v,()=>{for(const e of [-1,1]){en(e*66,-112,1,e*.5,()=>{c.fillStyle='#2A6F8E';c.beginPath();c.arc(0,0,46,Math.PI,0);c.fill();rr(c,-52,-6,104,14,7,'#1D5470')});linea([[e*56,86],[e*84,122]],'#1D5470',20)}linea([[0,-128],[0,-152]],'#1D5470',12);disco(Math.sin(l*52)*16*t,-160,13,'#1D5470');disco(0,0,122,'#1D5470');disco(0,0,112,'#38B6C9');disco(0,0,90,'#FFFBF0');for(let i=0;i<12;i++){const a=i*TAU/12;disco(Math.cos(a)*72,Math.sin(a)*72,i%3?4:8,'#1D5470')}linea([[0,0],[0,-46]],TINTA,12);linea([[0,0],[-22,38]],TINTA,12);disco(0,0,10,'#E8364B')});
 if(t===1)for(const e of [-1,1])for(let i=0;i<2;i++){c.strokeStyle='#fff';c.lineWidth=10;c.lineCap='round';c.globalAlpha=.5+.5*Math.sin(l*20+i);c.beginPath();c.arc(760,1100,176+i*30,e<0?Math.PI*1.12:-Math.PI*.24,e<0?Math.PI*1.24:-Math.PI*.12);c.stroke();c.globalAlpha=1}
 // teléfono acostado contra la lámpara, con avisos que saltan
 en(470,1158,1,-.06+Math.sin(l*40)*.006*t,()=>movil(c,0,0,196,308,{sinSombra:1,dentro:(g,w,h)=>{g.fillStyle=grad(g,0,-h/2,0,h/2,['#3B2A8E','#8A3FB8','#FF8F8F']);g.fillRect(-w/2,-h/2,w,h);letra('7:00',0,-h*.27,58,'#fff',g);for(let i=0;i<6;i++){const p=pop(l,.3+i*.12,.3);if(p)app(g,-w*.28+(i%3)*w*.28,h*.03+Math.floor(i/3)*w*.31,.33*p,i)}}}));
 [2,0,3,1].forEach((o,k)=>{const u=((l-.35)*.36+k/4)%1;if(l<.4+k*.2)return;const x=470+(o-1.5)*86+Math.sin(u*5+o)*10,y=1004-u*92;c.save();c.globalAlpha=clamp(u*6)*clamp((1-u)*3.2);app(c,x,y,.46*(.75+.25*Math.min(1,u*4)),[1,0,5,2][o],Math.sin(l*3+o)*.16);c.restore()})}

export const escenas=[
 {efectos:q=>[[.04,'whoosh',.45],[q[1]+.02,'pop',.45],[lerp(q[1],q[2],.5),'pop',.4],[q[3]-.02,'sub_drop',.75],[q[3]+.02,'stamp',.55],[q[4]+.12,'riser',.4],[q[4]+.55,'radar_ping',.5]],dibujo:gancho},
 {entra:'circulo',colorEntra:'#02131F',efectos:q=>[[q[0]+.22,'pop',.5],[q[1]+.12,'data_tick',.45],[lerp(q[1],q[2],.55),'data_tick',.45],[q[2]+.47,'chime',.5],[q[3],'stamp',.5]],dibujo:viaje},
 {entra:'telon',colorEntra:'#050B33',efectos:q=>[[.12,'click',.5],[q[1]-.06,'pop',.55],[q[2]-.04,'riser',.4],[q[2]+.92,'stamp',.6],[q[2]+2.01,'pop',.45]],dibujo:cartel},
 {entra:'corte',efectos:(q,d)=>[[0,'sub_drop',.7],[q[1]+.2,'whoosh',.5],[q[2]+.22,'chime',.4],[q[3]+.52,'stamp',.6],[q[3]+.8,'data_tick',.4],[d-.95,'riser',.5]],dibujo:caldera},
 {entra:'destello',efectos:q=>[[0,'stamp',.75],[.06,'chime',.6],[q[1]+.35,'pop',.5],[q[2]-.05,'whoosh',.55],[q[2]+.42,'pop',.55]],dibujo:revelacion},
 {entra:'barrido',colorEntra:'#1E86D8',efectos:q=>[[q[1]-.05,'stamp',.5],[q[2]+.69,'pop',.5],[q[2]+1.21,'pop',.5],[q[2]+1.73,'pop',.45]],dibujo:puente},
 {entra:'telon',colorEntra:'#7C6BD6',efectos:q=>[[.12,'radar_ping',.45],[.5,'pop',.4],[q[3],'chime',.5]],dibujo:cuarto},
];
