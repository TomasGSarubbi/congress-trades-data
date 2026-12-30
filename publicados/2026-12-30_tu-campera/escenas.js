// «La vi y pensé en vos» · el rata te regala tu propia campera. Los tiempos salen de q (inicio de cada subtítulo).
import * as B from '/lienzo/base.js'; import * as A from '/lienzo/arte.js'; import * as S from '/lienzo/signos.js';
const {c,W,H,T,tag,ez,sp,pop,lerp,clamp,Easing}=B, K=S.TINTA, {rr,mix}=A, AG='#7CF7FF', RO='#FF5C7A', COL=['#FF5C7A','#FFE14D','#7C5CFF','#FF9F45','#FFFFFF'];
export const musica='bento_warm'; export const acento='#FFC93C';
const en=(x,y,s,a,f)=>{if(s<=.01)return;c.save();c.translate(x,y);c.rotate(a||0);c.scale(s,s);f();c.restore()};
const fig=(d,f,g=10,k=K)=>{const p=new Path2D(d);if(f){c.fillStyle=f;c.fill(p)}if(g){c.strokeStyle=k;c.lineWidth=g;c.lineJoin=c.lineCap='round';c.stroke(p)}};
const circ=(x,y,r,f,g=0,k=K)=>{c.beginPath();c.arc(x,y,r,0,7);if(f){c.fillStyle=f;c.fill()}if(g){c.strokeStyle=k;c.lineWidth=g;c.stroke()}};
const piso=(y,k,k2)=>{c.fillStyle=k;c.fillRect(0,y,W,H-y);c.fillStyle=k2;c.fillRect(0,y,W,16)};
const mudo=f=>B.sinControl(f), saltito=(l,v=7,h=18)=>Math.abs(Math.sin(l*v))*h;
// ---- la campera (azul, mangas crema, VOS en la espalda) ----
const CA='#2F55D4',CB='#1B2C80',CM='#FFF1DC';
const prenda=(x,y,s,a,atras)=>en(x,y,s,a,()=>{for(const z of [-1,1]){c.save();c.scale(z,1);fig('M98 -168 C160 -164 198 -112 214 -50 L258 92 L194 118 L140 -10 Z',CM,11);fig('M258 92 L194 118 L206 158 L272 130 Z',CB,11);c.restore()}
 fig('M-118 -172 C-70 -196 70 -196 118 -172 L140 130 H-140 Z',CA,11);fig('M-142 126 H142 V164 Q142 176 130 176 H-130 Q-142 176 -142 164 Z',CB,11);c.fillStyle=CM;c.fillRect(-136,146,272,9);
 if(atras)mudo(()=>{T('VOS',0,-26,166,{color:CM,sw:18});rr(c,-88,70,176,14,7,'#FFC93C')});
 else{c.fillStyle=mix(CA,'#000000',.22);c.fillRect(-7,-160,14,286);fig('M0 -160 V126',null,8);for(let i=0;i<5;i++)circ(19,-128+i*58,10,CM,6);for(const z of [-1,1])fig(`M${z*112} 22 L${z*62} 82`,null,24),fig(`M${z*112} 22 L${z*62} 82`,null,10,CM);mudo(()=>T('V',76,-78,92,{color:'#FFC93C',sw:14}))}
 fig('M-72 -186 C-36 -216 36 -216 72 -186 L56 -146 C26 -166 -26 -166 -56 -146 Z',CB,10);fig('M-58 -170 C-28 -190 28 -190 58 -170',null,7,CM)});
// la misma campera puesta: se dibuja encima del personaje y sigue sus brazos (abajo, arriba, saludo, cintura, ofrecer, senalar)
const CODO={abajo:[172,-104,176,-180],arriba:[236,-520,232,-330],saludo:[262,-440,236,-270],cintura:[112,-128,226,-176],ofrecer:[226,-206,190,-140],senalar:[272,-262,190,-190]};
const abrigo=(x,y,s,k,o)=>{const l=o.l||0;en(x,y-(o.salto||0),s,0,()=>{c.translate(0,Math.sin(l*2.6)*2);const u=(a,b,t)=>[lerp(a[0],b[0],t),lerp(a[1],b[1],t)];
 [-1,1].forEach((z,i)=>{const n=o.brazos[i],[hx,hy,ex,ey]=CODO[n],m=n==='saludo'?Math.sin(l*9)*26:n==='arriba'?Math.sin(l*7+z)*12:0,P=[[z*96,-214],[z*ex,ey],[z*(hx+m),hy]],hasta=t=>{const a=u(P[0],P[1],t);return `M${P[0]} Q${a} ${u(a,u(P[1],P[2],t),t)}`};
  circ(P[2][0],P[2][1],34,mix(S.GENTE[k].k,K,.02),11);fig(hasta(.8),null,78);fig(hasta(.8),null,56,CB);fig(hasta(.62),null,56,CM)});
 for(const z of [-1,1]){c.save();c.scale(z,1);const p=new Path2D('M42 -234 L102 -242 C158 -160 164 -74 124 -26 C98 -10 64 -6 34 -6 Z');c.fillStyle=CA;c.fill(p);c.save();c.clip(p);c.fillStyle=CB;c.fillRect(0,-46,190,60);c.fillStyle=CM;c.fillRect(0,-32,190,8);c.restore();c.strokeStyle=K;c.lineWidth=11;c.lineJoin='round';c.stroke(p);fig('M36 -238 L100 -246 L114 -208 L44 -188 Z',CB,9);fig('M46 -210 L104 -224',null,6,CM);c.restore()}
 for(let i=0;i<3;i++)circ(56-i*2,-162+i*42,8,CM,5);mudo(()=>T('V',98,-136,58,{color:'#FFC93C',sw:10}))})};
