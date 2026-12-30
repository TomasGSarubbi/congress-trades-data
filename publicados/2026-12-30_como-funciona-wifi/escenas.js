// ¿Cómo funciona el wifi? · escenas 3D con Quique. Los tiempos salen de q (inicio de cada subtítulo).
import * as B from '/lienzo/base.js'; import * as M from '/lienzo/mundo.js';
const {c,W,H,T,tag,pie,ez,sp,pop,lerp,clamp,Easing}=B,{X,pon,mat,bola,caja,cilindro,tubo,grupo,escala}=M;
const IO=Easing.easeInOutCubic,AM='#FFD23F';
export const musica='editorial_pulse';

// ---------- piezas propias ----------
// router: caja blanca con luces y dos antenas (sin marca)
const router=(col='#F4F6FF')=>{const g=new X.Group();pon(g,caja(1.4,.38,.9,mat(col,{b:.8}),.14),0,.19,0);pon(g,caja(1.15,.07,.03,mat('#2A2F55',{b:.9})),0,.2,.46);
 const leds=[0,1,2,3].map(i=>pon(g,bola(.045,mat('#39FF9C',{luz:true,fuerza:1.4})),-.39+i*.26,.2,.48));
 [-1,1].forEach(s=>{const a=pon(g,M.pastilla(.065,.85,mat('#2A2F55',{b:.6})),s*.52,.78,-.28);a.rotation.z=-s*.16});g.userData.leds=leds;g.userData.punta=[0,1.25,-.28];return g};
// microondas: cuerpo, puerta con vidrio, panel con botones y manija
const microondas=()=>{const g=new X.Group();pon(g,caja(2.0,1.15,1.2,mat('#F1F3F7',{b:.6}),.12),0,.575,0);
 const vid=pon(g,caja(1.2,.78,.05,mat('#1A2230',{b:1,r:.15}),.05),-.3,.6,.6);pon(g,caja(1.38,.94,.03,mat('#C9CED8',{b:.4}),.06),-.3,.6,.585);
 pon(g,caja(.07,.6,.08,mat('#9AA3B5',{b:.6}),.03),.42,.6,.63);pon(g,caja(.42,.92,.04,mat('#DADFE8',{b:.4}),.05),.72,.6,.6);
 pon(g,caja(.32,.14,.03,mat('#3DE0FF',{luz:true,fuerza:.9}),.03),.72,.9,.63);for(let i=0;i<6;i++)pon(g,bola(.05,mat(i==5?'#FF4D6D':'#8A93A6',{b:.6}),1,1,.5),.64+(i%2)*.16,.72-Math.floor(i/2)*.15,.63);
 const luz=pon(g,new X.Mesh(new X.PlaneGeometry(1.05,.62),mat('#FFB547',{luz:true,fuerza:1.2})),-.3,.6,.63);luz.visible=false;g.userData.luz=luz;g.userData.vid=vid;return g};
// celular genérico
const celular=()=>{const g=new X.Group();pon(g,caja(.62,1.2,.1,mat('#1E2235',{b:.9}),.1),0,0,0);const p=pon(g,new X.Mesh(new X.PlaneGeometry(.52,1.04),mat('#24305C',{luz:'#24305C',fuerza:.6})),0,0,.056);g.userData.pantalla=p;return g};
// onda: cadena de bolitas sobre una senoidal
const onda=(e,n,col)=>{const m=mat(col,{luz:true,fuerza:1.3,b:.8});return Array.from({length:n},()=>{const b=bola(.075,m);e.add(b);return b})};
const ondaMover=(B,x0,x1,y0,A,k,f,z=0,vis=1)=>{B.forEach((b,i)=>{const u=i/(B.length-1),x=lerp(x0,x1,u);b.visible=u<=vis;b.position.set(x,y0+A*Math.sin(k*x-f),z)})};
// anillos de radio que salen de un punto
const anillos=(e,n,col)=>Array.from({length:n},()=>{const r=M.rosca(1,.035,M.plano(col,{a:1}));e.add(r);return r});
const anillosMover=(R,p,l,vel=1,max=2.4,on=1)=>{R.forEach((r,i)=>{const u=(l*vel+i/R.length)%1;r.position.set(...p);r.visible=on>0;r.scale.setScalar(.15+u*max);r.material.opacity=(1-u)*.85*on})};
const taza=(col)=>M.torno([[0,0],[.22,0],[.26,.04],[.28,.36],[.25,.36],[.23,.06],[0,.06]],mat(col,{b:.6}));

