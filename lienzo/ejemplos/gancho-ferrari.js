// Ferrari en 3 cosas · gancho con la sorpresa en negro. Los tiempos salen de q (inicio de cada subtítulo).
import * as B from '/lienzo/base.js'; import * as A from '/lienzo/arte.js';
const {c,W,H,T,tag,pie,ez,sp,pop,cuenta,num,lerp,clamp,Easing,mix}=B;
export const musica='finance_drive';
const COL=['#E5261F','#FFC21F','#0E8F6B','#1E62E0','#8E3BD1'];
// lata de pintura con pincel: la sorpresa. x centro, y piso; mide unos 520 px de alto
const lata=(g,x,y,s,col='#E5261F')=>{g.save();g.translate(x,y);g.scale(s,s);const cil=(k)=>A.grad(g,-170,0,170,0,[mix(k,'#0c0818',.4),k,mix(k,'#ffffff',.5),k,mix(k,'#0c0818',.45)]);
 g.save();g.translate(95,-330);g.rotate(.42);A.rr(g,-24,-300,48,250,22,'#C98A46');A.rr(g,-24,-300,16,250,10,'#E8B273');A.rr(g,-44,-80,88,70,8,'#B9C2D0');g.fillStyle=col;g.beginPath();g.moveTo(-44,-12);g.lineTo(44,-12);g.lineTo(30,110);g.lineTo(-30,110);g.fill();g.restore();
 g.strokeStyle='#8F9AAC';g.lineWidth=12;g.beginPath();g.arc(0,-300,176,Math.PI*1.02,Math.PI*1.62);g.stroke();
 g.fillStyle=cil('#C3CCDA');g.beginPath();g.moveTo(-170,-300);g.lineTo(-170,-20);g.ellipse(0,-20,170,36,0,Math.PI,0,true);g.lineTo(170,-300);g.fill();
 g.fillStyle=cil(col);g.beginPath();g.moveTo(-170,-225);g.ellipse(0,-225,170,36,0,Math.PI,0,true);g.lineTo(170,-80);g.ellipse(0,-80,170,36,0,0,Math.PI);g.fill();
 g.fillStyle='#E6EBF3';g.beginPath();g.ellipse(0,-300,178,44,0,0,7);g.fill();g.fillStyle=col;g.beginPath();g.ellipse(0,-298,154,34,0,0,7);g.fill();
 g.fillStyle=col;for(const [a,w,h] of [[-120,34,120],[-70,26,70],[30,30,150],[84,24,84]]){g.beginPath();g.roundRect(a-w/2,-280,w,h,w/2);g.fill()}g.restore()};
