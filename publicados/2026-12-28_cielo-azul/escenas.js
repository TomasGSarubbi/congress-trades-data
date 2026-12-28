// ¿Por qué el cielo es azul? · escenas ilustradas. Los tiempos salen de q (inicio de cada subtítulo).
import * as B from '/lienzo/base.js'; import * as A from '/lienzo/arte.js';
const {c,W,H,T,tag,pie,ez,sp,pop,cuenta,num,lerp,clamp,Easing,mix}=B;
export const musica='bento_warm';
// Marte: planeta óxido con cráteres y casquete polar. g = contexto (para la silueta)
const marte=(g,x,y,r,giro=0)=>{g.save();g.translate(x,y);const k=g.createRadialGradient(-r*.35,-r*.4,r*.1,0,0,r);k.addColorStop(0,'#FFB47A');k.addColorStop(.55,'#D2542B');k.addColorStop(1,'#6E2014');
 g.fillStyle=k;g.beginPath();g.arc(0,0,r,0,7);g.fill();g.save();g.beginPath();g.arc(0,0,r,0,7);g.clip();
 g.fillStyle='rgba(120,30,15,.45)';for(const [i,j,a,b] of [[-.45,.1,.22,.12],[.3,-.35,.16,.1],[.45,.35,.2,.13],[-.1,.5,.12,.08],[.05,-.05,.6,.07]]){g.beginPath();g.ellipse(i*r+giro*r*.2,j*r,a*r,b*r,.2,0,7);g.fill()}
 g.fillStyle='rgba(255,220,190,.35)';for(const [i,j,a] of [[-.5,-.4,.07],[.2,.15,.06],[.55,-.1,.05]]){g.beginPath();g.arc(i*r,j*r,a*r,0,7);g.fill()}
 g.fillStyle='#FFF4EC';g.beginPath();g.ellipse(-r*.05,-r*.93,r*.36,r*.12,0,0,7);g.fill();
 g.fillStyle='rgba(30,5,10,.35)';g.beginPath();g.arc(0,0,r*1.02,0,7);g.arc(-r*.3,-r*.28,r*1.05,0,7,true);g.fill();g.restore();g.restore()};
// onda: senoide entre x0 y x1, avanza con p (0..1)
const onda=(y,amp,lam,col,l,p,vel=260)=>{if(p<=0)return;c.save();c.beginPath();c.rect(90,y-amp-30,(W-180)*p,amp*2+60);c.clip();c.strokeStyle='rgba(10,5,30,.45)';c.lineWidth=30;c.lineCap='round';
 const tr=()=>{c.beginPath();for(let x=90;x<=W-90;x+=6){const yy=y+amp*Math.sin((x-l*vel)/lam*Math.PI*2);x===90?c.moveTo(x,yy):c.lineTo(x,yy)}c.stroke()};tr();c.strokeStyle=col;c.lineWidth=20;tr();c.restore()};