// ---------- 1 · cocina: el router en el estante y "algo" en negro ----------
const s1=M.mundo({fondo:['#FF8A3D','#FFD08A'],piso:'#C8643A',centro:1040,area:6},(e)=>{
 pon(e,M.azulejos('#FFB070','#FFF0D8'),0,5,-3.2);pon(e,caja(1.6,.12,.8,mat('#8A4A2A')),-1.6,3.0,-1.2);const r=router();pon(e,r,-1.6,3.06,-1.2,0,.3,0);r.scale.setScalar(.95);
 pon(e,caja(2.2,1.3,1.3,mat('#7A3F8C',{b:.3}),.1),1.15,.65,-.2);pon(e,caja(2.3,.1,1.4,mat('#F6E2C4')),1.15,1.33,-.2);const mo=microondas();pon(e,mo,1.15,1.38,-.2,0,-.25,0);mo.scale.setScalar(.85);M.enNegro(mo,true);
 const k=M.quique();pon(e,k.g,-.75,0,.1);const R=anillos(e,3,'#FFFFFF');
 return (l,q,d,cam)=>{k.pose({l,cara:l<q[1]?'feliz':l<q[2]?'sorpresa':'duda',mira:l<q[1]?[-.8,.6]:[1,-.1],giro:l<q[1]?-.3:.4,izq:l<q[1]?'senala':'cadera',gestoIzq:'senala',der:l<q[1]?'abajo':'menton'});
  r.userData.leds.forEach((b,i)=>b.visible=(Math.floor(l*6)+i)%3>0);anillosMover(R,[-1.6,4.2,-1.4],l,.7,1.3);
  const s=1+.04*Math.sin(l*5)+.12*ez(l,q[1],.5,Easing.easeOutBack);mo.scale.setScalar(.85*s);
  M.camara(cam,[lerp(-.4,.4,l/d),2.9,lerp(12.6,11.8,l/d)],[0,2.0,0])}});

// ---------- 2 · living de noche: el router convierte internet en ondas ----------
const s2=M.mundo({fondo:['#1B1F6B','#4A55D6'],piso:'#2C2F8A',centro:1040,niebla:[14,34],contra:'#7CF3FF',contraluz:2.2},(e)=>{
 pon(e,caja(1.9,.9,1.1,mat('#F2C14E',{b:.4}),.12),-.8,.45,0);const r=router();pon(e,r,-.8,.9,0,0,.25,0);r.scale.setScalar(1.2);
 const cab=pon(e,tubo([[-3.2,.06,-.4],[-2.2,.06,-.2],[-1.6,.5,.2],[-1.25,.95,.25]],.06,mat('#FF5C8A',{b:.6}),50));
 const pk=[0,1,2].map(i=>pon(e,caja(.18,.12,.12,mat('#FFFFFF',{luz:'#FFE7F0',fuerza:.7}),.04)));const cu=new X.CatmullRomCurve3([[-3.2,.06,-.4],[-2.2,.06,-.2],[-1.6,.5,.2],[-1.25,.95,.25]].map(p=>new X.Vector3(...p)));
 const k=M.quique();pon(e,k.g,1.2,0,-.1);const R=anillos(e,5,'#7CF3FF');
 for(let i=0;i<10;i++){const s=pon(e,bola(.05,mat('#FFFFFF',{luz:true,fuerza:1})),-3.5+i*.8,4.2+((i*37)%5)*.35,-5)}
 return (l,q,d,cam)=>{const on=ez(l,q[2]-.1,.4),gol=l>q[2]+.35&&l<q[2]+1.1;pk.forEach((b,i)=>{const u=((l*.6+i/3)%1);b.position.copy(cu.getPoint(u));b.visible=l>q[1]-.2});
  anillosMover(R,[-.8+.0,2.35,-.2],l,.55,3.4,on);r.userData.leds.forEach((b,i)=>b.visible=(Math.floor(l*8)+i)%2>0);
  k.pose({l,cara:l<q[1]?'duda':l<q[2]?'serio':gol?'sorpresa':'risa',mira:l<q[2]?[-1,-.2]:[-.8,.3],giro:-.35,izq:l<q[2]?'menton':'abierta',der:l<q[2]?'cadera':'abierta',ladeo:gol?Math.sin(l*20)*.12:0,cuerpo:[0,0,gol?Math.sin(l*14)*.08:0],salto:gol?.15*Math.abs(Math.sin(l*8)):0});
  const z=ez(l,q[1]-.2,.9,IO);M.camara(cam,M.entre([.2,2.9,12.8],[-.3,2.7,12],z),[0,1.9,0])}});

