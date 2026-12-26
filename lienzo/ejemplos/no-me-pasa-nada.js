// «No me pasa nada» · parejas + signos. Los tiempos salen de q (inicio de cada subtítulo).
import * as B from '/lienzo/base.js'; import * as A from '/lienzo/arte.js'; import * as S from '/lienzo/signos.js';
const {c,W,H,T,tag,pie,ez,sp,pop,lerp,Easing}=B, K=S.TINTA;
export const musica='editorial_pulse'; export const acento='#FFE14D';
const linea=(d,g,k)=>{c.strokeStyle=k;c.lineWidth=g;c.lineCap=c.lineJoin='round';c.stroke(new Path2D(d))};
const fig=(d,f,g=10)=>{const p=new Path2D(d);c.fillStyle=f;c.fill(p);if(g){c.strokeStyle=K;c.lineWidth=g;c.lineJoin='round';c.stroke(p)}};
const en=(x,y,s,a,f)=>{if(s<=.01)return;c.save();c.translate(x,y);c.rotate(a||0);c.scale(s,s);f();c.restore()};
const piso=(y,k,k2)=>{c.fillStyle=k;c.fillRect(0,y,W,H-y);c.fillStyle=k2;c.fillRect(0,y,W,18)};
const nube=(x,y,s,col,f,pts)=>en(x,y,s,0,()=>{const L=[[0,0,190],[-170,30,120],[170,30,125],[-80,-100,125],[95,-105,125],[0,95,150]];for(const [w,k] of [[11,K],[0,col]]){for(const [a,b,r] of L){c.beginPath();c.arc(a,b,r+w,0,7);c.fillStyle=k;c.fill()}}for(const [a,b,r] of pts||[]){c.beginPath();c.arc(a,b,r,0,7);c.fillStyle=col;c.fill();c.strokeStyle=K;c.lineWidth=9;c.stroke()}f()});
const pinguino=(l,rod)=>{for(const z of [-1,1]){fig(`M${z*20} 104 h${z*62} q${z*10} 26 ${z*-10} 26 h${z*-52} Z`,'#FF9F1C',8);c.save();c.translate(z*82,0);c.rotate(z*(-.35-.15*Math.sin(l*6)));fig('M-6 -40 C34 -20 34 50 0 74 C-18 40 -18 -10 -6 -40 Z','#26324F',8);c.restore()}
 fig('M0 -150 C84 -150 98 -60 98 20 C98 90 60 116 0 116 C-60 116 -98 90 -98 20 C-98 -60 -84 -150 0 -150 Z','#26324F');fig('M0 -84 C20 -116 62 -104 60 -62 C58 -40 70 -10 70 26 C70 76 40 100 0 100 C-40 100 -70 76 -70 26 C-70 -10 -58 -40 -60 -62 C-62 -104 -20 -116 0 -84 Z','#fff',0);
 for(const z of [-1,1]){c.fillStyle=K;c.beginPath();c.arc(z*30,-66,10,0,7);c.fill()}fig('M-20 -46 H20 L0 -18 Z','#FF9F1C',7);
 if(rod>0){for(const z of [-1,1])en(z*42,66,rod,0,()=>{c.setLineDash([14,12]);c.strokeStyle='#FF2D55';c.lineWidth=9;c.beginPath();c.arc(0,0,30,0,7);c.stroke();c.setLineDash([])})}};
