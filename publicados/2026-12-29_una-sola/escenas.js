// «Una sola y me voy a dormir» · el amigo manco. Los tiempos salen de q (inicio de cada subtítulo).
import * as B from '/lienzo/base.js'; import * as A from '/lienzo/arte.js'; import * as S from '/lienzo/signos.js';
const {c,W,H,T,tag,ez,sp,pop,lerp,clamp,Easing}=B, K=S.TINTA, {rr}=A;
export const musica='cyber_grid'; export const acento='#7CFF6B';
const en=(x,y,s,a,f)=>{if(s<=.01)return;c.save();c.translate(x,y);c.rotate(a||0);c.scale(s,s);f();c.restore()};
const fig=(d,f,g=10)=>{const p=new Path2D(d);if(f){c.fillStyle=f;c.fill(p)}if(g){c.strokeStyle=K;c.lineWidth=g;c.lineJoin=c.lineCap='round';c.stroke(p)}};
const piso=(y,k,k2)=>{c.fillStyle=k;c.fillRect(0,y,W,H-y);c.fillStyle=k2;c.fillRect(0,y,W,16)};
const mudo=f=>B.sinControl(f);
// el personaje jugando: joystick en las manos que se sacude
const juega=(x,y,s,k,o={})=>{const l=o.l||0;S.signo(c,x,y,s,k,{...o,brazos:['pecho','pecho']});S.joystick(c,x+Math.sin(l*21)*4,y-150*s+Math.sin(l*17)*5,s*.92,{a:Math.sin(l*8)*.1,color:o.mando||'#F4F1FF'})};
const silla=(x,y,s,k)=>en(x,y,s,0,()=>{rr(c,-190,-470,380,440,80,k,K,11);rr(c,-120,-430,240,330,50,A.mix(k,'#ffffff',.18));rr(c,-236,-190,70,150,30,A.mix(k,'#000000',.25),K,10);rr(c,166,-190,70,150,30,A.mix(k,'#000000',.25),K,10)});
const puerta=(x,y)=>{rr(c,x-190,y-760,380,770,10,'#5B3A2A',K,12);const g=c.createLinearGradient(0,y-740,0,y);g.addColorStop(0,'#FFB45C');g.addColorStop(1,'#FFE2A0');c.fillStyle=g;c.fillRect(x-160,y-730,320,736);B.sinControl(()=>{c.save();c.beginPath();c.rect(x-160,y-730,320,736);c.clip();c.fillStyle='#FF7A4A';c.beginPath();c.arc(x+60,y-330,90,0,7);c.fill();c.fillStyle='#6A3B6E';for(let i=0;i<5;i++)c.fillRect(x-160+i*66,y-200-(i*77%130),58,400);c.restore()})};
const celu=(x,y,s,a,l,dentro)=>en(x,y,s,a,()=>{rr(c,-176,-330,360,680,56,'rgba(10,5,20,.4)');rr(c,-180,-340,360,680,56,'#15101F',K,12);c.save();c.beginPath();c.roundRect(-158,-318,316,636,38);c.clip();dentro();c.restore();rr(c,-46,-306,92,22,11,'#15101F')});
const cuarto=(a,b)=>{B.cielo(a);c.save();c.globalAlpha=.5;for(let i=0;i<2;i++){const x=i?870:210;B.brillo(x,420,420,b,.7)}c.restore()};
const ventana=(x,y,u)=>{ // u 0 atardecer .. 1 madrugada
 rr(c,x-160,y-180,320,360,18,'#F4E6D4',K,11);c.save();c.beginPath();c.rect(x-136,y-156,272,312);c.clip();c.fillStyle=A.mix('#FF9A5A','#0C1440',clamp(u*2.2));c.fillRect(x-136,y-156,272,312);c.fillStyle='#FFD257';c.beginPath();c.arc(x-30,y+20+u*620,58,0,7);c.fill();c.fillStyle='#F2F4FF';c.beginPath();c.arc(x+40,y+260-Math.min(1,u*1.3)*320,48,0,7);c.fill();c.fillStyle=A.mix('#FF9A5A','#0C1440',clamp(u*2.2));c.beginPath();c.arc(x+62,y+246-Math.min(1,u*1.3)*320,42,0,7);c.fill();c.restore();c.fillStyle='#F4E6D4';c.fillRect(x-7,y-156,14,312);c.fillRect(x-136,y-7,272,14)};