// ---------- 3 · en el aire: Quique surfea la onda de ceros y unos ----------
const ONDA3=(x,l)=>1.15+.42*Math.sin(2.1*x-l*3);
const s3=M.mundo({fondo:['#0B6E6E','#5FE0C0'],piso:'#0E8A7A',centro:1040,niebla:[12,30]},(e)=>{
 const O=onda(e,60,'#FFF27A');const k=M.quique();e.add(k.g);k.g.scale.setScalar(.62);const tabla=pon(e,caja(1.25,.09,.4,mat('#FF5C8A',{b:.8}),.04));
 const foto=new X.Group();pon(foto,caja(.9,.7,.06,mat('#FFFFFF',{b:.5}),.04),0,0,0);pon(foto,new X.Mesh(new X.PlaneGeometry(.76,.56),mat('#5AC8FF')),0,0,.035);pon(foto,bola(.09,mat('#FFD23F',{luz:true})),.2,.12,.05);
 pon(foto,new X.Mesh(new X.CircleGeometry(.3,3),mat('#2E9E5A')),-.12,-.18,.04);pon(e,foto,-1.15,2.9,.3,0,.2,.1);
 for(let i=0;i<6;i++)pon(e,bola(.5+(i%3)*.2,mat('#E9FFF8',{b:0,r:1}),1.6,.6,.8),-3.5+i*1.5,4.3+((i*29)%4)*.3,-4);
 return (l,q,d,cam)=>{ondaMover(O,-3,3,0,0,0,0);O.forEach(b=>{b.position.y=ONDA3(b.position.x,l)});
  const x=.35,y=ONDA3(x,l),dy=2.1*.42*Math.cos(2.1*x-l*3);tabla.position.set(x,y+.12,0);tabla.rotation.z=Math.atan(dy)*.8;k.g.position.set(x,0,0);k.g.userData.y=y+.17;
  k.pose({l,cara:l<q[1]?'feliz':l<q[2]?'sorpresa':'risa',mira:l<q[1]?[-1,.5]:[-.6,-.3],izq:'abierta',der:'arriba',cuerpo:[0,0,-tabla.rotation.z*.7],aplasta:.15+.1*Math.sin(l*6)});
  const s=1-ez(l,q[1]-.2,.6);foto.scale.setScalar(Math.max(s,.004));foto.visible=s>.01;foto.rotation.z=.1+(1-s)*2;
  M.camara(cam,[Math.sin(l*.5)*.5,2.6,11.4],[0,1.9,0])}});

