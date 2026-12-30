// Foto de perfil y banner de Pregunta Clave: antes (un desastre) y después (una joya).  python3 kit/lienzo/marca.py <carpeta>
import {c,T,W,H} from '/lienzo/base.js'; import * as M from '/lienzo/mundo.js'; const {X,pon}=M;
export const escenas=[];
const ROTO=['#3B3340','#8A5A4A'],ORO=['#5B2BE0','#FF4FA0'];
const antes=(pose,cam,o={})=>M.mundo({fondo:ROTO,piso:o.piso===undefined?null:o.piso,vineta:0,centro:960,fuerza:1.5,contra:'#FF8A5A',...o},e=>{const k=M.quiqueDesastre();pon(e,k.g,0,0,0);if(o.extra)o.extra(e);return (l,q,d,ca)=>{k.pose({l:.6,...pose});M.camara(ca,...cam)}});
const despues=(pose,cam,o={})=>M.mundo({fondo:ORO,piso:o.piso===undefined?null:o.piso,vineta:0,centro:960,fuerza:2.2,contra:'#FFE28A',contraluz:2.4,...o},e=>{const k=M.quiqueJoya();pon(e,k.g,0,0,0);pon(e,M.rayos3('#FF5CB8',.55),0,o.ry||2.3,-3);if(o.extra)o.extra(e);return (l,q,d,ca)=>{k.pose({l:.6,...pose});M.camara(ca,...cam)}});
// ---- foto: la misma cara partida al medio ----
const CF=[[0,2.75,7.6],[0,2.88,0]];
const fa=antes({cara:'susto',izq:'abajo',der:'abajo',mira:[.2,.1]},CF),fd=despues({cara:'genio',izq:'cadera',der:'cadera'},CF,{extra:e=>{[[1.05,3.95,.34],[1.5,3.3,.2]].forEach(([x,y,r])=>pon(e,M.brillo3(r),x,y,.8))}});
export function perfil(cx,w,h){const s=w/1080;[[fa,0],[fd,1]].forEach(([m,z])=>{c.save();c.beginPath();c.rect(z*w/2,0,w/2,h);c.clip();c.scale(s,s);c.translate(0,h/s/2-960);m.pinta(0,[],1);c.restore()});c.fillStyle='#fff';c.fillRect(w/2-w*.008,0,w*.016,h)}
// ---- banner 2560x1440: todo lo importante entra en los 1546x423 del centro (lo único que se ve en el celular) ----
const CB=[[0,2.3,24],[0,2.72,0]],cosas=(L)=>e=>L(e);
const ba=antes({cara:'susto',izq:'cabeza',der:'cabeza',giro:.25,mira:[.6,0]},CB,{piso:'#5A3F3C',extra:e=>{const mt=M.mat('#2B2530',{b:.2});[[-3.1,1.5,-1,.5],[-4.9,2.6,-2,-.6],[-6.6,1.3,-1,1.9],[-3.0,3.9,-2,-1.1],[-6.9,3.9,-2,.4]].forEach(([x,y,z,a])=>pon(e,M.interrogacion(mt,1.1,.16),x,y,z,0,0,a))}});
const bd=despues({cara:'genio',izq:'cadera',der:'arriba',gestoDer:'senala',giro:-.2},CB,{piso:'#D93C95',extra:e=>{const mt=M.mat('#FFC400',{b:1,r:.2,luz:true,fuerza:.25});[[3.3,2.2,-1,-.2],[5.1,3.3,-2,.25],[6.7,1.8,-1,-.15]].forEach(([x,y,z,a])=>pon(e,M.interrogacion(mt,1.1,.16),x,y,z,0,0,a));[[2.0,3.6,.34],[-1.5,3.5,.26],[4.2,1.4,.3],[5.9,2.4,.24],[3.5,3.9,.24],[7.4,3.7,.36]].forEach(([x,y,r])=>pon(e,M.brillo3(r),x,y,.8))}});
export function banner(cx,w,h){const m=w/2,s=1.36;[[ba,0,m-545],[bd,1,m+530]].forEach(([mu,z,x])=>{c.save();c.beginPath();c.moveTo(z?w:0,0);c.lineTo(m+90,0);c.lineTo(m-90,h);c.lineTo(z?w:0,h);c.closePath();c.clip();
  const g=c.createLinearGradient(0,0,0,h);(z?ORO:ROTO).forEach((k,i)=>g.addColorStop(i,k));c.fillStyle=g;c.fillRect(0,0,w,h);c.translate(x,h/2);c.scale(s,s);c.translate(-540,-960);mu.pinta(0,[],1);c.restore()});
 c.strokeStyle='#fff';c.lineWidth=16;c.beginPath();c.moveTo(m+90,0);c.lineTo(m-90,h);c.stroke();
 T('PREGUNTA',m,h/2-84,170,{max:760});T('CLAVE',m,h/2+88,190,{color:'#FFD23F',max:760})}
