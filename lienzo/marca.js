// Foto de perfil (1600x1600, se ve en círculo) y banner de YouTube (2560x1440; en todos lados se ve el centro, 1546x423).
import * as S from './signos.js'; import {grad,F} from './arte.js';
const M=await fetch('/lienzo/marca.json').then(r=>r.json());
await document.fonts.load('400 40px Anton','ÚÉ¿');
const $=i=>document.getElementById(i).getContext('2d'),TAU=Math.PI*2;
const texto=(c,s,x,y,z,k,g=.15)=>{c.font=`400 ${z}px ${F}`;c.textAlign='center';c.lineJoin='round';c.strokeStyle=S.TINTA;c.lineWidth=z*g;if(g)c.strokeText(s,x,y);c.fillStyle=k;c.fillText(s,x,y)};
const rayos=(c,x,y,r,n,k)=>{c.save();c.translate(x,y);c.fillStyle=k;for(let i=0;i<n;i++){c.rotate(TAU/n);c.beginPath();c.moveTo(0,0);c.lineTo(r,-r*Math.PI/n*.5);c.lineTo(r,r*Math.PI/n*.5);c.fill()}c.restore()};
{const c=$('perfil');c.fillStyle=grad(c,0,0,0,1600,['#0B5C46','#22B573','#C8FF7A']);c.fillRect(0,0,1600,1600);rayos(c,800,860,1300,20,'rgba(255,255,255,.22)');
 S.signo(c,800,1770,2.3,'manco',{l:.6,cara:'risa',brazos:['abajo','abajo'],sinSombra:true})}
{const c=$('banner');c.fillStyle=grad(c,0,0,2560,1440,['#1B1464','#6C3BD1','#FF6FA5','#FFB067']);c.fillRect(0,0,2560,1440);rayos(c,1280,720,1800,28,'rgba(255,255,255,.08)');
 for(let i=0;i<20;i++)S.joystick(c,2560*((i*.6180339)%1),1440*((i*.7548777+.1)%1),.22+(i*7%5)*.03,{a:(i%5-2)*.3,color:'rgba(255,255,255,.35)'});
 c.fillStyle='rgba(20,10,60,.55)';c.beginPath();c.ellipse(1280,1330,1700,420,0,0,TAU);c.fill();
 [[655,'manco','risa',['arriba','abajo'],0,.6],[880,'vos','aburrido',['abajo','abajo'],-.7,.54],[1695,'rata','picaro',['cintura','abajo'],-.5,.54],[1910,'llego','feliz',['abajo','saludo'],-.5,.54]].forEach(([x,k,f,b,m,s])=>S.signo(c,x,925,s,k,{l:.8,cara:f,brazos:b,mira:m}));
 const n=M.nombre.toUpperCase();c.font=`400 200px ${F}`;const z=Math.min(200,200*560/c.measureText(n).width);texto(c,n,1290,745,z,'#FFE14D');texto(c,M.lema.toUpperCase().replace(/\.$/,''),1290,850,70,'#fff');}
{const c=$('control'),b=document.getElementById('banner'),p=document.getElementById('perfil');c.fillStyle='#fff';c.fillRect(0,0,1280,1000);c.drawImage(b,0,0,1280,720);c.strokeStyle='#0f0';c.lineWidth=4;c.strokeRect(253,254,773,212);c.strokeStyle='#ff0';c.strokeRect(2,254,1276,212);[[110,220],[330,98],[440,48]].forEach(([x,d])=>{c.save();c.beginPath();c.arc(x,860,d/2,0,TAU);c.clip();c.drawImage(p,x-d/2,860-d/2,d,d);c.restore()});c.drawImage(b,507,508,1546,423,520,760,740,202)}
document.title='ok';