// ---------- 4 · plaza rosada: la onda vibra y el celular la atrapa ----------
const s4=M.mundo({fondo:['#8A1D5A','#FF7AA8'],piso:'#B83275',centro:1040,niebla:[13,32]},(e)=>{
 const k=M.quique();pon(e,k.g,-1.2,0,0);const cel=celular();e.add(cel);const O=onda(e,46,'#7CF3FF');const R=anillos(e,3,'#7CF3FF');
 for(let i=0;i<5;i++){const h=1.6+((i*37)%4)*.7;pon(e,caja(1.3,h,.9,mat(i%2?'#6E1748':'#9C2766'),.1),-3.6+i*1.8,h/2,-5)}
 return (l,q,d,cam)=>{const cx=.05,cy=1.7,cz=.6,atr=ez(l,q[3]-.1,.5),vib=l>q[1]-.2&&l<q[3]?1:0;cel.position.set(cx,cy+Math.sin(l*3)*.03,cz);cel.rotation.set(0,-.35,Math.sin(l*2)*.05);
  ondaMover(O,cx+.35,3.3,cy,.3*(1-atr*.6),vib?7:3.5,l*(vib?26:6),cz,1);
  cel.userData.pantalla.material.color.set(l>q[4]-.1?'#7CF3FF':'#24305C');anillosMover(R,[cx,cy+.8,cz],l,.8,.9,ez(l,q[4]-.1,.3));
  k.pose({l,cara:l<q[1]?'duda':l<q[3]?'sorpresa':'risa',mira:[.9,0],giro:.35,izq:l<q[3]?'cadera':'arriba',der:[1.12,1.62,.5],gestoDer:'pinza',salto:l>q[4]?.12*Math.abs(Math.sin(l*7)):0});
  M.camara(cam,[lerp(.5,0,l/d),2.7,lerp(12.4,11.6,l/d)],[0,1.95,0])}});

// ---------- 5 · cocina de noche: el pariente en negro vibra ----------
const s5=M.mundo({fondo:['#0E2233','#2E5A7A'],piso:'#1C3A50',centro:1040,niebla:[11,28],luz:'#CFE3FF',fuerza:1.8,contra:'#FFB547',contraluz:2.2},(e)=>{
 pon(e,caja(2.4,1.3,1.3,mat('#3B4C66',{b:.3}),.1),.9,.65,-.2);pon(e,caja(2.5,.1,1.4,mat('#8FA3BF')),.9,1.33,-.2);const mo=microondas();pon(e,mo,.9,1.38,-.2,0,-.2,0);M.enNegro(mo,true);
 const t=taza('#FF6B6B');pon(e,t,.55,2.53,-.1);const k=M.quique();pon(e,k.g,-1.25,0,.3);
 return (l,q,d,cam)=>{const v=l>q[2]-.1?1:0,j=v*Math.sin(l*55)*.03;mo.position.set(.9+j,1.38,-.2);t.position.set(.55+j*1.6,2.53+v*Math.abs(Math.sin(l*28))*.05,-.1);t.rotation.z=v*Math.sin(l*31)*.12;
  k.pose({l,cara:l<q[2]-.1?'duda':'susto',mira:[1,0],giro:.4,izq:l<q[2]-.1?'menton':'cabeza',der:l<q[2]-.1?'cadera':'cabeza',aplasta:v*.2,salto:l>q[2]-.1&&l<q[2]+.4?.2:0});
  M.camara(cam,M.entre([-.2,2.8,12.6],[.2,2.7,11.4],ez(l,0,d,IO)),[0,2.0,0])}});