// ---- el gorrito de cumpleaños, que sigue la cabeza ----
const gorro=(x,y,s,o)=>{const l=o.l||0;en(x,y-(o.salto||0),s,0,()=>{c.translate(0,Math.sin(l*2.6)*2-392);c.rotate((o.giro||0)+Math.sin(l*1.7)*.018);c.translate(-26,Math.sin(l*2.6)*3-204);c.rotate(-.14);
 const p='M-76 6 L-2 -166 L76 6 Q0 34 -76 6 Z';fig(p,RO,0);c.save();c.clip(new Path2D(p));for(let i=0;i<4;i++)fig(`M-110 ${10-i*52} L110 ${-34-i*52}`,null,18,'#FFE14D');c.restore();fig(p,null,11);circ(-2,-168,24,AG,9)})};
const pibe=(x,y,s,o={})=>{const p={brazos:['abajo','abajo'],...o};S.signo(c,x,y,s,'vos',p);if(p.campera)abrigo(x,y,s,'vos',p);if(p.gorro!==false)gorro(x,y,s,p)};
const elrata=(x,y,s,o={})=>{const p={brazos:['abajo','abajo'],...o};S.signo(c,x,y,s,'rata',p);if(p.campera)abrigo(x,y,s,'rata',p)};
const manga=(x,y,s,a)=>en(x,y,s,a,()=>{fig('M-42 0 C-44 44 -52 78 -60 116 L22 124 C26 82 36 42 38 0 Q2 -46 -42 0 Z',CM,9);fig('M-60 116 L22 124 L18 162 L-67 154 Z',CB,9);fig('M-52 134 L10 140',null,6,CM)});
// ---- cotillón ----
const guirnalda=(l,x0,x1,y,sag)=>{c.strokeStyle=K;c.lineWidth=7;c.beginPath();c.moveTo(x0,y);c.quadraticCurveTo((x0+x1)/2,y+sag*2,x1,y);c.stroke();const n=9;for(let i=0;i<n;i++){const t=(i+.5)/n;en(lerp(x0,x1,t),y+4*sag*t*(1-t),1,(.5-t)*.5+Math.sin(l*2.4+i)*.08,()=>fig('M-36 0 H36 L0 72 Z',COL[i%5],8))}};
const inflado=(x,y,s,k,l)=>en(x+Math.sin(l*1.3+x)*9,y+Math.sin(l*1.7+x)*13,s,Math.sin(l+x)*.06,()=>{fig('M0 96 Q26 200 -8 330',null,6);fig('M0 92 L-15 116 H15 Z',k,9);c.beginPath();c.ellipse(0,0,78,94,0,0,7);c.fillStyle=k;c.fill();c.strokeStyle=K;c.lineWidth=10;c.stroke();c.fillStyle='rgba(255,255,255,.5)';c.beginPath();c.ellipse(-30,-36,13,25,.5,0,7);c.fill()});
const papelitos=(l,n=26,v=.15)=>{for(let i=0;i<n;i++){const u=(l*v*(1+(i%5)*.14)+i*.618)%1;c.save();c.translate((i*197)%1080+Math.sin(l*2+i)*30,-40+u*1330);c.rotate(l*3+i);c.globalAlpha*=Math.min(1,(1-u)*4);c.fillStyle=COL[i%5];c.fillRect(-12,-7,24,14);c.restore()}};
const torta=(x,y,s,l)=>en(x,y,s,0,()=>{rr(c,-158,-18,316,26,12,'#fff',K,9);rr(c,-122,-128,244,112,16,'#FF9BC2',K,10);fig('M-122 -96 V-116 Q-122 -134 -104 -134 H104 Q122 -134 122 -116 V-96 Q104 -66 88 -96 Q70 -54 50 -96 Q30 -70 12 -96 Q-8 -52 -30 -96 Q-50 -70 -68 -96 Q-94 -58 -122 -96 Z','#FFF7EA',9);for(let i=-1;i<2;i++){rr(c,i*66-10,-194,20,62,6,['#7C5CFF','#FFC93C','#22B573'][i+1],K,8);A.llama(c,i*66,-196,.2,l+i)}});
const mesa=(x,y,w)=>{rr(c,x-w/2,y,w,26,10,'#8B5A3C',K,10);for(const z of [-1,1])rr(c,x+z*(w/2-30)-13,y+26,26,1385-y-26,6,'#74462D',K,9)};
const portal=(x,y,w,h,f)=>{rr(c,x-w/2,y-h,w,h+8,10,'#7A4A2E',K,12);c.fillStyle=A.grad(c,0,y-h,0,y,f);c.fillRect(x-w/2+30,y-h+30,w-60,h-24)};
const sala=(l,o={})=>{B.cielo(o.pared||['#0A6F80','#17B3B3','#B4F0DC']);c.save();c.globalAlpha=.12;c.fillStyle='#fff';for(let i=0;i<8;i++)c.fillRect(i*154-20,0,62,1290);c.restore();piso(1290,'#5C3524','#8A5638');guirnalda(l,250,1110,-6,52)};
// ---- el papel del regalo: reciclado del Día de la Madre ----
const estampa=g=>{g.save();g.fillStyle='#FFC2DC';g.fillRect(-150,-190,300,200);g.rotate(-.14);g.textAlign='center';g.font=`400 31px ${B.F}`;for(let j=-5;j<4;j++)for(let i=-2;i<3;i++){const x=i*216+(j%2?108:0),y=j*43;g.fillStyle=j%2?'#D6246B':'#8E2FA8';g.fillText('FELIZ DÍA, MAMÁ',x,y);S.corazon(g,x+108,y-11,11,'#FF2D6B',{borde:false})}g.restore()};
const MAMA={cinta:null,estampa,texto:''};
const etiqueta=(x,y,s,a,nombres)=>en(x,y,s,a,()=>{const h=98+nombres.length*74;fig('M0 -8 L-60 -70',null,6);fig(`M-118 0 L-92 -30 H132 V${h-30} H-118 Z`,'#FFFDF6',9);circ(-88,-2,9,K);mudo(()=>{T('PARA:',8,22,52,{stroke:null,color:'#8A7FA8'});nombres.forEach((n,i)=>{const y=88+i*70;T(n,8,y,66,{stroke:null,color:K});if(i<nombres.length-1)fig(`M-76 ${y+6} L92 ${y-8}`,null,11,'#FF2D55')})})});
const tilde=(x,y,p)=>en(x,y,p,-.05,()=>{circ(0,0,66,'#22B573',10,'#fff');fig('M-30 2 L-8 26 L32 -24',null,18,'#fff')});
// ---- llaves, puerta y cartel ----
const llaves=(x,y,s,a)=>en(x,y,s,a,()=>{for(const [g,k] of [[-.42,'#C9D2E8'],[.06,'#FFC93C']]){c.save();c.rotate(g);fig('M-13 96 H13 V262 L0 280 L-13 262 Z M13 176 H40 V200 H13 M13 220 H34 V244 H13',k,9);circ(0,72,44,k,9);circ(0,64,15,mix(k,'#000000',.55),7);c.restore()}
 c.save();c.rotate(.52);fig('M0 34 V86',null,7);fig('M-56 128 L0 78 L56 128 H42 V188 H-42 V128 Z',RO,9);rr(c,-13,146,26,42,4,'#FFF1DC',K,6);c.restore();circ(0,0,50,null,24);circ(0,0,50,null,9,'#E9EEF9')});