const reloj=(x,y,s,txt,k='#FF4058')=>en(x,y,s,0,()=>{rr(c,-330,-130,660,276,44,'rgba(10,5,20,.45)');rr(c,-330,-140,660,276,44,'#1A1424',K,12);rr(c,-296,-108,592,212,24,'#2B0D18');mudo(()=>T(txt,0,0,210,{color:k,stroke:null}))});
// pared de ladrillos del jueguito
const muro=(x,y,w,h)=>{rr(c,x,y,w,h,8,'#8B4A3A',K,11);c.strokeStyle='#5E2C25';c.lineWidth=7;for(let j=0;j*52<h;j++){const Y=y+j*52;c.beginPath();c.moveTo(x+6,Y);c.lineTo(x+w-6,Y);c.stroke();for(let i=0;i*100<w+60;i++){const X=x+i*100-(j%2?50:0);if(X>x+8&&X<x+w-8){c.beginPath();c.moveTo(X,Y);c.lineTo(X,Math.min(Y+52,y+h));c.stroke()}}}};
const wifi=l=>{for(let i=3;i>0;i--){const on=Math.floor(l*3)%4>=i;c.strokeStyle=K;c.lineWidth=46;c.lineCap='round';c.beginPath();c.arc(0,70,i*58,-Math.PI*.76,-Math.PI*.24);c.stroke();c.strokeStyle=on?'#fff':'#8A7FA8';c.lineWidth=26;c.stroke()}c.fillStyle='#fff';c.strokeStyle=K;c.lineWidth=10;c.beginPath();c.arc(0,70,24,0,7);c.fill();c.stroke();fig('M70 40 L130 100 M130 40 L70 100',null,36);c.strokeStyle='#FF3B57';c.lineWidth=20;c.stroke(new Path2D('M70 40 L130 100 M130 40 L70 100'))};
const sol=l=>{for(let i=0;i<12;i++){c.save();c.rotate(i*Math.PI/6+l*.5);fig('M-22 -118 L0 -182 L22 -118 Z','#FFB53D',9);c.restore()}c.fillStyle='#FFE05C';c.strokeStyle=K;c.lineWidth=11;c.beginPath();c.arc(0,0,104,0,7);c.fill();c.stroke();rr(c,-78,-34,70,46,14,K);rr(c,8,-34,70,46,14,K);c.fillRect(-20,-28,40,10);c.strokeStyle=K;c.lineWidth=10;c.beginPath();c.arc(0,22,40,.3,Math.PI-.3);c.stroke()};
export const escenas=[
 // 1 · gancho: el amigo en negro dentro del celular, y después a color
 {efectos:q=>[[.05,'radar_ping',.5],[q[1],'sub_drop',.5],[q[3]-.1,'radar_ping',.5],[q[4]-.08,'riser',.35],[q[4],'stamp',.8],[q[5],'pop',.7]],
  dibujo(l,q){if(l<q[4]){B.cielo(['#3B2A6B','#6C4AA8','#C98BC9']);puerta(230,1300);piso(1290,'#4A2F57','#5F3E70');
    S.signo(c,330,1385,.98,'vos',{l,cara:l<q[1]?'aburrido':l<q[2]?'llora':'nervioso',brazos:l<q[1]?['abajo','abajo']:l<q[2]?['abajo','cabeza']:['abajo','cara'],mira:l>=q[2]?1:0,giro:.05,bajaCara:l<q[1]?8:0});
    T('LLEGÁS DE',540,205,160,{});T('LABURAR',540,425,235,{color:'#FFE14D'});
    const v=Math.sin(l*46)*(Math.sin(l*5)>-.2?1:0);celu(800+v*7,960,.98,.06+v*.018,l,()=>{const g=c.createLinearGradient(0,-318,0,318);g.addColorStop(0,'#7CFF6B');g.addColorStop(1,'#0E8F6B');c.fillStyle=g;c.fillRect(-158,-318,316,636);
      S.silueta(c,0,235,.62,'manco',{l,brazos:['abajo','arriba'],tinta:'#0B0614'});mudo(()=>{T('?',0,-15,170*(1+.05*Math.sin(l*6)),{color:'#FFE14D'});T('LLAMANDO…',0,-232,50,{stroke:null,color:K})});
      for(const [x,k] of [[-76,'#FF3B57'],[76,'#22B573']]){c.fillStyle=k;c.strokeStyle='#fff';c.lineWidth=6;c.beginPath();c.arc(x,252,38+(k==='#22B573'?Math.abs(Math.sin(l*6))*7:0),0,7);c.fill();c.stroke()}});
    if(l>=q[1]&&l<q[3])for(let i=0;i<3;i++)S.gotita(c,190+i*140,820+((l*160+i*70)%170),15)}
   else{const m=l-q[4];B.cielo(['#0B5C46','#22B573','#C8FF7A']);B.rayos(540,1000,1600,20,'rgba(255,255,255,.22)',l*.5);piso(1330,'#083D31','#0E5B47');
    const z=1.52+.1*sp(m,0);S.signo(c,540,1395+Math.sin(l*30)*3,z*.86,'manco',{l,cara:l<q[5]?'sorpresa':'risa',brazos:['arriba','arriba'],giro:Math.sin(l*12)*.05,sinSombra:true});
    if(l<q[5]-.0)T('¡EEEEEE!',540,300,330,{color:'#FFE14D',p:pop(l,q[4],.3),a:Math.sin(l*34)*.02});else T('¿JUGÁS?',540,300,340,{color:'#fff',p:pop(l,q[5],.3),a:-.03})}}},
 // 2 · pantalla partida: no / dale, una sola
 {entra:'barrido',colorEntra:'#141033',efectos:q=>[[q[0]+.1,'glitch',.4],[q[1],'sub_drop',.5],[q[2],'pop',.7],[q[3],'chime',.5]],
  dibujo(l,q){const f=l>=q[2],x=lerp(690,360,ez(l,q[2]-.12,.35,Easing.easeInOutCubic));B.mitades(['#141B4A','#2F3F94','#5F74D6'],['#0B5C46','#22B573','#A8F07A'],x);
   c.fillStyle='rgba(10,5,30,.35)';c.fillRect(0,1310,W,H);
   S.signo(c,x/2,1375,f?.58:.98,'vos',{l,cara:f?'nervioso':l>=q[1]?'dormido':'aburrido',brazos:f?['abajo','cara']:l>=q[1]?['cara','abajo']:['cintura','senalar'],mira:f?1:0,giro:!f&&l<q[1]?Math.sin(l*15)*.07:0});
   S.signo(c,(x+W)/2,1375,f?1.02:.55,'manco',{l,cara:f?(l>=q[3]?'orgullo':'picaro'):'triste',brazos:f?(l>=q[3]?['pecho','pecho']:['cintura','arriba']):['pecho','pecho'],mira:f&&l<q[3]?-.8:-.6,giro:f?Math.sin(l*5)*.04:0});
   if(!f){T('NO.',x/2,300,330,{p:pop(l,q[0]+.1),max:600,color:'#FF5C7A'});if(l>=q[1])tag('ESTOY MUERTO',x/2,560,88,'#fff',K,{p:pop(l,q[1]),a:-.03,max:620})}
   else{T('DALE,',540,220,180,{p:pop(l,q[2])});T('UNA SOLA',540,455,250,{color:'#FFE14D',p:pop(l,q[2]+.2)});if(l>=q[3])mudo(()=>{for(let i=0;i<3;i++)T('Z',830+i*62,800-i*62,70+i*26,{p:pop(l,q[3]+i*.14),a:.15,color:'#fff'})})}}},
 // 3 · el tiempo pasa volando
 {entra:'circulo',colorEntra:'#0C1440',efectos:q=>[[.1,'riser',.5],[.35,'click',.4],[.6,'click',.4],[.85,'click',.4],[q[2],'stamp',.8]],
  dibujo(l,q){const u=ez(l,.12,Math.max(.8,q[2]-.25),Easing.easeInOutCubic),fin=l>=q[2],min=Math.round(lerp(20*60+15,27*60+7,u)),n=fin?14:Math.max(1,Math.round(lerp(1,13,u)));
   cuarto([A.mix('#8A4FA0','#0B0B2E',u),A.mix('#E07A8A','#241A5E',u),A.mix('#FFC08A','#4A2F8F',u)],'#B14DFF');ventana(540,830,u);piso(1290,'#1D1440','#33246B');
   for(const [x,k,ks] of [[265,'vos','#4668C9'],[815,'manco','#D6337A']]){silla(x,1390,.86,ks);juega(x,1375,.86,k,{l:l+(k==='vos'?.4:0),auris:k==='vos'?'#36C5EA':undefined,cara:k==='vos'?(u<.35?'feliz':u<.8?'aburrido':'dormido'):(fin?'risa':'picaro'),giro:k==='vos'&&u>.8?.12:0,sinSombra:true})}
   reloj(540,300,1.12+(l<q[2]?.02*Math.sin(l*50):0),String(Math.floor(min/60)%24).padStart(2,'0')+':'+String(min%60).padStart(2,'0'));
   tag('PARTIDA '+n,540,570,fin?140:104,fin?'#FFE14D':'#fff',K,{p:fin?pop(l,q[2],.7):1,a:-.03})}},
 // 4 · el que da las órdenes, contra la pared
 {entra:'telon',colorEntra:'#40101E',efectos:q=>[[q[0],'glitch',.5],[q[1],'stamp',.6],[q[3],'chime',.4],[q[4],'pop',.7],[q[4]+.5,'sub_drop',.5],[q[5]+.2,'sub_drop',.5]],
  dibujo(l,q){if(l<q[4]){const j=l>=q[2];B.cielo(['#40101E','#A81E3C','#FF7A4A']);piso(1290,'#2A0A14','#5A1626');
    const n=Math.min(14,Math.floor(l/.09)+1);mudo(()=>{for(let i=0;i<n;i++){const x=130+(i%7)*137,y=560+Math.floor(i/7)*130;en(x,y,pop(l,i*.09,.4),(i%3-1)*.06,()=>{rr(c,-58,-54,116,108,20,'#1A0E1E','#fff',6);T('X',0,2,92,{color:'#FF3B57',stroke:null})})}});
    T(j?'¿Y QUIÉN MANDA?':'PERDIERON 14',540,280,j?170:195,{color:j?'#FFE14D':'#fff',p:j?pop(l,q[2]):pop(l,0,.85)});
    S.signo(c,j?215:300,1375,j?.62:.8,'vos',{l,auris:'#36C5EA',cara:'aburrido',brazos:['cruzado','cruzado'],mira:1});
    S.signo(c,j?660:765,1375,j?.96:.8,'manco',{l,cara:j?'orgullo':l>=q[1]?'nervioso':'feliz',brazos:j?['cintura','senalar']:['abajo',l>=q[1]?'cabeza':'saludo'],mira:0});
    if(j)en(660,905,pop(l,q[3]),Math.sin(l*4)*.04,()=>{fig('M-120 40 L-140 -70 L-66 -14 L0 -100 L66 -14 L140 -70 L120 40 Z','#FFD23F');for(const x of [-140,0,140]){c.fillStyle='#FF3B57';c.strokeStyle=K;c.lineWidth=8;c.beginPath();c.arc(x,x?-78:-108,17,0,7);c.fill();c.stroke()}});
   }else{const m=l-q[4],paso=(m*1.9)%1,golpe=paso>.62?1-(paso-.62)/.38:0,x=lerp(500,640,Math.min(1,paso/.62));
    B.cielo(['#4FC3F7','#A6E8FF','#E9FBFF']);A.nube(c,250+l*20,600,1);A.nube(c,820-l*14,480,.8);A.hills(c,1130,170,230,l*20,'#7BD389');A.hills(c,1230,120,170,200,'#4DB36A');piso(1290,'#2F8F4E','#3FA860');
    muro(800,760,300,560);S.signo(c,x,1375-(paso<.62?Math.abs(Math.sin(paso*15))*16:0),.98,'manco',{l,cara:golpe>.3?'sorpresa':'furioso',brazos:['abajo','senalar'],mira:1,giro:golpe*-.16});
    if(golpe>0)mudo(()=>T('¡PUM!',800,700,150*(.7+.3*golpe),{color:'#FF3B57',a:.1,stroke:'#fff'}));
    en(165,1290,1,0,()=>{});S.signo(c,165,1345,.42,'vos',{l,auris:'#36C5EA',cara:'aburrido',brazos:['cara','abajo'],mira:.9});
    T('¡YO LOS',540,222,150,{p:pop(l,q[4])});T('CUBRO!',540,425,235,{color:'#FFE14D',p:pop(l,q[4]+.2)});
    mudo(()=>{rr(c,60,590,330,64,18,'rgba(15,6,20,.7)');c.fillStyle='#FF3B57';rr(c,72,602,Math.max(16,306*(1-m/2.6)),40,12,'#FF3B57');T('VIDA',225,622,38,{stroke:null})})}}},
 // 5 · las excusas
 {entra:'circulo',colorEntra:'#2A1B5E',efectos:q=>[[q[0],'pop',.4],[q[2],'glitch',.6],[q[3],'stamp',.6],[q[4],'chime',.7]],
  dibujo(l,q){const i=l>=q[4]?2:l>=q[3]?1:l>=q[2]?0:-1,P=[['#2A1B5E','#5B3FC4','#A58BFF'],['#0F3A5F','#1F7BC0','#7AD8FF'],['#7A2E08','#D9601A','#FFC24A'],['#9C5A00','#FFB020','#FFF0A0']][i+1];
   B.cielo(P);if(i>=0)B.rayos(540,700,1500,16,'rgba(255,255,255,.14)',l*.4);piso(1290,A.mix(P[0],'#000000',.35),P[0]);
   S.signo(c,i<0?540:360,1375,.98,'manco',{l,cara:i<0?(l>=q[1]?'enojado':'orgullo'):['furioso','enojado','duda'][i],brazos:i<0?(l>=q[1]?['cruzado','cruzado']:['cintura','arriba']):i===2?['cintura','cabeza']:['cintura','senalar'],mira:i<0?0:1,giro:i>=0?Math.sin(l*18)*.02:0});
   if(i<0){T('NUNCA ES',540,260,210);T('CULPA SUYA',540,480,230,{color:'#FFE14D',p:pop(l,q[1])})}
   else{T(['EL LAG','EL JOYSTICK','EL SOL'][i],540,310,270,{color:'#FFE14D',p:pop(l,q[2+i])});
    en(820,i===2?790:900,1.12*pop(l,q[2+i]),0,()=>i===0?wifi(l):i===1?S.joystick(c,0,0,1.05,{a:Math.sin(l*20)*.12}):sol(l));
    if(i===2&&l>=q[5]){tag('LE DA EN LA PANTALLA',540,520,90,'#fff',K,{p:pop(l,q[5]),a:-.02})}
    mudo(()=>{for(let j=0;j<3;j++){const on=j<=i;c.fillStyle=on?'#7CFF6B':'rgba(15,6,20,.55)';c.strokeStyle='#fff';c.lineWidth=5;c.beginPath();c.arc(W-232+j*84,76,33,0,7);c.fill();c.stroke();T(j+1,W-232+j*84,76,42,{stroke:null,color:on?K:'#fff'})}})}}},
 // 6 · corte seco: son las tres de la mañana
 {entra:'corte',quieta:true,efectos:q=>[[0,'sub_drop',.8],[q[1],'radar_ping',.3]],
  dibujo(l,q){B.cielo(['#050719','#0E1644','#25307A']);B.estrellas(l,150,9);B.brillo(790,480,330,'#DDE6FF',.55);c.fillStyle='#F4F6FF';c.beginPath();c.arc(790,480,150,0,7);c.fill();c.fillStyle='#D3DBF5';for(const [x,y,r] of [[740,440,28],[835,520,36],[800,410,16]]){c.beginPath();c.arc(x,y,r,0,7);c.fill()}
   B.ciudad(1310,'#0A0E2C','rgba(255,226,140,.28)',5);piso(1300,'#070A22','#141B4A');
   S.signo(c,540,1400,1.08+l*.03,'vos',{l:2.6,auris:'#36C5EA',cara:'aburrido',brazos:['abajo','abajo'],mira:0});
   T('3:07 AM',330,330,210,{color:'#FF5C7A',max:560});mudo(()=>{if(l>.45)for(const [x,y,d] of [[170,850,.45],[905,900,.85]])T('cri cri',x,y,74,{p:pop(l,d),color:'#9FB0FF',a:Math.sin(l*7+x)*.08})})}},
 // 7 · la tabla final
 {entra:'barrido',colorEntra:'#0B0614',efectos:q=>[[.05,'whoosh',.4],[q[1],'riser',.4],[q[2],'stamp',.6],[q[3],'stamp',.9],[q[4],'pop',.6]],
  dibujo(l,q){if(l<q[4]){B.cielo(['#120B2E','#2C1B66','#5B2FA8']);B.rayos(540,760,1500,16,'rgba(255,255,255,.05)',l*.2);piso(1290,'#0D0722','#22134F');T('RESULTADO',540,225,170);
    rr(c,70,350,940,500,36,'rgba(8,4,20,.75)','#7C5CFF',7);const col=[610,850];mudo(()=>{T('BAJAS',col[0],412,58,{stroke:null,color:'#B9A8FF'});T('MUERTES',col[1],412,58,{stroke:null,color:'#B9A8FF'})});
    [['vos','VOS',18,6],['llego','LA COLO',15,7],['manco','TU AMIGO',0,22]].forEach(([k,n,a,b],i)=>{const y=510+i*122,yo=i===2;if(yo)rr(c,90,y-56,900,112,22,l>=q[1]?'#FF3B57':'rgba(255,59,87,.35)');S.cabeza(c,160,y,46,k,{l,cara:yo?(l>=q[3]?'nervioso':'orgullo'):'feliz',g:5,auris:yo?undefined:'#36C5EA'});T(n,230,y,60,{align:'left',stroke:null,max:270});
     if(!yo){T(a,col[0],y,76,{stroke:null});T(b,col[1],y,76,{stroke:null})}else{T(l>=q[2]?a:'?',col[0],y,96,{stroke:null,color:'#FFE14D',p:l>=q[2]?pop(l,q[2],.3):1});T(l>=q[3]?b:'?',col[1],y,96,{stroke:null,color:'#FFE14D',p:l>=q[3]?pop(l,q[3],.3):1})}});
    S.signo(c,540,1385,.76,'manco',{l,cara:l>=q[3]?'nervioso':l>=q[2]?'duda':'orgullo',brazos:l>=q[3]?['cabeza','cabeza']:l>=q[2]?['cara','abajo']:['cintura','saludo'],mira:0});
   }else{B.cielo(['#0B5C46','#22B573','#C8FF7A']);B.rayos(540,1000,1600,18,'rgba(255,255,255,.18)',l*.3);piso(1290,'#083D31','#0E5B47');S.signo(c,540,1385,1.12,'manco',{l,cara:l>=q[5]?'risa':'feliz',brazos:['cintura','saludo'],salto:Math.abs(Math.sin(l*7))*18});
    T('MAÑANA A LA',540,240,160,{p:pop(l,q[4])});T('MISMA HORA, ¿NO?',540,430,190,{color:'#FFE14D',p:pop(l,q[5]-.15)})}}},
 // 8 · y vos vas a estar
 {entra:'destello',efectos:q=>[[q[1],'chime',.7]],
  dibujo(l,q){const s=l>=q[1];cuarto(s?['#5B2FA8','#D9478F','#FFC46B']:['#1B2A66','#3E56B8','#8FA6FF'],s?'#FFE14D':'#5F74D6');if(s)B.rayos(540,980,1500,18,'rgba(255,255,255,.13)',l*.3);piso(1290,s?'#4A1D5E':'#141F4F',s?'#6B2C82':'#22307A');
   if(!s){S.signo(c,540,1385,1.05,'vos',{l,cara:'aburrido',brazos:['cintura','cara'],mira:0});T('¿Y VOS?',540,320,290,{p:pop(l,0,.85)})}
   else{silla(275,1390,.92,'#4668C9');silla(805,1390,.92,'#D6337A');juega(275,1375,.92,'vos',{l,auris:'#36C5EA',cara:'risa',mira:.5,salto:Math.abs(Math.sin(l*9))*10,sinSombra:true});juega(805,1375,.92,'manco',{l:l+.5,cara:'risa',mira:-.5,salto:Math.abs(Math.sin(l*9+1))*10,sinSombra:true});T('OBVIO',540,215,180,{p:1});T('QUE SÍ',540,475,270,{color:'#FFE14D',p:pop(l,q[1])})}}},
 // 9 · cierre
 {entra:'circulo',colorEntra:'#0B5C46',efectos:q=>[[q[0],'pop',.5],[q[3],'chime',.6]],
  dibujo(l,q){B.cielo(['#1B1464','#6C3BD1','#FF6FA5']);B.rayos(540,1150,1500,20,'rgba(255,255,255,.08)',l*.15);
   [['rata',165,1330,'picaro',['abajo','abajo']],['llego',915,1330,'feliz',['abajo','saludo']],['vos',395,1350,'risa',['abajo','senalar']],['manco',690,1350,l>=q[3]?'nervioso':'orgullo',l>=q[3]?['abajo','cabeza']:['cintura','abajo']]].forEach(([k,x,y,f,b],i)=>S.signo(c,x,y,(i>1?.68:.56)*pop(l,.05+i*.09,.5),k,{l:l+i*.6,cara:f,brazos:b,mira:l>=q[3]?(x<690?.9:x>690?-.9:0):0,salto:k==='manco'&&l>=q[3]?0:Math.max(0,Math.sin(l*5+i*1.3))*18}))}},
];