const cal=(x,y,s,a,b,g)=>{A.calendario(c,x,y,s,a,'',{a:g,color:'#E5261F'});c.save();c.translate(x,y);c.rotate(g);T(b,0,55*s,132*s,{color:'#1A0E1E',stroke:null});c.restore()};
const tarjeta=(x,y,w,h,col)=>{A.rr(c,x-w/2+8,y-h/2+12,w,h,34,'rgba(10,4,20,.4)');A.rr(c,x-w/2,y-h/2,w,h,34,col,'#fff',7)};
export const escenas=[
 {efectos:q=>[[.05,'whoosh',.5],[q[1],'pop',.5],[q[2],'pop',.5],[q[3]-.2,'riser',.45],[q[3]+.1,'sub_drop',.75],[q[4],'radar_ping',.5]],
  dibujo(l,q){B.cielo(['#7A0C1E','#D8271F','#FF8A3C']);B.rayos(540,1000,1700,20,'rgba(255,230,140,.15)',l*.12);const m=ez(l,q[3]-.12,.45,Easing.easeInOutCubic);
   if(m<1){c.save();c.globalAlpha=1-m;T('FERRARI: 3 COSAS',540,215,170);T('PARA GANAR MÁS',540,405,140,{color:'#FFD23F'});tag('VENDIENDO MENOS',540,585,104,'#fff','#C41230',{p:l<q[2]?.9:lerp(.9,1.06,sp(l,q[2],300,10)),a:-.03});c.restore()}
   // las tres cosas: dos se ven, la última queda en negro
   const y=970;if(m<1){c.save();c.globalAlpha=1-m;c.translate(-m*700,0);tarjeta(195,y,290,470,'#1583D6');cal(195,y+45,.72,'ESPERA','2028',Math.sin(l*3)*.04);T('1',195,y-170,96);
    tarjeta(540,y,290,470,'#5B2A9B');A.car(c,540,y+125,.29,{rot:l*9});T('2',540,y-170,96);c.restore()}
   const x=lerp(885,540,m),w=lerp(290,1000,m),h=lerp(470,1010,m),yy=lerp(y,870,m);tarjeta(x,yy,w,h,mix('#FFD23F','#FF5A9E',m));
   c.save();const s=lerp(.52,1.42,m);c.translate(x,lerp(y+195,1290,m));c.scale(s,s);c.translate(-540,-1290);B.incognita(g=>lata(g,540,1290,1),l,{y:1110,size:300,brillo:'#fff'});c.restore();
   if(m<1){c.save();c.globalAlpha=1-m;T('3',885,y-170,96);c.restore()}
   if(l>q[3])T('LA ÚLTIMA…',540,248,160,{p:pop(l,q[3]+.1,.6)})}},
 {entra:'barrido',colorEntra:'#0B2A4A',efectos:q=>[[q[0]+.2,'sub_drop',.5],[q[2],'chime',.5],[q[2]+.5,'stamp',.55]],
  dibujo(l,q){B.mitades(['#0B3B66','#1C7FB8'],['#0B6B45','#2BC07E']);B.contador(0);
   T('AUTOS',270,290,130,{p:pop(l,0,.7)});T('GANANCIA',810,290,130,{p:pop(l,q[2]-.1,.7),max:470});
   const cae=ez(l,q[0]+.2,.6)*70;A.car(c,270,1230+cae*.6,.5,{rot:0});A.flecha(c,270,760,270,985,60,'#FF5A4A',ez(l,q[0]+.2,.5));T('-33',270,560,260,{p:pop(l,q[0]+.1),color:'#fff'});
   if(l>q[2]-.1){const g=ez(l,q[2],.8);A.stack(c,810,1290,300,Math.max(1,Math.round(16*g)),25);T('+13%',805,560,220,{p:pop(l,q[2]),color:'#FFD23F',max:420})}
   pie('Jul.–sep. de 2026 contra un año antes. Fuente: Ferrari',1515)}},
 {entra:'circulo',colorEntra:'#0D1238',efectos:q=>[[q[0],'pop',.5],[q[1],'stamp',.5],[q[3],'riser',.35],[q[3]+.5,'chime',.5]],
  dibujo(l,q){B.cielo(['#0D1238','#273C8F','#6F7BD9']);B.estrellas(l,90,5);B.brillo(850,330,300,'#FFF3C9',.35);B.contador(1);B.piso(1290,['#1C2250','#0B0E2A']);
   T('1. TE HACE',540,240,150,{p:pop(l,0,.7)});T('ESPERAR',540,440,250,{p:pop(l,q[1]),color:'#FFD23F'});
   const an=clamp((l-q[2])/(q[3]+.6-q[2])),an2=[2026,2027,2028][Math.min(2,Math.floor(an*3))];cal(845,745,1.05,'PEDIDOS',an2,.04+Math.sin(l*2)*.02);
   const k=['#FF8A3C','#2EC4B6','#E5487D','#FFD23F','#7BD389','#C77DFF'];for(let i=0;i<6;i++){const p=ez(l,.1+i*.09,.4,Easing.easeOutBack);A.persona(c,90+i*118-(1-p)*300,1330+(i%2)*20+Math.sin(l*4+i)*6,.62,{color:k[i],pelo:['#3B2418','#1A1420','#8A4B20'][i%3]})}
   if(l>q[3])tag('HASTA 2028',345,745,112,'#FFD23F','#1A0E1E',{p:pop(l,q[3]+.25),a:-.04});pie('Según su director ejecutivo, 3 de noviembre de 2026',1515)}},
 {entra:'telon',colorEntra:'#2A0A3A',efectos:q=>[[q[1],'stamp',.5],[q[2],'whoosh',.45],[q[3],'sub_drop',.6],[q[3]+.7,'chime',.45]],
  dibujo(l,q){B.cielo(['#1A0B2E','#5A1A6B','#B23A8E']);B.focos(l,'rgba(255,225,240,.22)','#6A2A86');B.contador(2);
   T('2. VENDE MODELOS',540,235,130,{p:pop(l,0,.7)});T('MÁS CAROS',540,415,220,{p:pop(l,q[1]),color:'#FFD23F'});
   c.fillStyle='#2A0F40';c.beginPath();c.ellipse(540,1325,500,84,0,0,7);c.fill();c.fillStyle='#D98BE8';c.beginPath();c.ellipse(540,1302,500,80,0,0,7);c.fill();
   const x=lerp(-600,540,ez(l,.05,.8,Easing.easeOutBack));A.car(c,x,1312,1.0,{color:'#FFC21F',rim:'#2B2B35',rot:(540-x)*-.01});
   if(l>q[3]-.2)T(num(cuenta(l,q[3]-.1,.8,3.6),1)+' MILLONES €',540,690,190,{p:pop(l,q[3]-.2)});pie('Ferrari F80, precio base al presentarlo (octubre de 2024)',1515)}},
 {entra:'corte',efectos:q=>[[0,'sub_drop',.75],[.1,'riser',.5],[q[1],'radar_ping',.55]],
  dibujo(l,q,d){B.cielo(['#120818','#3A1030','#FF5A9E']);B.rayos(540,960,1700,18,'rgba(255,210,63,.16)',l*.35);B.contador(2);const z=1+.09*l/d;
   T('¿Y LA 3?',540,260,270,{p:pop(l,0,.6),color:'#FFD23F'});if(l>q[1])tag('NO ES UN AUTO',540,470,100,'#fff','#C41230',{p:pop(l,q[1]),a:-.03});
   c.save();c.translate(540,1330);c.scale(1.14*z,1.14*z);c.translate(-540,-1330);B.incognita(g=>lata(g,540,1330,1),l,{y:1150,size:310});c.restore()}},
 {entra:'destello',efectos:q=>[[0,'stamp',.7],[.05,'chime',.55],[q[1],'pop',.5],[q[2],'pop',.5],[q[3],'sub_drop',.6],[q[3]+.35,'chime',.5]],
  dibujo(l,q){const n=clamp((l-q[1]+.1)/.75,0,4.99),k=Math.floor(n),col=COL[l<q[1]?0:k%5],m=ez(l,q[3]-.15,.4,Easing.easeInOutCubic);B.cielo(['#0B5C63','#19A59A','#B5F0D0']);B.rayos(540,900,1700,22,'rgba(255,255,255,.12)',l*.12);B.piso(1240,['#0E6A6B','#083B44']);B.contador(3,3,true);
   if(m<1){c.save();c.globalAlpha=1-m;T('3. LA PINTURA',540,250,180,{p:pop(l,0,.6),color:'#FFD23F'});if(l>q[1])T('LAS COSTURAS',540,425,130,{p:pop(l,q[1])});if(l>q[2])T('CADA DETALLE',540,575,130,{p:pop(l,q[2])});
    const b=ez(l,q[1]-.2,.4,Easing.easeInOutCubic);lata(c,lerp(540,860,b),lerp(1330,1000,b),lerp(1.3,.62,b),col);
    if(b>0){c.save();c.beginPath();c.rect(0,700,W,900);c.clip();const p=ez(l,q[1]-.2+0,.5),r=(n-k),prev=k?COL[(k-1)%5]:'#C9CED8';const X=lerp(-600,500,p);A.car(c,X,1335,.98,{color:prev});c.beginPath();c.rect(0,700,60+ez(r,0,.45)*960,900);c.clip();A.car(c,X,1335,.98,{color:col,noShadow:1});c.restore()}c.restore()}
   if(m>0){c.save();c.globalAlpha=m;T('MÁS DE',540,235,120,{p:pop(l,q[3],.6)});T('1 DE CADA 5 €',540,440,235,{p:pop(l,q[3],.6),color:'#FFD23F'});if(l>q[4])tag('QUE FACTURA EN AUTOS Y REPUESTOS',540,640,66,'#fff','#0B4A4E',{p:pop(l,q[4])});
    for(let i=0;i<5;i++){const on=i===4,p=pop(l,q[3]+.1+i*.09),x=[170,390,170,390,790][i],y=[860,860,1100,1100,985][i];c.save();if(!on)c.globalAlpha*=.5;A.coin(c,x,y,(on?215+10*Math.sin(l*6):96)*p,{a:Math.sin(l*2+i)*.08});c.restore()}
    c.restore()}
   pie(m>.5?'Más del 21% de esos ingresos, jul.–sep. 2026. Fuente: Ferrari':'Lo que Ferrari llama «personalización»',1515)}},
 {entra:'barrido',colorEntra:'#C41230',efectos:q=>[[0,'pop',.5],[q[2],'chime',.5],[q[3],'pop',.45]],
  dibujo(l){B.cielo(['#2A0F5E','#8A2C8A','#FF7A4A']);B.rayos(540,1150,1600,22,'rgba(255,230,160,.13)',l*.1);const n=l/.7,k=Math.floor(n),X=70+ez(n-k,0,.5)*950;c.fillStyle='#1E0B40';c.beginPath();c.ellipse(540,1300,500,60,0,0,7);c.fill();
   A.car(c,540,1300,.96,{color:COL[(k+4)%5],rot:0});c.save();c.beginPath();c.rect(0,900,X,500);c.clip();A.car(c,540,1300,.96,{color:COL[k%5],rot:0,noShadow:1});c.restore()}},
];