const sofa=(x,y)=>{A.rr(c,x-430,y-330,860,300,70,'#7A3FC4',K,11);A.rr(c,x-480,y-210,150,220,56,'#8F52DB',K,11);A.rr(c,x+330,y-210,150,220,56,'#8F52DB',K,11);A.rr(c,x-350,y-130,700,130,40,'#9C62E6',K,11)};
const almanaque=(x,y,p)=>en(x,y,p,.07,()=>{A.rr(c,-142,-142,300,310,26,'rgba(20,5,30,.35)');A.rr(c,-150,-150,300,310,26,'#fff',K,10);A.rr(c,-150,-150,300,92,26,'#FF3B57',K,10);for(const z of [-80,80])A.rr(c,z-10,-184,20,64,10,'#fff',K,8);B.sinControl(()=>{T('DESDE EL',0,-103,46,{stroke:null});T('MARTES',0,48,88,{stroke:null,color:K})})});
const hamburguesa=l=>{fig('M-150 -20 C-150 -130 150 -130 150 -20 Z','#F2A541');for(const [x,y] of [[-70,-62],[-16,-84],[44,-66],[92,-46]]){c.fillStyle='#FFF3D6';c.beginPath();c.ellipse(x,y,11,7,.4,0,7);c.fill()}fig('M-160 -20 Q-130 24 -100 -4 Q-70 26 -40 -4 Q-10 26 20 -4 Q50 26 80 -4 Q110 26 160 -20 Z','#5CC27A',8);A.rr(c,-150,6,300,46,20,'#7A3B1E',K,9);fig('M-150 8 H150 L96 44 L60 10 Z','#FFD23F',7);fig('M-150 52 H150 C150 104 120 110 90 110 H-90 C-120 110 -150 104 -150 52 Z','#F2A541')};
const toalla=(x,y,k)=>A.rr(c,x-120,y-52,240,52,22,k,K,9);
const mechon=(x,y,a,s=1)=>en(x,y,s,a,()=>fig('M-60 10 C-40 -50 40 -60 70 -14 C40 -20 20 0 24 22 C0 4 -30 4 -60 10 Z','#D9601A',9));
const tijera=(x,y,s,a,ab)=>en(x,y,s,a,()=>{for(const z of [-1,1]){c.save();c.rotate(z*ab);fig(`M${z*-10} 10 L${z*16} -150 L${z*-16} -20 Z`,'#DDE6F5',8);c.strokeStyle=K;c.lineWidth=34;c.beginPath();c.arc(z*-34,62,34,0,7);c.stroke();c.strokeStyle='#FF3B57';c.lineWidth=16;c.stroke();c.restore()}});
const cabecera=(l,q,k,col)=>T(S.SIGNOS[k].n,540,300,290,{color:col,p:pop(l,q)});
export const escenas=[
 {efectos:q=>[[.05,'pop',.5],[q[2],'pop',.6],[q[4],'stamp',.7]],
  dibujo(l,q){const no=l>=q[4];B.cielo(['#FF8A3D','#FFB84D','#FFE3A0']);B.rayos(540,980,1500,18,'rgba(255,255,255,.16)',l*.1);piso(1270,'#C2572B','#A8431D');
   sofa(540,1345);S.signo(c,770,1375,.86,'el',{l,cara:no?'feliz':'neutro',brazos:no?['abajo','saludo']:['abajo','abajo'],mira:no?0:l<q[2]?-.4:0,sinSombra:true});
   S.signo(c,275,1375,.86,'ella',{l:l+.8,cara:no?'sorpresa':'duda',brazos:no?['arriba','abajo']:['cara','abajo'],mira:.9,sinSombra:true});
   if(!no){T('¿QUÉ LE PASA',540,240,185,{});T('A ESTE HOMBRE?',540,440,165,{color:'#FFE14D'});S.globo(c,'¿Estás enojado?',90,620,{lado:-1,tam:54,p:l<q[2]?1:1});if(l>=q[2])S.globo(c,'No me pasa nada.',1010,745,{lado:1,tam:54,fondo:'#fff',p:pop(l,q[2])})}
   else{T('NO LE PASA',540,240,190,{p:pop(l,q[4])});T('NADA',540,490,300,{color:'#FFE14D',p:pop(l,q[4]+.3)})}}},
 {entra:'circulo',colorEntra:'#142B66',efectos:q=>[[q[1],'glitch',.4],[q[2],'whoosh',.5],[q[3],'pop',.6],[q[4],'chime',.5]],
  dibujo(l,q){const e=l>=q[2];B.cielo(e?['#0B2A6B','#1F7BE0','#9BE8FF']:['#4A0D3E','#B5124F','#FF7A5C']);if(e)B.estrellas(l,60,4);piso(1290,e?'#0D2350':'#3A0A2E',e?'#1B3F86':'#5A1446');
   if(!e){S.signo(c,540,1370,.95,'ella',{l,cara:'nervioso',brazos:['cabeza','abajo'],mira:.3});if(l>=q[0]+.15)nube(540,600,.86*pop(l,.15),'#fff',()=>{S.cabeza(c,0,-6,150,'el',{l,cara:l>=q[1]?'furioso':'celoso',borde:K,fondo:'#FFC2C2'});if(l>=q[1])for(const z of [-1,1])en(z*195,-60,1,z*.3,()=>linea('M0 -40 V26 M-34 -18 L34 6',16,'#FF2D55'))},[[230,190,26],[196,248,16]]);
    T('TÚ CREES…',540,235,170,{p:pop(l,0,.85)})}
   else{S.signo(c,290,1370,.9,'el',{l,cara:l>=q[4]?'duda':'neutro',brazos:['abajo','cara'],mira:.8});nube(690,800,1.06*pop(l,q[2]+.1),'#fff',()=>{if(l>=q[3])en(0,8,1.35*pop(l,q[3]),Math.sin(l*3)*.05,()=>pinguino(l,pop(l,q[4])));else S.escribiendo(c,-95,-46,l,{fondo:'#E9E3FF'})},[[-325,-15,28],[-376,28,17]]);
    T('ÉL PIENSA…',540,250,190,{color:'#FFE14D',p:pop(l,q[2])});if(l>=q[4])T('¿RODILLAS?',540,440,130,{p:pop(l,q[4])})}}},
 {entra:'telon',colorEntra:'#5A0714',efectos:q=>[[.05,'pop',.5],[q[2],'sub_drop',.7],[q[2]+.05,'radar_ping',.5],[q[4],'stamp',.7]],
  dibujo(l,q){const r=l>=q[2];B.cielo(r?['#5A0714','#D91F3A','#FF9A3C']:['#13A077','#5CD6A8','#D9FFE9']);if(r)B.rayos(540,900,1500,16,'rgba(255,225,77,.16)',l*.5);piso(1290,r?'#3A0510':'#0B6E54',r?'#7A0F22':'#0F8767');
   S.signo(c,200,1370,.68,'el',{l:l+.4,cara:r?'nervioso':'feliz',brazos:r?['cabeza','abajo']:['saludo','abajo'],mira:r?1:.3,salto:r?Math.abs(Math.sin(l*16))*10:0});
   S.signo(c,590,1370,1.02,'ella',{l,cara:r?'furioso':l>=q[1]?'celoso':'feliz',brazos:l>=q[1]?['cruzado','cruzado']:['cintura','saludo'],mira:r?-.6:0,giro:r?Math.sin(l*24)*.012:0});
   if(!r){T('PERO SI ELLA DICE',540,225,140,{p:pop(l,0,.85)});T('«NADA»…',540,430,230,{color:'#FFE14D',p:pop(l,q[1])})}else{T('SÍ LE PASA',540,310,240,{color:'#FFE14D',p:pop(l,q[2])});if(l>=q[4])almanaque(885,720,.98*pop(l,q[4]))}}},
 {entra:'circulo',colorEntra:'#2B0F55',efectos:q=>[[.05,'riser',.4],[q[2],'sub_drop',.6],[q[3],'pop',.5],[q[4],'chime',.6]],
  dibujo(l,q){const r=l>=q[2],h=l>=q[4];if(!r){B.cielo(['#2B0F55','#5B22A0','#B23BB8']);B.estrellas(l,110,5);S.rueda(c,540,940,430,l*.6,{a:.95});S.medalla(c,['tauro','virgo','leo'][Math.floor(l*5)%3],540,940,165*pop(l,.1));T('Y SEGÚN',540,215,150,{p:pop(l,0,.85)});T('SU SIGNO…',540,400,200,{color:'#FFE14D',p:pop(l,.3)})}
   else{B.cielo(['#1E6B3A','#4FB868','#D6F2A0']);B.focos(l,'rgba(255,255,220,.20)','#2F7D45');S.signo(c,h?380:540,1355,1,'tauro',{l,cara:h?'enamorado':l>=q[3]?'aburrido':'enojado',brazos:h?['pecho','ofrecer']:['pecho','pecho'],mira:h?1:0});
    cabecera(l,q[2],'tauro','#B8FFB0');if(!h&&l>=q[3])tag('NO ESTÁ ENOJADO',540,540,100,'#fff',K,{p:pop(l,q[3]),a:-.03});if(h){tag('TIENE HAMBRE',540,540,110,'#FF3B57','#fff',{p:pop(l,q[4]),a:-.03});en(830,960,1.05*pop(l,q[4]),Math.sin(l*4)*.08,()=>hamburguesa(l));}}}},
 {entra:'barrido',colorEntra:'#3B1E78',efectos:q=>[[q[0]+.05,'stamp',.6],[q[1],'paper_flip',.7],[q[2],'glitch',.4],[q[3],'chime',.4]],
  dibujo(l,q){const s=l>=q[3];B.cielo(['#7B4BC9','#B79BF0','#FFE6F4']);c.save();c.globalAlpha=.25;c.strokeStyle='#fff';c.lineWidth=6;for(let i=0;i<9;i++){c.beginPath();c.moveTo(i*135,0);c.lineTo(i*135,1290);c.moveTo(0,90+i*150);c.lineTo(W,90+i*150);c.stroke()}c.restore();piso(1290,'#5A3A9E','#46297F');
   S.signo(c,360,1365,.98,'virgo',{l,cara:s?'dormido':l>=q[1]?'nervioso':'neutro',brazos:s?['pecho','pecho']:l>=q[1]?['cabeza','abajo']:['cintura','abajo'],mira:l>=q[1]&&!s?1:0,giro:s?0:l>=q[1]?Math.sin(l*18)*.012:0});
   A.rr(c,690,1130,330,44,16,'#C98A4B',K,10);for(const x of [722,968])A.rr(c,x,1170,24,190,8,'#A86C33',K,9);['#7DF0DA','#FF9BD0','#FFE14D'].forEach((k,i)=>toalla(855,1126-i*54,k));
   if(l>=q[1]){const p=pop(l,q[1]);en(855,950,p,0,()=>fig('M-150 14 C-170 -40 -110 -30 -100 -66 C-70 -110 -30 -50 0 -84 C40 -124 60 -40 100 -60 C150 -60 130 -10 158 12 C120 40 90 8 60 30 C40 60 0 12 -40 34 C-80 50 -110 20 -150 14 Z','#FF7A5C'));en(855,950,p,0,()=>linea('M-90 -20 Q-50 -40 -30 -4 M30 -40 Q50 -10 90 -24',8,'rgba(42,16,51,.5)'));if(!s)en(855,800,p*(1+.08*Math.sin(l*10)),.05,()=>B.sinControl(()=>T('?!',0,0,170,{color:'#FF3B57'})))}
   cabecera(l,q[0]+.05,'virgo','#FFE14D');if(l>=q[1])tag(s?'LO ESTÁ SUPERANDO':'¿QUIÉN DOBLÓ ESTO?',540,540,96,s?'#2FCDB2':'#FF3B57','#fff',{p:pop(l,s?q[3]:q[1]),a:-.03})}},
 {entra:'telon',colorEntra:'#7A2E08',efectos:q=>[[q[0]+.05,'stamp',.6],[q[1],'shutter',.6],[q[1]+.35,'shutter',.5],[q[2],'radar_ping',.35]],
  dibujo(l,q){const n=l>=q[2];B.cielo(n?['#1B2A55','#4660A8','#A9B8E8']:['#B5390B','#FF8A2B','#FFE08A']);if(!n)B.rayos(540,1000,1500,18,'rgba(255,255,255,.15)',l*.15);else B.brillo(540,1050,520,'#ffffff',.25);piso(1290,n?'#141F42':'#8A2C08',n?'#223063':'#A83A0E');
   S.signo(c,540,1365,1,'leo',{l,cara:n?'llora':'orgullo',brazos:n?['abajo','cara']:l>=q[1]?['cabeza','cintura']:['cintura','saludo'],mira:0});
   if(l>=q[1]){[[130,1335,.2],[262,1350,-.5],[815,1350,.6],[945,1330,-.2]].forEach(([x,y,a],i)=>{const u=ez(l,q[1]+i*.12,.5,Easing.easeInCubic);mechon(x,lerp(760,y,u),a+(1-u)*3,.8)});if(!n)tijera(905,900,1.05*pop(l,q[1]),.35,.16+.16*Math.abs(Math.sin(l*9)))}
   cabecera(l,q[0]+.05,'leo','#FFE14D');if(n){tag('NADIE LE DIJO NADA',540,540,96,'#fff',K,{p:pop(l,q[2]),a:-.03});for(const [x,y,d] of [[185,800,.35],[895,880,.8]])en(x,y,pop(l,q[2]+d),Math.sin(l*8+x)*.08,()=>B.sinControl(()=>T('cri cri',0,0,84,{color:'#CFE0FF'})))}else if(l>=q[1])tag('¿NOTAS ALGO?',540,540,104,'#FF3B57','#fff',{p:pop(l,q[1]+.4),a:-.03})}},
 {entra:'circulo',colorEntra:'#2B0F55',efectos:q=>[[q[0],'pop',.5],[q[3],'chime',.5]],
  dibujo(l,q){B.cielo(['#5B22A0','#D9478F','#FFB067']);S.rueda(c,540,1070,600,l*.25,{a:.22,color:'#ffffff',simbolo:'#5B22A0'});S.lluvia(c,l,{n:12,a:.5});
   [['tauro',140,1285,'feliz'],['virgo',945,1285,'picaro'],['leo',540,1255,'risa'],['el',345,1345,'feliz'],['ella',735,1345,'enamorado']].forEach(([k,x,y,f],i)=>S.signo(c,x,y,(i>2?.66:.54)*pop(l,.1+i*.09,.5),k,{l:l+i*.6,cara:f,salto:Math.max(0,Math.sin(l*5+i*1.3))*20,mira:i===3?.6:i===4?-.6:0,brazos:i===3?['saludo','abajo']:i===4?['abajo','saludo']:['abajo','abajo']}))}},
];