const cerradura=(x,y,s,l)=>en(x,y,s,0,()=>{rr(c,-74,-118,148,236,36,'#FFC93C',K,11);rr(c,-52,-96,104,192,26,'#FFE59A');circ(0,-18,30,K);fig('M-13 -4 L-22 62 H22 L13 -4 Z',K,4);for(const [a,b,d] of [[-104,-100,0],[108,-60,1.4],[-92,92,2.6],[96,110,3.7]]){const z=.6+.4*Math.sin(l*6+d);en(a,b,z,0,()=>fig('M0 -34 Q4 -4 34 0 Q4 4 0 34 Q-4 4 -34 0 Q-4 -4 0 -34 Z','#fff',6))}});
const termo=(x,y,s,on)=>en(x,y,s,0,()=>{rr(c,-15,110,30,640,8,'#39324F',K,9);rr(c,-132,-122,264,240,26,'#1A1424',K,11);mudo(()=>{T('02:14',0,-70,58,{color:'#8E99D6',stroke:null});T('28°',10,42,132,{color:on?'#FF5C4A':'#C2443C',stroke:null})})});
const viento=(l,desde)=>{c.save();c.strokeStyle='rgba(255,255,255,.75)';c.lineWidth=11;c.lineCap='round';for(let i=0;i<6;i++){const u=((l-desde)*.75+i*.37)%1,x=1250-u*1650,y=660+i*118;c.globalAlpha=.8*Math.sin(u*Math.PI);c.beginPath();c.moveTo(x,y);c.bezierCurveTo(x+90,y-34,x+170,y+34,x+280,y);c.stroke()}c.globalAlpha=1;for(let i=0;i<7;i++){const u=((l-desde)*.62+i*.29)%1;en(1160-u*1300,620+(i*173)%640+Math.sin(l*5+i)*40,.9,l*4+i,()=>fig('M0 -24 Q22 0 0 24 Q-22 0 0 -24 Z',['#8FCB5A','#FFB347','#E5783A'][i%3],6))}c.restore()};
const noche=(l,o={})=>{B.cielo(o.c||['#0C1238','#27307C','#6A5CB8']);rr(c,-40,520,400,800,0,'#B5563C',K,12);c.save();c.beginPath();c.rect(-40,526,394,800);c.clip();c.globalAlpha=.25;c.strokeStyle=K;c.lineWidth=6;for(let j=0;j<11;j++)for(let i=0;i<4;i++)c.strokeRect(-60+i*112+(j%2?56:0),532+j*70,112,70);c.restore();c.save();c.globalAlpha=.95;B.brillo(170,1000,420,'#FFC46B',.55);c.restore();portal(170,1298,300,600,['#FFD27A','#FFF0B8']);piso(1290,o.p||'#1B1A3E',o.p2||'#4B4A86')};
export const escenas=[
 // 1 · gancho: tu cumpleaños, el rata en la puerta y una caja en negro
 {efectos:q=>[[.05,'chime',.6],[q[1]-.05,'sub_drop',.5],[q[2],'stamp',.6],[q[2]+.42,'click',.7],[q[3]-.3,'riser',.35],[q[3],'stamp',.7],[q[4],'pop',.7],[q[5],'pop',.5]],
  dibujo(l,q){if(l<q[3]){const r=l>=q[1],u=ez(l,q[1]-.16,.42,Easing.easeOutBack),v=l>=q[2];sala(l);portal(800,1298,440,700,['#1A2360','#5A4FB0','#F08A7A']);inflado(80,700,.9,RO,l);inflado(1010,560,.72,'#FFE14D',l+2);
    mesa(505,1236,250);torta(505,1236,.8,l);
    elrata(lerp(806,800,u),lerp(1352,1392,u),lerp(.8,1.02,u),{l,cara:v?'orgullo':'picaro',brazos:['regalo','regalo'],regalo:{negro:'#0B0614'},mira:r?-.3:-.8,giro:r?Math.sin(l*5)*.03:0});
    pibe(218,1392,.9,{l,cara:v?'sorpresa':r?'duda':'risa',brazos:v?['cabeza','abajo']:r?['abajo','cara']:['arriba','arriba'],mira:r?1:0,salto:r?0:saltito(l)});papelitos(l);
    if(!r){T('ES TU',540,228,150);T('CUMPLEAÑOS',540,430,235,{color:AG,p:pop(l,-.2,.9)})}
    else if(!v){T('EL RATA',540,268,265,{color:AG,p:pop(l,q[1])});T('DE TU AMIGO',540,478,140,{p:pop(l,q[1]+.25)})}
    else{T('POR PRIMERA VEZ',540,238,190,{p:pop(l,q[2])});const g=l>=q[2]+.42,f=Math.abs(Math.cos(ez(l,q[2]+.22,.4,Easing.easeInOutCubic)*Math.PI));en(540,455,pop(l,q[2]+.08),-.02,()=>{rr(c,-378,-78,756,170,30,'rgba(15,6,20,.4)');rr(c,-386,-86,772,170,30,'#1A1424','#fff',8);mudo(()=>T('REGALOS QUE HIZO:',-358,0,82,{align:'left',stroke:null,max:520}));en(276,-2,1,0,()=>{rr(c,-74,-66,148,132,18,g?'#FFC93C':'#4A4266',K,8);c.scale(1,Math.max(.05,f));mudo(()=>T(g?'1':'0',0,8,116,{stroke:null,color:g?K:'#fff'}))})})}}
   else if(l<q[4]){const m=l-q[3];B.cielo(['#FF7A1A','#FFB52E','#FFE79A']);B.rayos(540,960,1700,20,'rgba(255,255,255,.28)',l*.6);piso(1330,'#8A3F0A','#C9701E');B.brillo(540,1040,560,'#FFFFFF',.7);
    S.regalo(c,540+Math.sin(m*44)*5,1375,2.75*(.8+.2*sp(m,0)),{negro:'#0B0614',texto:'?',a:Math.sin(m*30)*.02});T('TRAJO',540,232,170);T('REGALO',540,448,260,{color:AG,p:pop(l,q[3],.4)})}
   else{B.cielo(['#8E1147','#F03A78','#FFB3A0']);B.rayos(540,1000,1700,18,'rgba(255,255,255,.14)',l*.3);piso(1330,'#5A0A30','#8E1147');
    elrata(540,1420,1.38,{l,cara:l>=q[5]?'orgullo':'picaro',brazos:['regalo','regalo'],regalo:{negro:'#0B0614'},mira:l>=q[5]?0:-.5,giro:Math.sin(l*6)*.05,sinSombra:true});
    T('ES UNA PAVADA',540,240,200,{max:900,p:pop(l,q[4])});if(l>=q[5])T('NO ES NADA',540,452,190,{color:AG,p:pop(l,q[5])})}}},
 // 2 · el papel
 {entra:'telon',colorEntra:'#4B1E7A',efectos:q=>[[q[1]-.24,'paper_flip',.8],[q[1],'pop',.7],[q[1]+.55,'marker',.6]],
  dibujo(l,q){const v=l>=q[1],k=ez(l,q[1]-.34,.44,Easing.easeInOutCubic),f=Math.max(.04,Math.abs(Math.cos(k*Math.PI)));B.cielo(['#43186E','#8E46CC','#EDB2FF']);B.rayos(540,1080,1600,18,'rgba(255,255,255,.1)',l*.2);piso(1290,'#2E0F4F','#58288A');
   pibe(112,1375,.62,{l,cara:v?'duda':'feliz',mira:1,brazos:['abajo','abajo'],giro:v?.08:0});elrata(966,1375,.62,{l,cara:v?'orgullo':'picaro',mira:-1,brazos:['abajo','abajo']});
   en(540,1372,1,v?Math.sin(l*3)*.012:0,()=>{c.scale(f,1);S.regalo(c,0,0,2.5,k<.5?{negro:'#0B0614',texto:'?'}:{...MAMA,papel:'#FFC2DC'})});
   if(v)etiqueta(790,752,1.05*pop(l,q[1]+.5),.12,l>=q[1]+.75?['MAMÁ','VOS']:['MAMÁ']);
   if(!v)T('EL PAPEL DICE:',540,300,210);else{T('FELIZ DÍA,',540,214,155,{p:pop(l,q[1],.6)});T('MAMÁ',540,498,228,{color:'#FF8AC0',p:pop(l,q[1]+.12)})}}},
 // 3 · lo abrís
 {entra:'destello',efectos:q=>[[.05,'paper_flip',.8],[q[1]-.35,'riser',.4],[q[1],'chime',.7],[q[2],'pop',.8],[q[3],'pop',.8]],
  dibujo(l,q){B.cielo(['#FF8A1F','#FFC23C','#FFF3B8']);B.rayos(540,l<q[2]?900:1000,1700,20,'rgba(255,255,255,.3)',l*.35);piso(1300,'#9A4B10','#D98324');
   if(l<q[1]){const u=ez(l,.04,.6,Easing.easeOutCubic);pibe(540,1120,.84,{l,cara:u>.1?'sorpresa':'feliz',brazos:u>.1?['arriba','arriba']:['abajo','abajo'],miraY:1,sinSombra:true});
    c.save();c.globalAlpha=.75*u;c.fillStyle=A.grad(c,0,1000,0,520,['rgba(255,255,255,.95)','rgba(255,255,255,0)']);c.beginPath();c.moveTo(300,1010);c.lineTo(780,1010);c.lineTo(1010,520);c.lineTo(70,520);c.fill();c.restore();
    S.regalo(c,540+(u<.05?Math.sin(l*40)*5:0),1375,2.05,{...MAMA,papel:'#FFC2DC',tapa:[u*190,-u*150+u*u*40,u*1.5]});T('LO ABRÍS…',540,270,230,{p:pop(l,q[0],.8)})}
   else if(l<q[2]){const m=l-q[1],y=lerp(1120,850,sp(m,0,150,14));prenda(540,y,1.42,Math.sin(l*3)*.04,false);S.regalo(c,540,1375,1.7,{...MAMA,papel:'#FFC2DC',tapa:null});for(let i=0;i<7;i++){const a=i*.9+l*1.2,z=.6+.5*Math.sin(l*7+i*2);en(540+Math.cos(a)*(400+i%2*50),850+Math.sin(a)*250,z,0,()=>fig('M0 -42 Q5 -5 42 0 Q5 5 0 42 Q-5 5 -42 0 Q-5 -5 0 -42 Z','#fff',7))}
    T('¡UNA CAMPERA!',540,310,230,{color:AG,p:pop(l,q[1],.4)})}
   else{const d=l>=q[3];pibe(540,1392,1.0,{l,campera:true,cara:d?'enamorado':'risa',brazos:d?['cintura','cintura']:['cintura','saludo'],giro:Math.sin(l*5)*.05,salto:saltito(l,8,16)});
    T('JUSTO',540,215,160);T(d?'TU COLOR':'TU TALLE',470,420,250,{color:AG,max:730,p:pop(l,d?q[3]:q[2])});tilde(930,424,pop(l,(d?q[3]:q[2])+.18))}}},
 // 4 · remate seco: dice VOS en la espalda, y la foto de mayo
 {entra:'corte',quieta:true,efectos:q=>[[0,'sub_drop',.8],[q[1],'shutter',.9],[q[2],'stamp',.7]],
  dibujo(l,q){B.cielo(['#1E2438','#46506E','#8F9ABB']);piso(1300,'#141828','#2C3350');
   if(l<q[1]){pibe(262,1392,1,{l:2.6,cara:'aburrido',brazos:['abajo','senalar'],mira:0});prenda(752,962,1.12*(.94+.06*sp(l,0)),.03,true);T('JUSTO',540,215,160);T('TU CAMPERA',540,428,250,{color:RO})}
   else{const p=pop(l,q[1],.3);T('SE LA PRESTASTE',540,228,175,{p:pop(l,q[1],.7)});if(l>=q[2])T('EN MAYO',540,440,250,{color:RO,p:pop(l,q[2],.4)});
    en(540,962,p*.9,-.045,()=>{rr(c,-372,-384,760,800,16,'rgba(8,6,20,.45)');rr(c,-384,-396,768,800,16,'#FFFDF6',K,11);c.save();c.beginPath();c.rect(-344,-356,688,640);c.clip();c.fillStyle=A.grad(c,0,-356,0,284,['#7E93B4','#C5D0E2','#E9E3D4']);c.fillRect(-344,-356,688,640);c.fillStyle='#6E7F63';c.fillRect(-344,196,688,90);
     for(let i=0;i<14;i++){const u=(l*.22+i*.618)%1;en(-330+(i*167)%680+Math.sin(l*2+i)*16,-370+u*600,.8,l*2+i,()=>fig('M0 -24 Q22 0 0 24 Q-22 0 0 -24 Z',['#E5783A','#FFB347','#C8553D'][i%3],6))}
     pibe(-168,236,.64,{l,gorro:false,cara:'nervioso',brazos:['cruzado','ofrecer'],mira:1});elrata(150,236,.64,{l,campera:true,cara:'feliz',brazos:['cintura','saludo'],mira:-1});
     S.globo(c,'Mañana te la devuelvo',150,-338,{tam:50,max:380,lado:1,fondo:'#fff',p:pop(l,q[1]+.3)});c.restore();c.strokeStyle=K;c.lineWidth=6;c.strokeRect(-344,-356,688,640);mudo(()=>T('12 DE MAYO',0,344,78,{stroke:null,color:'#5B5470'}))})}}},
 // 5 · la cara de piedra
 {entra:'circulo',colorEntra:'#1E2438',efectos:q=>[[q[0],'pop',.6],[q[1],'chime',.7]],
  dibujo(l,q){const v=l>=q[1];B.cielo(['#B0124F','#FF4F8B','#FFC4D6']);B.rayos(540,980,1700,18,'rgba(255,255,255,.2)',l*.35);S.lluvia(c,l+2,{n:14,k:'#FFFFFF',a:.5});piso(1330,'#7A0C38','#B0124F');
   elrata(540,1410,1.3,{l,cara:v?'enamorado':'picaro',brazos:v?['pecho','ofrecer']:['pecho','pecho'],giro:Math.sin(l*5)*.06,salto:v?saltito(l,7,14):0,sinSombra:true});
   T('LA VI Y',540,232,190,{p:pop(l,q[0],.7)});if(v)T('PENSÉ EN VOS',540,440,245,{color:AG,p:pop(l,q[1],.4)})}},
 // 6 · el bolsillo y la cerradura
 {entra:'barrido',colorEntra:'#1B2C80',efectos:q=>[[q[1]-.05,'glitch',.4],[q[1],'chime',.6],[q[2],'sub_drop',.5],[q[3],'stamp',.8]],
  dibujo(l,q){if(l<q[2]){const v=l>=q[1],u=sp(l,q[1]-.18,120,13);B.cielo([mix(CA,'#ffffff',.18),CA,mix(CA,'#000000',.25)]);c.save();c.globalAlpha=.1;c.strokeStyle='#fff';c.lineWidth=10;for(let i=-10;i<22;i++){c.beginPath();c.moveTo(i*90,0);c.lineTo(i*90+520,H);c.stroke()}c.restore();
    c.fillStyle=mix(CA,'#000000',.3);c.fillRect(0,0,64,H);c.fillStyle=K;c.fillRect(64,0,11,H);for(let i=0;i<5;i++)circ(32,330+i*330,24,CM,9);
    const x=540+Math.sin(l*5)*6;if(v||u>0){en(x,lerp(1150,640,u),1,0,()=>{llaves(0,58,1.36,Math.sin(l*7)*.12)});c.save();c.lineCap='round';const hy=lerp(1160,650,u);c.strokeStyle=K;c.lineWidth=132;c.beginPath();c.moveTo(1180,hy-150);c.quadraticCurveTo(820,hy-80,x+36,hy+4);c.stroke();c.strokeStyle='#EDBB94';c.lineWidth=110;c.stroke();c.restore();circ(x+16,hy+14,78,'#F0BE96',11);fig(`M${x-52} ${hy+4} Q${x-20} ${hy+34} ${x-46} ${hy+58}`,null,9)}
    rr(c,206,1096,668,640,54,mix(CA,'#000000',.14),K,13);c.save();c.setLineDash([34,22]);c.strokeStyle='#C9D6FF';c.lineWidth=7;c.beginPath();c.roundRect(236,1130,608,578,36);c.stroke();c.restore();rr(c,190,1060,700,112,26,CB,K,13);c.fillStyle=CM;c.fillRect(202,1092,676,12);c.fillRect(202,1122,676,12);
    T('EN EL BOLSILLO',540,236,190,{p:pop(l,0,.85)});if(v)T('TUS LLAVES',540,446,240,{color:AG,p:pop(l,q[1],.4)})}
   else{const v=l>=q[3];B.cielo(['#1D2A40','#3C5470','#86A2BE']);rr(c,520,560,620,760,0,'#8C6A5A',K,12);c.save();c.beginPath();c.rect(526,566,620,760);c.clip();c.globalAlpha=.22;c.strokeStyle=K;c.lineWidth=6;for(let j=0;j<11;j++)for(let i=0;i<6;i++)c.strokeRect(500+i*112+(j%2?56:0),570+j*70,112,70);c.restore();
    piso(1290,'#16202F','#33465E');rr(c,620,650,380,652,12,'#5B3A2A',K,12);rr(c,652,684,316,618,8,'#2E9B73',K,10);rr(c,690,724,240,170,10,'#24805E',K,7);rr(c,690,1010,240,240,10,'#24805E',K,7);
    pibe(250,1385,.94,{l,gorro:false,cara:v?'llora':'frio',brazos:['cruzado','cruzado'],mira:.7,giro:Math.sin(l*34)*.012});
    c.save();c.strokeStyle='rgba(200,225,255,.55)';c.lineWidth=6;c.lineCap='round';for(let i=0;i<46;i++){const u=(l*1.5+i*.618)%1,x=(i*271)%1160;c.beginPath();c.moveTo(x-u*60,-60+u*1420);c.lineTo(x-u*60-9,-60+u*1420+52);c.stroke()}c.restore();
    if(v)cerradura(812,960,1.25*pop(l,q[3],.2),l);else{circ(812,958,26,'#C9D2E8',9)}
    T('EN JUNIO',540,232,180,{p:pop(l,q[2],.7)});if(v)T('CERRADURA NUEVA',540,430,210,{color:AG,p:pop(l,q[3],.4)})}}},
 // 7 · refrescó (28 grados)
 {entra:'circulo',colorEntra:'#0C1238',efectos:q=>[[q[1],'chime',.7],[q[2],'whoosh',.8],[q[2]+.1,'radar_ping',.4],[q[3],'pop',.8]],
  dibujo(l,q){const a=l>=q[1],f=l>=q[2],p=l>=q[3];noche(l);if(f&&!p)viento(l,q[2]);termo(934,672,.92,Math.sin(l*8)>-.3);
   if(!f){const u=ez(l,q[1]-.22,.36,Easing.easeInOutCubic);pibe(lerp(318,412,u),1385,.94,{l,campera:true,cara:a?'risa':'feliz',brazos:a?['abajo','abajo']:['abajo','saludo'],mira:a?0:1,giro:.13*u});
    elrata(lerp(770,684,u),1385,.94,{l,cara:a?'enamorado':'feliz',brazos:a?['ofrecer','abajo']:['saludo','abajo'],mira:a?0:-1,giro:-.14*u});
    if(a)S.corazon(c,560,650,(74+8*Math.sin(l*9))*pop(l,q[1]),'#FF2D6B');T(a?'TE ABRAZA':'SE VA…',540,320,a?250:270,{color:a?AG:'#fff',p:pop(l,a?q[1]:q[0],.6)})}
   else{pibe(292,1385,.94,{l,campera:true,cara:p?'aburrido':'duda',brazos:['abajo','abajo'],mira:p?0:1});elrata(712+(p?0:Math.sin(l*46)*5),1385,.98,{l,cara:p?'picaro':'nervioso',brazos:p?['senalar','cintura']:['cruzado','cruzado'],mira:p?-1:-.2,giro:p?-.06:0});
    T('REFRESCÓ',540,p?240:312,p?165:240,{color:p?'#fff':'#BFEFFF',p:p?1:pop(l,q[2],.4)});if(p)T('¿ME LA PRESTÁS?',540,440,230,{color:AG,p:pop(l,q[3],.4)})}}},
 // 8 · y se la prestás (y el año que viene, de nuevo)
 {entra:'destello',efectos:q=>[[q[1],'chime',.6],[q[2]-.05,'paper_flip',.7],[q[2],'riser',.35],[q[3],'stamp',.7]],
  dibujo(l,q){if(l<q[2]){const v=l>=q[1];noche(l,{c:['#4A2A86','#E8607C','#FFD08A'],p:'#4A2348',p2:'#8E4A78'});c.fillStyle='#FFF0B8';circ(930,1090,130,'#FFF0B8');piso(1290,'#4A2348','#8E4A78');
    elrata(740+ez(l,q[1],2.4,Easing.easeInOutCubic)*130,1385,.94,{l,campera:true,cara:'risa',brazos:['saludo','cintura'],mira:-.4,salto:saltito(l,8,22)});pibe(300,1385,.98,{l,cara:v?'feliz':'aburrido',brazos:v?['pecho','saludo']:['cintura','abajo'],mira:v?.8:.6});
    if(v)for(let i=0;i<4;i++){const u=((l-q[1])*.55+i/4)%1;c.save();c.globalAlpha*=Math.min(1,(1-u)*2.5);S.corazon(c,520+Math.sin(l*3+i*2)*34,860-u*270,22+i*7,'#FF2D6B',{borde:false});c.restore()}
    T('SE LA PRESTÁS',540,236,200,{p:pop(l,q[0],.7)});if(v)T('PORQUE LO QUERÉS',540,440,200,{color:AG,p:pop(l,q[1],.5)})}
   else{const v=l>=q[3],m=l-q[2];sala(l,{pared:['#5B2FA8','#A45BE8','#FFD0F2']});inflado(80,720,.9,'#FFE14D',l);inflado(1004,700,.9,AG,l+2);
    pibe(112,1385,.62,{l,cara:v?'aburrido':'duda',mira:v?0:1});elrata(966,1385,.62,{l,cara:v?'risa':'picaro',mira:-1,brazos:['cintura','abajo'],salto:v?saltito(l,8,14):0});papelitos(l);
    const w=v?sp(l,q[3]-.05,170,11):0;S.regalo(c,540,1380,2.15*pop(l,q[2]-.05,.5),{...MAMA,papel:'#FFC2DC',tapa:[0,-54*w,-.07*w],asoma:()=>{if(w>.02){fig(`M-106 -180 Q-100 ${-180-58*w} -34 ${-180-66*w} Q50 ${-180-76*w} 92 ${-180-58*w} L110 -180 Z`,CA,9);c.save();c.beginPath();c.rect(-140,-300,280,120);c.clip();fig(`M-40 ${-172-50*w} Q0 ${-196-50*w} 42 ${-176-54*w} L34 ${-150-46*w} Q0 ${-168-44*w} -32 ${-148-44*w} Z`,CB,8);fig(`M-30 ${-164-48*w} Q0 ${-182-48*w} 34 ${-166-50*w}`,null,5,CM);c.restore();manga(-76,-178,.86*w,.1+Math.sin(l*9)*.12)}}});
    etiqueta(822,800-24*w,.92*pop(l,q[2]+.35),.1,['MAMÁ','VOS','VOS']);
    if(!v){T('ADIVINÁ',540,250,176,{p:pop(l,q[2],.7)});T('QUÉ TE REGALA',540,462,216,{color:AG,p:pop(l,q[2]+.4)})}else{T('EL AÑO',540,232,165);T('QUE VIENE',540,446,245,{color:AG,p:pop(l,q[3],.4)})}}}},
 // 9 · cierre: todos miran al que tiene la campera
 {entra:'telon',colorEntra:'#5B2FA8',efectos:q=>[[q[0],'pop',.5],[q[2],'chime',.6]],
  dibujo(l,q){B.cielo(['#073B4C','#118AA0','#8CF0D8']);B.rayos(540,1150,1500,20,'rgba(255,255,255,.1)',l*.15);const v=l>=q[2];
   [['manco',160,1332,.56,v?'enojado':'feliz',v?['cruzado','cruzado']:['abajo','abajo'],1],['llego',918,1332,.56,v?'duda':'feliz',v?['senalar','cintura']:['abajo','saludo'],-1],['vos',372,1352,.66,v?'aburrido':'risa',v?['cintura','senalar']:['abajo','abajo'],1]].forEach(([k,x,y,s,f,b,m],i)=>S.signo(c,x,y,s*pop(l,.05+i*.09,.5),k,{l:l+i*.6,cara:f,brazos:b,mira:v?m*.9:0,salto:v?0:Math.max(0,Math.sin(l*5+i*1.3))*16}));
   const p=pop(l,.34,.5);if(p>.01)elrata(676,1352,.7*p,{l,campera:true,cara:v?'nervioso':'orgullo',brazos:v?['abajo','abajo']:['cintura','abajo'],mira:v?Math.sin(l*4)*.8:0,giro:v?Math.sin(l*30)*.012:0})}},
];
