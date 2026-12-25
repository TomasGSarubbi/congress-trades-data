// ¿Qué signo vuelve siempre con su ex? · Los tiempos salen de q (inicio de cada subtítulo).
import * as B from '/lienzo/base.js'; import * as A from '/lienzo/arte.js'; import * as S from '/lienzo/signos.js';
const {c,W,H,T,tag,pie,ez,sp,pop,lerp,Easing}=B;
export const musica='bento_warm'; export const acento='#FFE14D';
const puesto=(l,n,k,bg)=>{tag('PUESTO '+n,540,205,92,'#fff',S.TINTA,{p:pop(l,.05),a:-.03});T(S.SIGNOS[k].n,540,440,300,{color:bg,p:pop(l,.35)})};
const foto=(x,y,a,p,k1,k2)=>{if(p<=0)return;c.save();c.translate(x,y);c.rotate(a);c.scale(p,p);A.rr(c,-112,-132,236,280,10,'rgba(20,5,30,.35)');A.rr(c,-118,-140,236,280,10,'#fff');c.save();c.beginPath();c.rect(-98,-120,196,190);c.clip();c.fillStyle='#8FE3FF';c.fillRect(-98,-120,196,190);S.signo(c,-46,150,.36,k1,{cara:'risa',sinSombra:true});S.signo(c,50,150,.36,k2,{cara:'enamorado',sinSombra:true});c.restore();S.corazon(c,0,104,24,'#FF2D6B',{borde:false});c.restore()};
const sueter=(x,y,s,a)=>{if(s<=0)return;c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);c.lineJoin='round';c.lineWidth=11;c.strokeStyle=S.TINTA;c.fillStyle='#3E7BE8';c.beginPath();c.moveTo(-60,-110);c.lineTo(-120,-86);c.lineTo(-190,60);c.lineTo(-136,88);c.lineTo(-96,8);c.lineTo(-96,128);c.lineTo(96,128);c.lineTo(96,8);c.lineTo(136,88);c.lineTo(190,60);c.lineTo(120,-86);c.lineTo(60,-110);c.quadraticCurveTo(0,-62,-60,-110);c.closePath();c.fill();c.stroke();c.save();c.clip();for(const [z,k] of [[-14,'#fff'],[24,'#FFE14D']]){c.strokeStyle=k;c.lineWidth=16;c.beginPath();for(let i=0;i<=16;i++)c.lineTo(-200+i*25,z+(i%2?-14:14));c.stroke()}c.restore();c.restore()};
export const escenas=[
 {efectos:q=>[[q[1],'click',.7],[q[1]+.15,'glitch',.4],[q[2],'paper_flip',.6],[q[3],'pop',.6],[q[3]+.7,'keystroke',.5]],
  dibujo(l,q){B.cielo(['#FF3F7F','#FF6B6B','#FFB067']);B.rayos(540,980,1500,18,'rgba(255,255,255,.12)',l*.12);
   const v=l>=q[2],b=l>=q[1];S.silueta(c,220,1395,.92,'cancer',{l,brazos:['abajo','arriba']});T('?',220,985,250,{color:'#FFE14D',p:1+.06*Math.sin(l*6)});
   c.save();c.translate(700,1010);c.rotate(.05+Math.sin(l*2)*.012+(b&&l<q[1]+.3?Math.sin(l*70)*.02:0));A.rr(c,-232,-352,480,720,64,'rgba(20,5,30,.35)');A.rr(c,-244,-364,480,720,64,'#1B0A2A');A.rr(c,-216,-336,424,664,42,v?'#E9E3FF':'#fff');
   if(!v){c.fillStyle='#E4DDF0';c.beginPath();c.arc(-4,-160,104,0,7);c.fill();S.corazon(c,-4,-152,60,'#FF2D6B',{roto:b,borde:S.TINTA});B.sinControl(()=>T('MI EX',-4,6,96,{stroke:null,color:S.TINTA}));const z=b?1-.12*Math.exp(-(l-q[1])*9):1;c.save();c.translate(-4,190);c.scale(z,z);A.rr(c,-176,-62,352,124,34,b?'#B81D3C':'#FF3B57');B.sinControl(()=>T(b?'BORRADO':'BORRAR',0,0,74,{stroke:null}));c.restore()}
   else{A.rr(c,-216,-336,424,116,42,'#8D49D6');B.sinControl(()=>T('MI EX',-4,-278,64,{stroke:null}));if(l>q[3])S.globo(c,'Hola, ¿estás?',186,-170,{lado:1,tam:44,p:pop(l,q[3])});if(l>q[3]+.7)S.globo(c,'Te extraño',186,-10,{lado:1,tam:44,p:pop(l,q[3]+.7)});if(l<=q[3])S.escribiendo(c,-6,-150,l,{p:pop(l,q[2]+.2)})}c.restore();
   if(!v){T('BORRA A SU EX',540,235,190,{});T('PARA SIEMPRE…',540,440,150,{color:'#FFE14D'})}else{T('3 DÍAS',540,290,250,{color:'#FFE14D',p:pop(l,q[2])});T('DESPUÉS…',540,490,150,{p:pop(l,q[2]+.25)})}}},
 {entra:'circulo',colorEntra:'#2B0F55',efectos:q=>[[q[1],'pop',.5],[q[3],'chime',.45]],
  dibujo(l,q){B.cielo(['#2B0F55','#5B22A0','#B23BB8']);B.estrellas(l,120,5);S.rueda(c,540,960,520,l*.35,{a:.42});
   S.podio(c,540,1335,.98,{});[['piscis',295,1165,2],['cancer',540,1077,1],['libra',785,1225,3]].forEach(([k,x,y],i)=>{S.silueta(c,x,y,.47*pop(l,.15+i*.18,.6),k,{l:l+i,tinta:'#170726'});T('?',x,y-190,130,{color:'#FFE14D',p:pop(l,.4+i*.18)})});
   T('LOS 3 SIGNOS QUE',540,205,130,{p:pop(l,0,.8)});T('VUELVEN',540,385,235,{color:'#FFE14D',p:pop(l,q[1])});T('CON SU EX',540,585,170,{p:pop(l,q[2])})}},
 {entra:'barrido',colorEntra:'#8A1F5C',efectos:q=>[[.05,'stamp',.6],[q[1],'sub_drop',.4],[q[2],'whoosh',.4],[q[4],'pop',.6]],
  dibujo(l,q){B.cielo(['#7A1E63','#D9478F','#FFC2DF']);B.focos(l,'rgba(255,240,200,.20)','#8A2A6B');
   const so=l>=q[1]&&l<q[2],du=l>=q[2]&&l<q[4];if(so)S.lluvia(c,l,{n:9,v:.5,baja:true,a:.8,que:(x,y)=>S.gotita(c,x,y,18,'#BFE6FF')});
   S.signo(c,l>=q[4]?390:540,1350,.98,'libra',{l,balanza:du?Math.sin(l*7)*.24:0,mira:du?Math.sin(l*5):l>=q[4]?1:0,cara:so?'triste':du?'duda':l>=q[4]?'nervioso':'feliz',brazos:du?['ofrecer','ofrecer']:l>=q[4]?['abajo','celular']:so?['pecho','abajo']:['saludo','cintura']});
   if(du){tag('SÍ',190,900,110,'#2FCDB2','#fff',{p:pop(l,q[2]),a:-.1});tag('NO',895,900,110,'#FF3B57','#fff',{p:pop(l,q[2]+.25),a:.1})}
   if(l>=q[4])S.globo(c,'¿Y si probamos otra vez?',1010,800,{lado:1,max:330,tam:56,p:pop(l,q[4])});puesto(l,3,'libra','#FFE14D')}},
 {entra:'telon',colorEntra:'#063B57',efectos:q=>[[.05,'stamp',.6],[q[2],'glitch',.4],[q[3],'whoosh',.5],[q[4],'chime',.6]],
  dibujo(l,q){B.cielo(['#0A5C8C','#12A5B8','#7DF0DA']);for(let i=0;i<5;i++){c.save();c.globalAlpha=.12;c.fillStyle='#fff';c.beginPath();const x=i*260-60+Math.sin(l+i)*40;c.moveTo(x,0);c.lineTo(x+110,0);c.lineTo(x+330,H);c.lineTo(x+90,H);c.fill();c.restore()}
   c.fillStyle='#F2D6A0';c.beginPath();c.ellipse(540,1700,900,400,0,0,7);c.fill();for(const [x,k,s] of [[90,'#FF6F91',1],[985,'#FF9F43',1.2]]){c.strokeStyle=k;c.lineWidth=34*s;c.lineCap='round';for(const a of [-.5,0,.5]){c.beginPath();c.moveTo(x,1370);c.quadraticCurveTo(x+a*60,1270,x+a*190+Math.sin(l*2+a*4)*16,1190-(a?0:60));c.stroke()}}
   S.lluvia(c,l,{n:14,a:.6,que:(x,y,i)=>{c.strokeStyle='#fff';c.lineWidth=5;c.beginPath();c.arc(x,y,12+i*7%26,0,7);c.stroke()}});
   const am=l>=q[3];if(am)S.lluvia(c,l,{n:18,a:.95,v:.4});S.signo(c,540,1360,1,'piscis',{l,salto:20+Math.sin(l*2.4)*18+(am?20:0),cara:am?'enamorado':l>=q[1]?'dormido':'feliz',brazos:am?['pecho','pecho']:l>=q[1]?['abajo','cabeza']:['saludo','abajo']});
   if(l>=q[1]&&l<q[3]){const f=l>=q[2]?1-ez(l,q[2]+.45,.5):1;c.save();c.globalAlpha=f;S.globo(c,'¡Siempre llegas tarde!',60,640,{lado:-1,max:300,tam:46,p:pop(l,q[1])});S.globo(c,'¡Y tú nunca escuchas!',1020,660,{lado:1,max:300,tam:46,p:pop(l,q[1]+.25),fondo:'#FFD0D8'});c.restore()}
   puesto(l,2,'piscis','#FFE14D')}},
 {entra:'circulo',colorEntra:'#1A0B33',efectos:q=>[[.05,'riser',.4],[q[1],'sub_drop',.7],[q[1]+.05,'chime',.5],[q[2],'shutter',.6],[q[3],'pop',.5],[q[4],'stamp',.6]],
  dibujo(l,q){const r=l>=q[1];B.cielo(['#1A0B33','#4A1C6E','#C2416B']);B.estrellas(l,90,9);if(r)B.rayos(540,1020,1500,20,'rgba(255,225,77,.13)',l*.2);B.brillo(540,1050,560,r?'#FFD23F':'#8D49D6',.45);c.fillStyle='#2A1033';c.beginPath();c.ellipse(540,1480,780,170,0,0,7);c.fill();
   if(!r){S.silueta(c,540,1360,1.02,'cancer',{l,tinta:'#0E0418'});T('?',540,985,300,{color:'#FFE14D',p:1+.08*Math.sin(l*9)});tag('PUESTO 1',540,205,92,'#FFE14D',S.TINTA,{p:pop(l,.05),a:-.03})}
   else{foto(200,840,-.14,pop(l,q[2]),'cancer','leo');foto(215,1160,.1,pop(l,q[2]+.22),'cancer','leo');
    S.signo(c,540,1360,1.02*lerp(.75,1,sp(l,q[1])),'cancer',{l,cara:l>=q[2]?'llora':'sorpresa',brazos:l>=q[2]?['pecho','celular']:['arriba','arriba'],mira:l>=q[4]?1:l>=q[2]?-1:0});
    if(l>=q[3]){S.globo(c,'Te amo',1020,740,{lado:1,tam:54,p:pop(l,q[3])});S.globo(c,'Yo más',800,890,{lado:-1,tam:50,p:pop(l,q[3]+.25)})}if(l>=q[4])sueter(880,1190,.92*pop(l,q[4]),.1+Math.sin(l*3)*.04);
    tag('PUESTO 1',540,205,92,'#FFE14D',S.TINTA,{a:-.03});T('CÁNCER',540,440,300,{color:'#FF8FA0',p:pop(l,q[1])})}}},
 {entra:'barrido',colorEntra:'#0C0614',efectos:q=>[[q[1],'sub_drop',.7],[q[2],'stamp',.7],[q[3],'radar_ping',.5]],
  dibujo(l,q){B.cielo(['#0C0614','#3A0F5C','#8E1F5F']);B.brillo(540,1000,640,'#D23C7D',.4);S.rueda(c,540,1000,620,-l*.1,{a:.18,color:'#5B22A0',linea:'#8D49D6'});c.fillStyle='#160726';c.beginPath();c.ellipse(540,1490,800,180,0,0,7);c.fill();
   const r=l>=q[1],s=l>=q[3];if(!r){S.silueta(c,520,1360,1,'escorpio',{l,tinta:'#05020A'});T('?',520,985,300,{color:'#FFE14D',p:1+.08*Math.sin(l*9)});T('¿EL QUE',540,215,150,{p:pop(l,0,.8)});T('NUNCA VUELVE?',540,415,210,{color:'#FFE14D',p:pop(l,.35)})}
   else{S.signo(c,s?400:500,1360,1*lerp(.8,1,sp(l,q[1])),'escorpio',{l,cara:s?'dormido':l>=q[2]?'frio':'picaro',brazos:l>=q[2]?['cruzado','cruzado']:['cintura','abajo'],mira:s?0:.6});
    T('ESCORPIO',540,290,250,{color:'#E58BFF',p:pop(l,q[1])});if(l>=q[2])tag('CONTACTO BLOQUEADO',540,500,96,'#FF3B57','#fff',{p:pop(l,q[2]),a:-.04});
    if(s){const p=pop(l,q[3]);c.save();c.translate(800,790);c.scale(p,p);c.fillStyle='#fff';for(const [x,y,R] of [[0,0,150],[-120,30,95],[120,30,105],[-50,-70,100],[70,-70,95],[0,70,110]]){c.beginPath();c.arc(x,y,R,0,7);c.fill()}for(const [x,y,R] of [[-150,190,28],[-196,246,17]]){c.beginPath();c.arc(x,y,R,0,7);c.fill()}S.cabeza(c,0,0,112,'cancer',{l,cara:'triste',borde:S.TINTA});c.strokeStyle='#FF3B57';c.lineWidth=30;const u=ez(l,q[3]+.35,.3);c.beginPath();c.arc(0,0,128,-.8,-.8+u*6.3);c.stroke();if(u>=1){c.beginPath();c.moveTo(-90,-90);c.lineTo(90,90);c.stroke()}c.restore()}}}},
 {entra:'circulo',colorEntra:'#2B0F55',efectos:q=>[[q[0],'pop',.5],[q[2],'chime',.5]],
  dibujo(l,q){B.cielo(['#5B22A0','#D9478F','#FFB067']);S.rueda(c,540,1070,600,l*.25,{a:.22,color:'#ffffff',simbolo:'#5B22A0'});S.lluvia(c,l,{n:12,a:.5});
   [['leo',150,1290,'risa'],['virgo',930,1290,'picaro'],['escorpio',345,1325,'frio'],['piscis',735,1325,'enamorado'],['cancer',540,1345,'feliz']].forEach(([k,x,y,f],i)=>S.signo(c,x,y,(i===4?.68:.56)*pop(l,.1+i*.09,.5),k,{l:l+i*.6,cara:f,salto:Math.max(0,Math.sin(l*5+i*1.3))*24,brazos:i===4?['arriba','arriba']:['abajo',i%2?'saludo':'abajo']}))}},
];
