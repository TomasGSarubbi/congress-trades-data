// Foto de perfil (1600x1600, se ve en círculo) y banner de YouTube (2560x1440; en todos lados se ve el centro, 1546x423).
// Las dos van con la idea del dueño del 30/12/2026: antes y después, un lado una joya y el otro un desastre.
import * as S from './signos.js'; import * as D from './antes.js'; import {F} from './arte.js';
const M=await fetch('/lienzo/marca.json').then(r=>r.json());
await document.fonts.load('400 40px Anton','ÚÉ¿');
const $=i=>document.getElementById(i).getContext('2d'),TAU=Math.PI*2,Q=new URLSearchParams(location.search).get('quien')||'el';
const texto=(c,s,x,y,z,k,g=.15)=>{c.font=`400 ${z}px ${F}`;c.textAlign='center';c.lineJoin='round';c.strokeStyle=S.TINTA;c.lineWidth=z*g;if(g)c.strokeText(s,x,y);c.fillStyle=k;c.fillText(s,x,y)};
const cartel=(c,s,x,y,z,bg,a)=>{c.save();c.translate(x,y);c.rotate(a);c.font=`400 ${z}px ${F}`;const w=c.measureText(s).width+z*.8;c.fillStyle='rgba(15,6,20,.45)';c.beginPath();c.roundRect(-w/2+5,-z*.72+7,w,z*1.44,z*.2);c.fill();c.fillStyle=bg;c.beginPath();c.roundRect(-w/2,-z*.72,w,z*1.44,z*.2);c.fill();c.textAlign='center';c.fillStyle=S.TINTA;c.fillText(s,0,z*.37);c.restore()};
const mitad=(c,x,w,h,f)=>{c.save();c.beginPath();c.rect(x,0,w,h);c.clip();f();c.restore()};
{const c=$('perfil');[['joya','enamorado',0],['desastre','llora',800]].forEach(([t,cara,x])=>mitad(c,x,800,1600,()=>{D.fondo(c,t,x,0,800,1600,1.5,{color:'rosa',cx:800,cy:800,n:9,gotas:30});
  S.signo(c,800,1910,2.45,Q,{l:.6,cara,brazos:['abajo','abajo'],facha:t,sinSombra:true})}));D.corte(c,800,-20,1640,1.3)}
{const c=$('banner'),w=1280,suelo=(x,k)=>{c.fillStyle=k;c.beginPath();c.moveTo(x,960);c.quadraticCurveTo(x+w/2,890,x+w,960);c.lineTo(x+w,1440);c.lineTo(x,1440);c.fill()};
 mitad(c,0,w,1440,()=>{D.fondo(c,'joya',0,0,w,1440,1.3,{color:'rosa',cx:1280,cy:720,n:22});suelo(0,'rgba(255,255,255,.35)');
  [['leo','orgullo',['cintura','cintura'],140,900,.55],['ella','enamorado',['pecho','abajo'],660,925,.6],['el','enamorado',['abajo','ofrecer'],880,925,.6],['cancer','risa',['arriba','arriba'],230,1390,.68],['piscis','enamorado',['pecho','pecho'],620,1390,.68],['virgo','feliz',['cintura','saludo'],1010,1390,.68]].forEach(([k,cara,brazos,x,y,s],i)=>S.signo(c,x,y,s,k,{l:.6+i*.3,cara,brazos,facha:'joya'}));D.flores(c,400,930,1.1)});
 mitad(c,w,w,1440,()=>{D.fondo(c,'desastre',w,0,w,1440,1.3,{gotas:90});suelo(w,'rgba(10,8,22,.5)');D.tormenta(c,2170,440,1.25);
  [['ella','furioso',['cintura','senalar'],1680,925,.6],['el','nervioso',['cabeza','cabeza'],1905,925,.6],['leo','llora',['cabeza','cabeza'],2420,900,.55],['cancer','llora',['cara','celular'],1550,1390,.68],['piscis','enojado',['cruzado','cruzado'],1940,1390,.68],['virgo','aburrido',['abajo','abajo'],2330,1390,.68]].forEach(([k,cara,brazos,x,y,s],i)=>S.signo(c,x,y,s,k,{l:.6+i*.3,cara,brazos,facha:'desastre'}));D.pizza(c,2165,930,1);D.media(c,1745,1400,.9)});
 D.corte(c,1280,-20,1460,1.3);
 cartel(c,'PRIMERA CITA',770,884,54,'#fff',-.03);cartel(c,'3 AÑOS DESPUÉS',1790,884,54,'#FFD23F',.03);
 const R=M.lineas;[[R[0],650],[R[1],815]].forEach(([s,y])=>{c.font=`400 170px ${F}`;texto(c,s,1280,y,Math.min(170,170*560/c.measureText(s).width),'#FFE14D')});texto(c,M.lema.toUpperCase().replace(/\.$/,''),1280,900,50,'#fff',.2)}
{const c=$('control'),b=document.getElementById('banner'),p=document.getElementById('perfil');c.fillStyle='#fff';c.fillRect(0,0,1280,1000);c.drawImage(b,0,0,1280,720);c.strokeStyle='#0f0';c.lineWidth=4;c.strokeRect(253,254,773,212);c.strokeStyle='#ff0';c.strokeRect(2,254,1276,212);[[110,220],[330,98],[440,48]].forEach(([x,d])=>{c.save();c.beginPath();c.arc(x,860,d/2,0,TAU);c.clip();c.drawImage(p,x-d/2,860-d/2,d,d);c.restore()});c.drawImage(b,507,508,1546,423,520,760,740,202)}
document.title='ok';