// ---------- 6 · cocina clara: ¡el microondas! y el wifi lento ----------
const s6=M.mundo({fondo:['#1F9E7A','#B8F5C8'],piso:'#2E8F6A',centro:1040,niebla:[14,32]},(e)=>{
 pon(e,caja(1.0,1.2,.9,mat('#FFC93C',{b:.4}),.1),-1.6,.6,-.6);const r=router();pon(e,r,-1.6,1.2,-.6,0,.35,0);r.scale.setScalar(.8);
 pon(e,caja(2.3,1.3,1.3,mat('#F26B5B',{b:.3}),.1),1.25,.65,-.4);pon(e,caja(2.4,.1,1.4,mat('#FFF3E0')),1.25,1.33,-.4);const mo=microondas();pon(e,mo,1.25,1.38,-.4,0,-.3,0);mo.scale.setScalar(.85);M.enNegro(mo,true);
 const k=M.quique();pon(e,k.g,-.5,0,.3);const cel=celular();e.add(cel);const Rw=anillos(e,4,'#2FD0FF'),Rm=anillos(e,4,'#FF8A1F');const car=pon(e,M.rosca(.24,.05,mat('#FFFFFF',{luz:true}),4.4));
 return (l,q,d,cam)=>{const rev=l>.12;M.enNegro(mo,!rev);mo.userData.luz.visible=rev;const sm=rev?lerp(1.2,.85,ez(l,.12,.4)):1;mo.scale.setScalar(.85*sm);
  const fr=l>q[2]-.1;anillosMover(Rw,[-1.6,2.3,-.7],l,fr?.25:.6,1.9,rev?1:0);anillosMover(Rm,[.9,1.95,0],l,.6,1.7,l>q[1]-.1?1:0);
  cel.position.set(.08,1.85,.75);cel.rotation.set(-.1,.1,0);cel.visible=fr;car.visible=fr;car.position.set(.08,1.88,.84);car.rotation.z=-l*5;cel.userData.pantalla.material.color.set('#24305C');
  k.pose({l,cara:l<q[1]?'sorpresa':l<q[2]?'genio':l<q[3]?'duda':'enojo',mira:l<q[2]?[1,-.1]:[.3,-.2],giro:l<q[2]?.45:.1,izq:l<q[1]?'cabeza':l<q[2]?'senala':'cadera',gestoIzq:'senala',der:fr?[.55,1.85,.4]:l<q[1]?'cabeza':'cadera',gestoDer:'pinza',salto:l<.6?.25*Math.sin(clamp(l/.6)*Math.PI):0});
  M.camara(cam,[lerp(.3,-.2,l/d),2.8,lerp(12.8,12.0,l/d)],[0,2.0,0])}});

// ---------- 7 · cierre ----------
const s7=M.mundo({fondo:['#3A1C8C','#FF8F5A'],piso:'#D9603F',centro:1130,niebla:[13,30]},(e)=>{
 const k=M.quique();pon(e,k.g,0,0,0);const r=router();pon(e,r,-1.9,0,.2,0,.3,0);const mo=microondas();pon(e,mo,2.0,0,-.2,0,-.35,0);mo.scale.setScalar(.75);const R=anillos(e,3,'#7CF3FF');
 return (l,q,d,cam)=>{k.pose({l,cara:l<q[1]?'duda':'risa',habla:l<d-.8,mira:[0,0],izq:l>q[1]?'saludo':'menton',der:'cadera',giroIzq:l>q[1]?[0,0,.25+Math.sin(l*9)*.3]:null,gestoIzq:'abierta'});
  anillosMover(R,[-1.9,1.2,0],l,.6,1.4);mo.userData.luz.visible=true;M.camara(cam,[0,2.3,14.2],[0,1.7,0])}});

