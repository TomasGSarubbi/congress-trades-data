// Foto de perfil (1600x1600, se ve en círculo) y banner de YouTube (2560x1440; en todos lados se ve el centro, 1546x423).
import * as S from './signos.js'; import {grad,F} from './arte.js';
await document.fonts.load('400 40px Anton','ÚÉ¿');
const $=i=>document.getElementById(i).getContext('2d'),TAU=Math.PI*2;
const texto=(c,s,x,y,z,k,g=.15)=>{c.font=`400 ${z}px ${F}`;c.textAlign='center';c.lineJoin='round';c.strokeStyle=S.TINTA;c.lineWidth=z*g;if(g)c.strokeText(s,x,y);c.fillStyle=k;c.fillText(s,x,y)};
{const c=$('perfil');c.fillStyle=grad(c,0,0,0,1600,['#5B22A0','#D9478F','#FFA05C']);c.fillRect(0,0,1600,1600);S.rueda(c,800,800,770,-.26,{linea:'#fff'});c.fillStyle=grad(c,0,370,0,1230,['#3A1270','#7A2AA8']);c.beginPath();c.arc(800,800,425,0,TAU);c.fill();
 // corazón con cara: la mascota del canal
 S.corazon(c,800,810,455,'#FF2D6B',{g:5.5});c.lineCap='round';
 for(const z of [-1,1]){const x=800+z*150,y=770;c.fillStyle='#fff';c.strokeStyle=S.TINTA;c.lineWidth=20;c.beginPath();c.ellipse(x,y,84,98,0,0,TAU);c.fill();c.stroke();c.fillStyle=S.TINTA;c.beginPath();c.arc(x+26,y+12,50,0,TAU);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(x+44,y-10,18,0,TAU);c.fill();c.strokeStyle=S.TINTA;c.lineWidth=32;c.beginPath();const u=z>0?-46:0;c.moveTo(x-66,y-134+u+(z<0?0:22));c.quadraticCurveTo(x,y-160+u,x+66,y-134+u+(z<0?18:0));c.stroke()}
 c.lineWidth=28;c.beginPath();c.moveTo(712,945);c.quadraticCurveTo(820,1010,900,912);c.stroke()}
{const c=$('banner');c.fillStyle=grad(c,0,0,2560,1440,['#3A1270','#A02C8E','#FF6B6B','#FFB067']);c.fillRect(0,0,2560,1440);S.rueda(c,1280,720,1150,.1,{a:.13,color:'#ffffff',simbolo:'#3A1270'});
 for(let i=0;i<34;i++)S.corazon(c,2560*((i*.6180339)%1),1440*((i*.7548777+.1)%1),16+(i*7)%26,'#FFD0E0',{borde:false,a:(i%5-2)*.2});
 c.fillStyle='rgba(42,16,51,.55)';c.beginPath();c.ellipse(1280,1290,1700,420,0,0,TAU);c.fill();
 [['aries','picaro',['cintura','saludo']],['tauro','feliz',['abajo','ofrecer']],['geminis','risa',['abajo','abajo']],['libra','duda',['ofrecer','ofrecer']],['sagitario','feliz',['saludo','abajo']],['acuario','risa',['abajo','saludo']]].forEach(([k,f,b],i)=>S.signo(c,215+i*425,1405,.6,k,{l:.6+i,cara:f,brazos:b}));
 [[145,'virgo','celoso',['cruzado','cruzado'],1],[375,'piscis','enamorado',['pecho','pecho'],1],[672,'leo','orgullo',['cintura','cintura'],1],[1862,'escorpio','picaro',['abajo','celular'],-1],[2160,'cancer','llora',['pecho','abajo'],-1],[2408,'capricornio','aburrido',['celular','abajo'],-1]].forEach(([x,k,f,b,m])=>S.signo(c,x,922,.55,k,{l:.8,cara:f,brazos:b,mira:m*.6}));
 texto(c,'ES TU SIGNO',1275,745,190,'#FFE14D');texto(c,'NO ERES TÚ, ES TU SIGNO',1275,850,70,'#fff');}
{const c=$('control'),b=document.getElementById('banner'),p=document.getElementById('perfil');c.fillStyle='#fff';c.fillRect(0,0,1280,1000);c.drawImage(b,0,0,1280,720);c.strokeStyle='#0f0';c.lineWidth=4;c.strokeRect(253,254,773,212);c.strokeStyle='#ff0';c.strokeRect(2,254,1276,212);[[110,220],[330,98],[440,48]].forEach(([x,d])=>{c.save();c.beginPath();c.arc(x,860,d/2,0,TAU);c.clip();c.drawImage(p,x-d/2,860-d/2,d,d);c.restore()});c.drawImage(b,507,508,1546,423,520,760,740,202)}
document.title='ok';