const ARC=['#FF3B3B','#FF9A2E','#FFE53B','#3BD16F','#2E9BFF','#5B4BFF','#B04BFF'];
export const escenas=[
 // 1 · gancho: «lo ves todos los días» + planeta en negro
 {efectos:q=>[[.05,'whoosh',.45],[q[1],'riser',.4],[q[2],'stamp',.6]],
  dibujo(l,q,d){B.cielo(['#0B4FC4','#2B8BF0','#9FD8FF']);B.brillo(860,330,420,'#FFFFFF',.55);
   A.nube(c,lerp(160,230,l/d),760,1.1,'#fff',.9);A.nube(c,lerp(900,820,l/d),640,.8,'#fff',.8);A.nube(c,lerp(780,700,l/d),1330,1.3,'#EAF6FF',.85);
   const m=ez(l,q[2]-.15,.45,Easing.easeInOutCubic);
   if(m<1){c.save();c.globalAlpha=1-m;T('LO VES',540,230,170,{p:pop(l,0,.7)});T('TODOS LOS DÍAS',540,420,160,{p:pop(l,.1,.7),color:'#FFD23F'});c.restore()}
   if(m>0){c.save();c.globalAlpha=m;T('¿POR QUÉ EL CIELO',540,235,140,{p:pop(l,q[2]-.1,.7)});T('ES AZUL?',540,430,230,{p:pop(l,q[2],.7),color:'#FFD23F'});c.restore()}
   const s=l<q[1]?1:lerp(1,1.25,ez(l,q[1],.6,Easing.easeOutBack));
   c.save();c.translate(540,1060);c.scale(s,s);c.translate(-540,-1060);B.incognita(g=>marte(g,540,1060,250),l,{y:1060,size:300});c.restore();
   if(l>q[1])tag('OTRO PLANETA',540,700,72,'#0B0614','#FFD23F',{p:pop(l,q[1]),a:-.04})}},
 // 2 · respuesta corta: el aire desvía el azul
 {entra:'telon',colorEntra:'#062A5C',efectos:q=>[[q[0]+.1,'pop',.45],[q[1],'whoosh',.5],[q[2],'chime',.5]],
  dibujo(l,q){B.cielo(['#031634','#0A3F8C','#1E7FD6']);B.estrellas(l,40,3,'#BFE6FF');
   T('EL AIRE DESVÍA',540,240,150,{p:pop(l,0,.7)});if(l>q[2]-.1)T('LA LUZ AZUL',540,440,210,{p:pop(l,q[2]-.1),color:'#5AD7FF'});
   A.sol(c,150,1010,120,l);
   const mol=[[380,850],[520,1180],[640,930],[780,1220],[880,860],[460,1020],[720,1080],[930,1060],[600,1300],[350,1250]];
   const b=ez(l,q[0],.7);c.strokeStyle='rgba(255,250,230,.85)';c.lineWidth=26;c.lineCap='round';c.beginPath();c.moveTo(270,1010);c.lineTo(lerp(270,1040,b),1010);c.stroke();
   if(l>q[1]){const k=ez(l,q[1],.9);mol.forEach(([x,y],i)=>{for(let j=0;j<4;j++){const a=i*1.3+j*Math.PI/2+l*.4,r=40+k*110;c.strokeStyle='rgba(90,215,255,.9)';c.lineWidth=9;c.beginPath();c.moveTo(x+Math.cos(a)*34,y+Math.sin(a)*34);c.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r);c.stroke()}})}
   mol.forEach(([x,y],i)=>{const p=pop(l,.05+i*.04,.4);if(p>0){c.fillStyle='#0B0614';c.beginPath();c.arc(x+4,y+6,30*p,0,7);c.fill();c.fillStyle=i%2?'#E8F4FF':'#BFE3FF';c.beginPath();c.arc(x+Math.sin(l*3+i)*6,y+Math.cos(l*2.5+i)*6,30*p,0,7);c.fill()}});
   if(l>q[1])tag('MOLÉCULAS DEL AIRE',540,660,54,'#5AD7FF','#04203F',{p:pop(l,q[1]+.3)});
   pie('Fuente: NASA Space Place y NOAA SciJinks',1515)}},
 // 3 · la luz blanca trae todos los colores
 {entra:'circulo',colorEntra:'#2A0B4A',efectos:q=>[[q[0],'shutter',.4],[q[2],'riser',.4],[q[2]+.5,'chime',.5]],
  dibujo(l,q){B.cielo(['#14062E','#3A0F6B','#6A2AA8']);B.rayos(540,1020,1700,18,'rgba(255,255,255,.05)',l*.1);
   T('LUZ BLANCA',540,240,200,{p:pop(l,0,.7)});if(l>q[2]-.1)T('= TODOS LOS COLORES',540,440,120,{p:pop(l,q[2]-.1),color:'#FFD23F'});
   A.sol(c,170,780,110,l,{color:'#FFE08A'});
   const b=ez(l,q[0],.6);c.strokeStyle='#FFFFFF';c.lineWidth=40;c.lineCap='round';c.beginPath();c.moveTo(260,850);c.lineTo(lerp(260,520,b),lerp(850,1020,b));c.stroke();
   // gota de agua grande que separa los colores
   c.fillStyle='rgba(200,235,255,.25)';c.strokeStyle='#E6F6FF';c.lineWidth=8;c.beginPath();c.moveTo(520,880);c.bezierCurveTo(600,980,640,1060,600,1120);c.bezierCurveTo(560,1180,470,1180,440,1120);c.bezierCurveTo(410,1060,450,980,520,880);c.fill();c.stroke();
   const f=ez(l,q[2]-.3,.9,Easing.easeOutCubic);ARC.forEach((k,i)=>{const a=-.32+i*.11;c.strokeStyle=k;c.lineWidth=30;c.beginPath();c.moveTo(590,1060);c.lineTo(590+Math.cos(a)*470*f,1060+Math.sin(a)*470*f+i*8);c.stroke()});
   pie('Fuente: NASA Space Place',1515)}},
 // 4 · ondas cortas: casi 6 veces más
 {entra:'barrido',colorEntra:'#04203F',efectos:q=>[[q[0],'whoosh',.4],[q[3]-.1,'sub_drop',.6],[q[3]+.1,'stamp',.6]],
  dibujo(l,q){B.cielo(['#021B2E','#064A63','#0E7C86']);c.strokeStyle='rgba(255,255,255,.07)';c.lineWidth=2;for(let x=0;x<W;x+=90){c.beginPath();c.moveTo(x,650);c.lineTo(x,1380);c.stroke()}
   if(l<q[3]-.15){T('ONDAS CORTAS',540,250,190,{p:pop(l,q[1]-.2,.7),color:'#5AD7FF'});T('VS. LARGAS',540,440,150,{p:pop(l,q[1]+.2,.7),color:'#FF6B5A'})}
   else{T('CASI',540,215,120,{p:pop(l,q[3]-.15,.7)});T('×'+num(cuenta(l,q[3]-.1,.7,6)),540,450,300,{p:pop(l,q[3]-.1),color:'#FFD23F'})}
   tag('AZUL',190,760,60,'#2E9BFF','#fff',{p:pop(l,0,.6)});onda(900,90,95,'#3FB4FF',l,ez(l,0,.8));
   tag('ROJO',190,1100,60,'#FF4B3B','#fff',{p:pop(l,q[1],.6)});onda(1230,90,250,'#FF5A4A',l,ez(l,q[1],.8));
   if(l>q[2]){const k=ez(l,q[2],.5);for(let i=0;i<7;i++){const a=i*.9+l*.6,x=540+Math.cos(a)*(120+k*300),y=900+Math.sin(a)*(60+k*130);c.fillStyle='rgba(63,180,255,.85)';c.beginPath();c.arc(x,y,16*k,0,7);c.fill()}}
   pie('Cálculo propio (Rayleigh): azul 450 nm vs. rojo 700 nm → 5,9 veces',1515)}},
 // 5 · atardecer: la luz cruza más aire
 {entra:'telon',colorEntra:'#5A1A3A',efectos:q=>[[q[1],'whoosh',.45],[q[2],'marker',.45],[q[3],'chime',.5]],
  dibujo(l,q){const t=ez(l,q[1],1.4,Easing.easeInOutCubic);B.cielo([mix('#0B4FC4','#3A0F4A',t),mix('#2B8BF0','#C2365A',t),mix('#9FD8FF','#FFB14A',t)]);
   T('AL ATARDECER',540,240,170,{p:pop(l,0,.7)});if(l>q[1])T('MÁS AIRE',540,440,220,{p:pop(l,q[1]),color:'#FFD23F'});
   // planeta grande abajo con su capa de aire
   c.fillStyle='rgba(140,210,255,.35)';c.beginPath();c.arc(540,2300,1270,0,7);c.fill();c.fillStyle='rgba(140,210,255,.25)';c.beginPath();c.arc(540,2300,1210,0,7);c.fill();
   c.fillStyle=A.grad(c,0,1050,0,1600,['#2FA05A','#1B6B3E']);c.beginPath();c.arc(540,2300,1120,0,7);c.fill();
   A.persona(c,540,1215,.55,{color:'#1A0E1E',pelo:'#1A0E1E'});
   // mediodía: camino corto desde arriba
   c.save();c.globalAlpha=1-t;A.sol(c,540,740,70,l);c.strokeStyle='#FFF3C9';c.lineWidth=14;c.setLineDash([26,18]);c.beginPath();c.moveTo(540,820);c.lineTo(540,1100);c.stroke();c.restore();
   // atardecer: sol bajo a un costado, camino largo por el aire
   if(t>0){c.save();c.globalAlpha=t;const sx=lerp(900,930,t);A.sol(c,sx,1010,80,l,{color:'#FF7A2E'});const p=ez(l,q[2],.7);
    c.setLineDash([26,18]);c.lineWidth=14;c.strokeStyle=mix('#5AD7FF','#FF5A3C',p);c.beginPath();c.moveTo(sx-90,1030);c.lineTo(lerp(sx-90,600,1),lerp(1030,1150,1));c.stroke();c.setLineDash([]);
    if(l>q[2]){for(let i=0;i<6;i++){const x=lerp(880,640,i/5),y=lerp(1050,1135,i/5);c.fillStyle='rgba(90,215,255,.9)';c.beginPath();c.arc(x+Math.cos(l*4+i)*30*p,y-40-p*60*(i%3),12,0,7);c.fill()}}
    c.restore()}
   if(l>q[3])tag('QUEDAN LOS ROJOS',540,640,64,'#FF4B3B','#fff',{p:pop(l,q[3]),a:-.03});
   pie('Fuente: NASA Space Place',1515)}},
 // 6 · intriga: el polvo lo da vuelta todo
 {entra:'corte',efectos:q=>[[0,'sub_drop',.7],[.1,'riser',.45],[q[1],'radar_ping',.5]],
  dibujo(l,q,d){B.cielo(['#1A0606','#4A140C','#8A3416']);B.brillo(540,1050,600,'#FF8A3C',.35);
   for(let i=0;i<70;i++){const a=i*2.4+l*(.3+(i%5)*.08),r=200+(i*37%420);c.fillStyle=`rgba(255,${150+(i%4)*20},90,${.35+(i%3)*.15})`;c.beginPath();c.arc(540+Math.cos(a)*r,1050+Math.sin(a)*r*.7,4+(i%4)*2,0,7);c.fill()}
   T('¿Y EN EL OTRO',540,240,160,{p:pop(l,0,.6)});T('PLANETA?',540,440,220,{p:pop(l,.15,.6),color:'#FFD23F'});
   if(l>q[1])tag('CULPA DEL POLVO',540,640,70,'#FFD23F','#1A0E1E',{p:pop(l,q[1]),a:.03});
   const z=1+.08*l/d;c.save();c.translate(540,1080);c.scale(1.15*z,1.15*z);c.translate(-540,-1080);B.incognita(g=>marte(g,540,1080,250),l,{y:1080,size:310});c.restore()}},
 // 7 · revelación: Marte, cielo naranja y atardecer azul
 {entra:'destello',efectos:q=>[[0,'stamp',.7],[.05,'chime',.55],[q[2],'pop',.5],[q[3]-.1,'riser',.4],[q[3]+.2,'chime',.55]],
  dibujo(l,q){const m=ez(l,q[1]-.1,.7,Easing.easeInOutCubic),u=ez(l,q[3]-.1,1.2,Easing.easeInOutCubic);
   B.cielo([mix(mix('#1A0B2A','#C9783A',m),'#1C2A4A',u),mix(mix('#3A1030','#E6A45A',m),'#3F6A9A',u),mix(mix('#6A2A20','#F2C47A',m),'#A9C8DA',u)]);
   if(u>0){B.brillo(540,1190,lerp(80,520,u),'#9FE0FF',.9*u)}
   if(m>0){c.save();c.globalAlpha=m;c.fillStyle=mix('#B8562A','#3A1C14',u);c.beginPath();c.moveTo(0,1180);for(let x=0;x<=W;x+=40)c.lineTo(x,1180-60*Math.sin(x*.006+1)-30*Math.sin(x*.017));c.lineTo(W,H);c.lineTo(0,H);c.fill();
    c.fillStyle=mix('#7A2E16','#24100C',u);c.beginPath();c.moveTo(0,1300);for(let x=0;x<=W;x+=40)c.lineTo(x,1290-40*Math.sin(x*.009+3));c.lineTo(W,H);c.lineTo(0,H);c.fill();
    if(u>0){c.fillStyle=`rgba(235,250,255,${u})`;c.beginPath();c.arc(540,1185,34,0,7);c.fill()}else{A.sol(c,850,780,55,l,{color:'#FFF0C0'})}c.restore()}
   // el planeta revelado: grande primero, después se achica arriba a la derecha
   const px=lerp(540,900,m),py=lerp(1010,760,m),pr=lerp(300,95,m);B.incognita(g=>marte(g,px,py,pr,l*.1),l,{rev:ez(l,0,.35),y:py,size:300});
   if(m<1){c.save();c.globalAlpha=1-m;T('MARTE',540,330,300,{p:pop(l,0,.6),color:'#FF8A4A'});c.restore()}
   const u2=ez(l,q[3]-.15,.25);if(m>0&&u2<1){c.save();c.globalAlpha=m*(1-u2);T('DE DÍA:',540,240,130,{p:pop(l,q[2]-.1,.7)});T('NARANJA',540,430,230,{p:pop(l,q[2]),color:'#FFB14A'});c.restore()}
   if(u>0){c.save();c.globalAlpha=u;T('ATARDECER',540,240,170);T('AZUL',540,440,250,{p:pop(l,q[3]+.1),color:'#9FE0FF'});c.restore()}
   pie('Fuente: NASA/JPL, rover Curiosity, 15 de abril de 2015',1515)}},
 // 8 · cierre: atardecer rojo y azul, lado a lado
 {entra:'barrido',colorEntra:'#1C2A4A',efectos:q=>[[0,'pop',.5],[q[2],'chime',.5],[q[3],'pop',.45]],
  dibujo(l){B.mitades(['#2A0A2A','#A12A4A','#FF8A3C'],['#0A1430','#24497A','#7FB6D6']);
   B.brillo(270,1180,300,'#FFB14A',.8);c.fillStyle='#FFE0A0';c.beginPath();c.arc(270,1190+Math.sin(l)*6,90,0,7);c.fill();
   B.brillo(810,1180,300,'#BFEFFF',.85);c.fillStyle='#EAFBFF';c.beginPath();c.arc(810,1190+Math.cos(l)*6,60,0,7);c.fill();
   c.fillStyle='#2E1424';c.fillRect(0,1240,W,H-1240);
   T('TIERRA',270,970,80,{color:'#FFD23F'});T('MARTE',810,970,80,{color:'#9FE0FF'})}},
];