const W1=(x,y,s,o)=>T(x,540,y,s,o);
export const escenas=[
 {quieta:true,efectos:q=>[[.05,'glitch',.4],[q[1],'riser',.4],[q[1]+.3,'pop',.5],[q[2],'whoosh',.4]],dibujo(l,q,d){s1.pinta(l,q,d);
  if(l<q[2]){W1('EL WIFI TIENE',240,150,{p:pop(l,-.2,.8)});W1('UN PARIENTE...',440,200,{p:l<q[1]?.92:pop(l,q[1],.8),color:AM})}
  else{W1('¿CÓMO FUNCIONA',240,140,{p:pop(l,q[2],.7)});W1('EL WIFI?',440,230,{p:pop(l,q[2]+.12),color:AM})}
  const [x,y]=s1.xy([1.15,2.95,-.2]);T('?',x,y,lerp(200,300,ez(l,q[1],.5)),{p:1+.05*Math.sin(l*5),a:Math.sin(l*2.6)*.08,color:AM})}},
 {quieta:true,entra:'circulo',colorEntra:'#1B1F6B',efectos:q=>[[q[1],'data_tick',.5],[q[2],'radar_ping',.6],[q[2]+.35,'pop',.5]],dibujo(l,q,d){s2.pinta(l,q,d);
  if(l<q[1]){W1('¿CÓMO FUNCIONA',240,140,{p:1});W1('EL WIFI?',440,230,{color:AM})}else{W1('INTERNET',240,170,{p:pop(l,q[1],.7)});W1('→ ONDAS DE RADIO',440,150,{p:pop(l,q[2]),color:AM})}
  if(l>q[1]-.2){const [x,y]=s2.xy([-1.9,.3,-.2]);tag('INTERNET',Math.max(x,200),y-110,60,'#FF5C8A','#fff',{p:pop(l,q[1]-.2)})}
  pie('Fuente: Cosmos y The Conversation',1515)}},
 {quieta:true,entra:'barrido',colorEntra:'#0B6E6E',efectos:q=>[[.1,'whoosh',.5],[q[1],'keystroke',.6],[q[1]+.5,'data_tick',.5]],dibujo(l,q,d){s3.pinta(l,q,d);
  if(l<q[1]-.1){W1('TUS FOTOS',240,170,{p:pop(l,0,.7)});W1('Y TUS VIDEOS...',440,170,{p:pop(l,.15),color:AM})}else{W1('VIAJAN COMO',240,160,{p:pop(l,q[1]-.1,.7)});W1('CEROS Y UNOS',440,190,{p:pop(l,q[1]+.1),color:AM})}
  if(l>q[1]-.3){for(let i=0;i<7;i++){const xx=-2.0+i*.62+((l*.9)%.62),[x,y]=s3.xy([xx,ONDA3(xx,l)+.42,0]);T((i+Math.floor(l*.9))%3?'1':'0',x,y,74,{color:'#FFFFFF',p:pop(l,q[1]-.3+i*.05,.4)})}}
  pie('Fuente: The Conversation y Cosmos',1515)}},
 {quieta:true,entra:'telon',colorEntra:'#8A1D5A',efectos:q=>[[q[1],'riser',.4],[q[1]+.4,'stamp',.5],[q[4],'chime',.6]],dibujo(l,q,d){s4.pinta(l,q,d);
  if(l<q[3]){W1('VIBRA',200,130,{p:pop(l,0,.7)});W1('2.400 MILLONES',370,165,{p:pop(l,q[1]-.1),color:AM});W1('DE VECES POR SEGUNDO',530,88,{p:pop(l,q[2]-.1)})}
  else{W1('TU CELULAR',240,170,{p:pop(l,q[3],.7)});W1('LA ATRAPA',440,220,{p:pop(l,q[4]-.1),color:AM})}
  pie('Banda de 2,4 GHz (el wifi también usa la de 5 GHz). Fuente: Cosmos',1515)}},
 {quieta:true,entra:'corte',efectos:q=>[[.05,'whoosh',.4],[q[1],'marker',.4],[q[2]-.1,'sub_drop',.6]],dibujo(l,q,d){s5.pinta(l,q,d);
  if(l<q[1]){W1('¿Y EL PARIENTE',240,150,{p:pop(l,0,.7)});W1('DE LA COCINA?',440,190,{p:pop(l,.12),color:AM})}else{W1('PISTA:',240,150,{p:pop(l,q[1],.7)});W1('HACE VIBRAR',440,200,{p:pop(l,q[2]-.1),color:AM})}
  const [x,y]=s5.xy([.9,2.95,-.2]);T('?',x,y,320,{p:1+.06*Math.sin(l*6),a:Math.sin(l*3)*.1,color:AM})}},
 {quieta:true,entra:'destello',efectos:q=>[[.02,'sub_drop',.6],[.05,'shutter',.5],[q[1],'pop',.5],[q[3],'glitch',.4]],dibujo(l,q,d){s6.pinta(l,q,d);
  if(l<.14){c.fillStyle=`rgba(255,255,255,${.9*(1-l/.14)})`;c.fillRect(0,0,W,H)}
  if(l<q[1]){W1('¡ES EL',240,170,{p:pop(l,.05,.7)});W1('MICROONDAS!',440,210,{p:pop(l,.15),color:AM})}
  else if(l<q[2]){W1('CASI LA',240,170,{p:pop(l,q[1],.7)});W1('MISMA ONDA',440,210,{p:pop(l,q[1]+.12),color:AM});
   tag('WIFI: 2.400 MILLONES',540,620,44,'#2FD0FF','#0B1A2A',{p:pop(l,q[1]+.2)});tag('MICROONDAS: 2.450 MILLONES',540,700,44,'#FF8A1F','#2A0E00',{p:pop(l,q[1]+.45)})}
  else{W1('Y A VECES',240,160,{p:pop(l,q[2],.7)});W1('FRENA EL WIFI',440,190,{p:pop(l,q[3]-.1),color:AM})}
  pie(l<q[2]?'Microondas: 2.450 MHz. Fuente: HyperPhysics (Georgia State Univ.)':'Fuente: Ofcom, regulador del Reino Unido (2020)',1515)}},
 {quieta:true,entra:'circulo',colorEntra:'#3A1C8C',efectos:q=>[[.05,'whoosh',.4],[q[1],'pop',.5],[q[2],'pop',.5]],dibujo(l,q,d){s7.pinta(l,q,d)}}
];

// ---------- miniatura: antes y después ----------
const CM=[[0,2.5,12.6],[0,1.95,0]];
const mA=M.mundo({fondo:['#4A2A2E','#A6553A'],piso:'#6B3A34',centro:1130,area:6,vineta:.5,fuerza:1.6,contra:'#FF8A1F',contraluz:2},e=>{const k=M.quiqueDesastre();pon(e,k.g,-.25,0,-.4);const mo=microondas();pon(e,mo,.75,0,1.1,0,-.3,0);mo.scale.setScalar(.8);mo.userData.luz.visible=true;const r=router('#8A8290');pon(e,r,-1.0,0,1.3,0,.3,0);r.scale.setScalar(.85);const R=anillos(e,3,'#FF8A1F');
 return (l,q,d,cam)=>{k.pose({l:.6,cara:'enojo',mira:[.4,-.5],giro:.12,izq:'cabeza',der:'cabeza'});anillosMover(R,[.75,1.1,.9],.4,1,1.5);M.camara(cam,...CM)}});
const mB=M.mundo({fondo:['#2B1FC4','#00C2FF'],piso:'#3FD0F5',centro:1130,area:6,vineta:.35,fuerza:2.3,contra:'#BFF4FF',contraluz:2.2},e=>{pon(e,M.rayos3('#6FE9FF',.5),0,2.6,-3);const k=M.quiqueJoya();pon(e,k.g,0,0,-.2);const r=router();pon(e,r,0,0,1.5);r.scale.setScalar(1.15);const R=anillos(e,3,'#FFFFFF');[[-1.3,3.6,.32],[1.3,2.2,.36]].forEach(([x,y,z])=>pon(e,M.brillo3(z,'#FFFFFF'),x,y,1));
 return (l,q,d,cam)=>{k.pose({l:.6,cara:'genio',mira:[0,.1],izq:[-1.2,2.75,.6],der:[1.2,2.75,.6],gestoIzq:'abierta',gestoDer:'abierta'});anillosMover(R,[0,1.1,1.2],.4,1,1.5);M.camara(cam,...CM)}});
export const miniatura=()=>{M.dosMundos(mA,mB);T('LENTO',282,480,175,{max:420});T('RÁPIDO',812,480,175,{max:400,color:AM})};
