// ¿Por qué hay estaciones? · escenas 3D con Quique. Los tiempos salen de q (inicio de cada subtítulo).
import * as B from '/lienzo/base.js'; import * as M from '/lienzo/mundo.js';
const {c,W,H,T,tag,pie,ez,sp,pop,lerp,clamp,Easing}=B,{X,pon,mat,bola,caja,cilindro,tubo,grupo,escala}=M;
const IO=Easing.easeInOutCubic,AM='#FFD23F',INC=23.4*Math.PI/180;
export const musica='minimal_pad';

// ---------- piezas propias ----------
// sol: bola que brilla, con corona
const sol=(r=1,k='#FFD23F')=>{const g=new X.Group();const b=bola(r,mat(k,{luz:'#FFC21A',fuerza:1.5,b:.2}));b.castShadow=false;g.add(b);
 const co=bola(r*1.18,mat('#FFF3A0',{luz:true,fuerza:.6,a:.28}));co.castShadow=false;g.add(co);return g};
// la Tierra: mar, manchas de tierra, casquetes blancos y un eje; G.userData.gira = el globo que gira sobre su eje
const tierra=(r=1.5,eje=true)=>{const G=new X.Group(),gi=new X.Group();G.add(gi);gi.add(bola(r,mat('#2E7BFF',{b:.7,r:.35})));
 const ver=mat('#39C46A',{b:.2,r:.7});[[.3,.5,.3],[.6,.1,.26],[-.9,.3,.3],[1.6,-.35,.28],[2.0,.2,.22],[2.6,.6,.25],[3.6,-.5,.3],[3.9,0,.2],[4.6,.25,.28],[5.4,.7,.2],[.9,-.7,.22],[5.8,-.3,.24]].forEach(([lon,lat,s])=>{
  const n=new X.Vector3(Math.cos(lat)*Math.cos(lon),Math.sin(lat),Math.cos(lat)*Math.sin(lon)),p=bola(r*s,ver,1,.55,1);p.scale.set(1,.22,1.25);p.position.copy(n.clone().multiplyScalar(r*.93));p.quaternion.setFromUnitVectors(new X.Vector3(0,1,0),n);gi.add(p)});
 const hielo=mat('#FFFFFF',{b:.6,r:.4});[1,-1].forEach(s=>{const p=bola(r*.42,hielo,1,.3,1);p.position.y=s*r*.93;gi.add(p)});
 if(eje){const e=cilindro(.05,.05,r*2.9,mat('#F4F0FF',{b:.8}));G.add(e);[1,-1].forEach(s=>{const t=bola(.11,mat('#FF4D6D',{b:.8}));t.position.y=s*r*1.45;G.add(t)})}
 G.userData.gira=gi;return G};
// muñeco de nieve: tres bolas, nariz de zanahoria, bufanda y brazos de rama (la sorpresa, en negro)
const muneco=(s=1)=>{const g=new X.Group(),bl=mat('#FFFFFF',{b:.5,r:.5}),ne=mat('#1E1A2E',{b:.8});
 pon(g,bola(.62,bl),0,.6,0);pon(g,bola(.46,bl),0,1.55,0);pon(g,bola(.34,bl),0,2.25,0);
 const na=pon(g,cilindro(.0,.08,.42,mat('#FF7A1A',{b:.4})),0,2.25,.5);na.rotation.x=Math.PI/2;
 [-1,1].forEach(z=>pon(g,bola(.055,ne),z*.12,2.36,.29));[0,1,2].forEach(i=>pon(g,bola(.06,ne),0,1.75-i*.22,.44));
 const bu=pon(g,M.rosca(.33,.09,mat('#FF3B5C',{b:.2})),0,1.95,0);bu.rotation.x=Math.PI/2;pon(g,caja(.18,.5,.08,mat('#FF3B5C',{b:.2}),.04),.2,1.7,.3);
 const ra=mat('#7A4A22',{b:.1});[-1,1].forEach(z=>pon(g,tubo([[z*.4,1.6,0],[z*.85,1.95,0],[z*1.0,2.2,0]],.04,ra,12)));
 pon(g,cilindro(.3,.3,.08,ne),0,2.53,0);pon(g,cilindro(.2,.2,.38,ne),0,2.75,0);g.scale.setScalar(s);return g};
// sombrilla de playa
const sombrilla=(k1='#FF4D6D',k2='#FFFFFF')=>{const g=new X.Group();pon(g,cilindro(.05,.05,2.6,mat('#F4F0FF',{b:.6})),0,1.3,0);
 for(let i=0;i<8;i++){const p=new X.Mesh(new X.ConeGeometry(1.3,.55,3,1,true,i*Math.PI/4,Math.PI/4),mat(i%2?k1:k2,{b:.3}));p.material.side=X.DoubleSide;p.castShadow=true;p.position.y=2.6;g.add(p)}return g};
// linterna (la luz del Sol en chico): mango y cabeza
const linterna=()=>{const g=new X.Group();pon(g,cilindro(.16,.16,.8,mat('#2A2F55',{b:.6})),0,.4,0);pon(g,cilindro(.16,.3,.3,mat('#FFC93C',{b:.8})),0,-.12,0);const v=pon(g,cilindro(.27,.27,.03,mat('#FFF7C2',{luz:true,fuerza:1.4})),0,-.28,0);return g};
const bufanda=(k)=>{pon(k.cu,M.rosca(.42,.13,mat('#2EC4B6',{b:.2})),0,1.46,0,Math.PI/2-.1);pon(k.cu,caja(.2,.6,.1,mat('#2EC4B6',{b:.2}),.05),.25,1.15,.5)};
const copos=(e,n=40)=>M.caida(e,n,i=>bola(.05+.025*(i%3),mat('#FFFFFF',{luz:true,fuerza:.4})),{area:[9,8,5],v:.25,vx:.4});

// 1 · día de playa, el Sol arriba... y algo en negro con un «?»
const s1=M.mundo({fondo:['#FF6B5B','#FFD27A'],piso:'#F2C27B',centro:1040,area:6,sol:[-4,8,7]},(e)=>{
 const S=pon(e,sol(.8),-1.75,4.35,-2.5);const ry=pon(e,M.rayos3('#FFF4B0',.35),-1.75,4.35,-2.7);
 pon(e,sombrilla(),-2.1,0,-.8);const k=M.quique();pon(e,k.g,-.6,0,.2);const m=muneco(.92);pon(e,m,1.15,0,.4);M.enNegro(m,true);
 return (l,q,d,cam)=>{ry.rotation.z=l*.15;S.scale.setScalar(1+.03*Math.sin(l*3));const g=ez(l,q[3],.6,Easing.easeOutBack);m.scale.setScalar(lerp(.85,1.02,g));m.rotation.y=Math.sin(l*1.5)*.15;
  k.pose({l,cara:l<q[2]?'feliz':l<q[3]?'duda':'sorpresa',mira:l<q[2]?[-.7,.9]:[1,-.1],giro:l<q[2]?-.3:.45,cabeceo:l<q[2]?-.25:0,izq:l<q[2]?'saludo':'cadera',der:l<q[3]?'cadera':'menton',salto:l>q[3]&&l<q[3]+.4?Math.sin((l-q[3])/.4*Math.PI)*.25:0});
  M.camara(cam,[lerp(-.4,.4,l/d),2.6,lerp(10.4,9.6,l/d)],[0,1.9,0])}});

// 2 · en el espacio: Quique empuja la Tierra y la deja inclinada
const s2=M.mundo({fondo:['#070B33','#1F2A78'],piso:null,centro:1040,detras:(l)=>B.estrellas(l,140,11),contra:'#8FB4FF',contraluz:1.6},(e)=>{
 const Ti=tierra(1.3);pon(e,Ti,.55,2.1,0);const k=M.quique();pon(e,k.g,-1.55,.55,.6);k.g.scale.setScalar(.72);
 return (l,q,d,cam)=>{const em=ez(l,q[2]-.3,.8,Easing.easeOutBack);Ti.rotation.z=-INC*em;Ti.userData.gira.rotation.y=l*.9;k.g.position.y=.55+Math.sin(l*1.6)*.12;
  const ap=l>q[2]-.5&&l<q[2]+.6;k.pose({l,cara:l<q[1]?'duda':l<q[2]-.2?'serio':'orgullo',mira:[1,.3],giro:.4,izq:ap?[1.55,2.2,.4]:'menton',der:ap?[1.75,2.6,.2]:'cadera',gestoIzq:'abierta',gestoDer:'abierta',cuerpo:[0,.3,ap?-.15:0]});
  M.camara(cam,[lerp(-.3,.3,l/d),2.3,10],[0,2.0,0])}});

// 3 · el Sol a la izquierda ilumina la mitad sur de frente: verano
const s3=M.mundo({fondo:['#2A0845','#7A2BA8'],piso:null,centro:1040,detras:(l)=>B.estrellas(l,110,3),sol:[-10,2.5,2],fuerza:3.2,ambiente:.35,contra:'#5A3AA8',contraluz:.6},(e)=>{
 const S=pon(e,sol(1.1),-3.0,2.4,-1.5);const Ti=tierra(1.2);pon(e,Ti,1.15,2.4,0);Ti.rotation.z=-INC;
 const rayos=[0,1,2].map(i=>pon(e,cilindro(.03,.03,2.2,mat('#FFF07A',{luz:true,fuerza:1.2})),-.95,1.75+i*.32,-.3,0,0,Math.PI/2+.12));
 const k=M.quique();pon(e,k.g,-.6,-.5,1.6);k.g.scale.setScalar(.5);
 return (l,q,d,cam)=>{Ti.userData.gira.rotation.y=l*.7;Ti.rotation.z=-INC+.04*Math.sin(l*6)*(l>q[1]-.1&&l<q[1]+.5?1:0);const r=ez(l,q[2],.6);rayos.forEach((y,i)=>{y.visible=r>0;y.scale.y=r||.001});
  k.g.position.y=-.5+Math.sin(l*1.8)*.08;k.pose({l,cara:l<q[2]?'serio':l<q[4]?'sorpresa':'risa',mira:l<q[2]?[1,.6]:[-1,.2],giro:l<q[2]?.4:-.35,izq:l<q[2]?'menton':'saludo',der:l>q[4]?'arriba':'cadera',gestoDer:'abierta'});
  M.camara(cam,[lerp(-.3,.1,l/d),2.2,11.5],[0,1.9,0])}});

// 4 · la linterna: de frente, un círculo chico y fuerte; de costado, la misma luz se estira y rinde menos
const s4=M.mundo({fondo:['#0D2F5A','#4F8FC2'],piso:'#5E86B0',centro:1040,area:6,fuerza:1.6},(e)=>{
 const k=M.quique();pon(e,k.g,-1.35,0,.2);bufanda(k);
 const PV=new X.Group();pon(e,PV,.75,.02,1.1);const R=2.1,li=linterna();pon(PV,li,0,R,0);
 const haz=new X.Mesh(new X.CylinderGeometry(.27,.62,R-.3,40,1,true),mat('#FFF59A',{luz:true,fuerza:.6,a:.22}));haz.material.side=X.DoubleSide;haz.castShadow=false;pon(PV,haz,0,(R-.3)/2,0);
 const man=cilindro(.62,.62,.02,mat('#FFF06A',{luz:'#FFE21A',fuerza:2}),60);man.castShadow=false;pon(e,man,.75,.06,1.1);man.renderOrder=2;man.material.depthWrite=false;
 const cp=copos(e,46);
 return (l,q,d,cam)=>{const a=lerp(0,.95,ez(l,q[1]-.15,.9,IO));PV.rotation.z=a;man.scale.set(1/Math.cos(a),1,1);man.position.x=.75;man.material.opacity=1;man.material.transparent=true;man.material.opacity=lerp(1,.6,a/.95);
  const lp=new X.Vector3(.75-Math.sin(a)*R*.86,.02+Math.cos(a)*R*.86,1.1);cp.mover(l);cp.L.forEach(p=>p.visible=l>q[3]-.2);
  const fr=l>q[3]?Math.sin(l*40)*.035:0;k.pose({l,cara:l<q[1]?'feliz':l<q[3]?'duda':'susto',mira:[1,-.8],giro:.35,cabeceo:.2,izq:'pecho',der:[lp.x+1.35,lp.y,lp.z-.2],gestoDer:'puno',cuerpo:[0,0,fr]});
  M.camara(cam,[lerp(-.2,.3,l/d),3.6,13.2],[-.2,1.5,.5])}});

// 5 · ¿y la distancia? Quique mide con una cinta hasta el Sol; el «?» sigue ahí
const s5=M.mundo({fondo:['#4A0D2E','#C2385E'],piso:'#7E1E45',centro:1040,niebla:[13,32],contra:'#FFB36B',contraluz:2.2},(e)=>{
 const S=pon(e,sol(1.1),-3.1,4.3,-3);const k=M.quique();pon(e,k.g,-.15,0,.3);
 const ci=new X.Group();pon(e,ci,-.75,1.45,1.0);const ti=caja(1,.06,.2,mat('#FFD23F',{b:.5}),.02);ti.position.x=-.5;ci.add(ti);const ca=pon(e,caja(.42,.42,.3,mat('#FF4D6D',{b:.6}),.1),-.75,1.45,1.0);
 const m=muneco(.82);pon(e,m,1.55,0,.3);M.enNegro(m,true);
 return (l,q,d,cam)=>{const t=ez(l,.15,1.2,Easing.easeOutCubic);ci.scale.x=lerp(.05,3.6,t);ci.rotation.z=-.42*t;
  k.pose({l,cara:l<q[1]?'duda':'sorpresa',mira:l<q[1]?[-1,.5]:[1,-.1],giro:l<q[1]?-.4:.45,izq:[-.62,1.45,.75],der:l<q[1]?'menton':'senala',gestoIzq:'puno',gestoDer:'senala'});m.scale.setScalar(.82*(1+.04*Math.sin(l*9)));
  M.camara(cam,[lerp(-.3,.3,l/d),2.5,lerp(10.2,9.5,l/d)],[0,1.9,0])}});

// 6 · la revelación: nieve en el norte con el Sol enorme y cerca; el muñeco, a color
const s6=M.mundo({fondo:['#4FA8F0','#E3F5FF'],piso:'#FFFFFF',centro:1040,area:6,fuerza:2.4,contra:'#FFE3A0',contraluz:2},(e)=>{
 const S=pon(e,sol(1.2),-1.4,5.4,-4.5);const ry=pon(e,M.rayos3('#FFF4B0',.3),-1.4,5.4,-4.7);
 const k=M.quique();pon(e,k.g,-.7,0,.3);bufanda(k);const m=muneco(.95);pon(e,m,1.3,0,.2);const cp=copos(e,60);
 [[-2.4,.35,-1.2,.5],[2.5,.3,-1.5,.45],[-.2,.25,-2.2,.4]].forEach(([x,y,z,r])=>pon(e,bola(r,mat('#F2F8FF',{b:.3}),1.6,.6,1),x,0,z));
 return (l,q,d,cam)=>{const t=l,rev=t>.38;M.enNegro(m,!rev);m.scale.setScalar(rev?lerp(1.15,.95,ez(t,.38,.35)):.95);m.rotation.y=Math.sin(l*1.2)*.12;
  const cr=ez(l,q[3]-.1,.8,Easing.easeOutBack);S.scale.setScalar(lerp(1,1.35,cr));ry.rotation.z=l*.12;cp.mover(l);
  const fr=l>q[5]?Math.sin(l*42)*.035:0;k.pose({l,cara:!rev?'duda':l<q[5]?'sorpresa':'susto',mira:l<q[5]?[-.5,.9]:[1,-.1],giro:l<q[5]?-.25:.4,cabeceo:l<q[5]?-.25:0,izq:l<q[5]?'saludo':'pecho',der:l<q[5]?'cadera':'pecho',cuerpo:[0,0,fr]});
  M.camara(cam,M.entre([.4,2.2,9],[-.1,2.6,10.2],ez(l,.5,1.2,IO)),[0,2.0,0])}});

// 7 · cierre: mitad playa, mitad nieve
const s7=M.mundo({fondo:['#2E1A7A','#FF9A6B'],piso:'#E8B97A',centro:1130,niebla:[14,32]},(e)=>{
 const ni=pon(e,new X.Mesh(new X.CircleGeometry(3.2,50),mat('#FFFFFF',{b:.3})),2.6,.02,0);ni.rotation.x=-Math.PI/2;ni.receiveShadow=true;
 const k=M.quique();pon(e,k.g,0,0,0);pon(e,sombrilla(),-2.3,0,-.4);const m=muneco(.9);pon(e,m,2.3,0,-.3);const S=pon(e,sol(.7),-2.8,5.4,-3);
 return (l,q,d,cam)=>{k.pose({l,cara:l<q[1]?'feliz':'risa',habla:l<d-.8,mira:l<q[1]?[0,0]:[Math.sin(l*2)>0?1:-1,0],giro:Math.sin(l*2)*.3,izq:l>q[2]?'saludo':'senala',der:l>q[2]?'cadera':'senala',gestoIzq:'senala',gestoDer:'senala'});m.rotation.y=Math.sin(l*2)*.15;
  M.camara(cam,[0,2.3,14.2],[0,1.7,0])}});

export const escenas=[
 {quieta:true,efectos:q=>[[.05,'whoosh',.4],[q[1],'chime',.4],[q[3],'riser',.4],[q[3]+.35,'pop',.5]],dibujo(l,q,d){s1.pinta(l,q,d);
  if(l<q[2]){T('CADA ENERO',540,240,170,{p:pop(l,-.2,.8)});T('PASA ALGO',540,440,220,{p:l<q[1]?.92:pop(l,q[1],.8),color:AM})}
  else{T('¿POR QUÉ HAY',540,240,170,{p:pop(l,q[2],.7)});T('ESTACIONES?',540,440,210,{p:pop(l,q[2]+.12),color:AM})}
  const g=ez(l,q[3],.6,Easing.easeOutBack),[x,y]=s1.xy([1.15,1.55,.9]);T('?',x,y,lerp(220,340,g),{p:1+.05*Math.sin(l*5),a:Math.sin(l*2.6)*.08,color:AM})}},
 {quieta:true,entra:'circulo',colorEntra:'#070B33',efectos:q=>[[q[2]-.3,'whoosh',.5],[q[2]+.2,'stamp',.5]],dibujo(l,q,d){s2.pinta(l,q,d);
  if(l<q[1]){T('¿POR QUÉ HAY',540,240,170,{p:pop(l,0,.7)});T('ESTACIONES?',540,440,210,{p:pop(l,.12),color:AM})}else{T('LA TIERRA',540,240,180,{p:pop(l,q[1],.7)});T('ESTÁ INCLINADA',540,440,170,{p:pop(l,q[2]),color:AM})}
  pie('Fuente: NASA Space Place',1515)}},
 {quieta:true,entra:'barrido',colorEntra:'#2A0845',efectos:q=>[[q[1],'marker',.5],[q[2],'whoosh',.4],[q[4],'pop',.5]],dibujo(l,q,d){s3.pinta(l,q,d);
  if(l<q[2]){T('EJE TORCIDO',540,240,170,{p:pop(l,0,.7)});if(l>q[1]-.1)T('23°',540,450,260,{p:pop(l,q[1]-.1),color:AM})}else{T('LUZ DE FRENTE',540,240,165,{p:pop(l,q[2],.7)});if(l>q[4]-.1)T('= VERANO, CALOR',540,440,140,{p:pop(l,q[4]-.1),color:AM})}
  pie('Inclinación: 23,4° (Observatorio Naval de EE. UU.)',1515)}},
 {quieta:true,entra:'telon',colorEntra:'#0D4F7A',efectos:q=>[[q[1],'whoosh',.5],[q[3],'sub_drop',.5],[q[3]+.1,'glitch',.3]],dibujo(l,q,d){s4.pinta(l,q,d);
  if(l<q[1]-.1)T('LA OTRA MITAD',540,300,170,{p:pop(l,0,.7)});else if(l<q[3]){T('LUZ DE COSTADO',540,240,160,{p:pop(l,q[1]-.1,.7)});if(l>q[2])T('MÁS REPARTIDA',540,440,170,{p:pop(l,q[2]),color:AM})}
  else{T('MÁS REPARTIDA',540,240,150,{p:.92});T('= INVIERNO, FRÍO',540,440,140,{p:pop(l,q[3]),color:AM})}}},
 {quieta:true,entra:'destello',efectos:q=>[[.1,'data_tick',.5],[q[1],'riser',.5]],dibujo(l,q,d){s5.pinta(l,q,d);
  if(l<q[1]){T('¿Y LA DISTANCIA',540,240,160,{p:pop(l,0,.7)});T('AL SOL?',540,440,230,{p:pop(l,.15),color:AM})}else{T('AHÍ VIENE',540,240,180,{p:pop(l,q[1],.7)});T('LO RARO...',540,440,230,{p:pop(l,q[1]+.12),color:AM})}
  const [x,y]=s5.xy([1.55,1.45,.8]);T('?',x,y,300+20*Math.sin(l*6),{a:Math.sin(l*2.6)*.08,color:AM})}},
 {quieta:true,entra:'corte',efectos:q=>[[0,'sub_drop',.6],[.38,'shutter',.5],[q[2],'stamp',.5],[q[6],'pop',.5]],dibujo(l,q,d){s6.pinta(l,q,d);const t=l;
  if(t<.38){const [x,y]=s6.xy([1.3,1.45,.9]);T('?',x,y,340,{color:AM})}else if(t<.52){c.fillStyle=`rgba(255,255,255,${.85*(1-(t-.38)/.14)})`;c.fillRect(0,0,W,H)}
  if(l<q[2]){T('EN ENERO,',540,240,170,{p:pop(l,.05,.7)});if(l>q[1])T('MÁS CERCA DEL SOL',540,440,140,{p:pop(l,q[1]),color:AM})}
  else if(l<q[5]){T('5 MILLONES DE KM',540,240,150,{p:pop(l,q[2],.7),color:AM});if(l>q[3])T('MÁS CERCA QUE EN JULIO',540,420,105,{p:pop(l,q[3])})}
  else{T('Y EN EL NORTE...',540,240,150,{p:pop(l,q[5],.7)});T('¡INVIERNO!',540,440,230,{p:pop(l,q[6]-.1),color:AM})}
  pie('Perihelio 2027: 147,1 millones de km · afelio: 152,1 (timeanddate)',1515)}},
 {quieta:true,entra:'circulo',colorEntra:'#2E1A7A',efectos:q=>[[.05,'whoosh',.4],[q[1],'pop',.5],[q[2],'pop',.5]],dibujo(l,q,d){s7.pinta(l,q,d)}}
];

// miniatura: antes y después con el mismo Sol: FRÍO / CALOR
const CM=[[0,2.5,12.6],[0,1.95,0]];
const mA=M.mundo({fondo:['#5C6878','#A9B4C0'],piso:'#E6ECF2',centro:1130,area:6,vineta:.5,fuerza:1.5,contra:'#B8C8DA',contraluz:1.2},e=>{const k=M.quiqueDesastre();pon(e,k.g,0,0,0);bufanda(k);pon(e,sol(.62,'#E8D9A0'),.9,4.9,-1.5);
 pon(e,muneco(.55),-1.65,0,-.6);const cp=copos(e,40);cp.mover(.7);
 return (l,q,d,cam)=>{k.pose({l:.6,cara:'susto',mira:[.4,.8],cabeceo:-.15,izq:'pecho',der:'pecho',cuerpo:[0,0,.05]});M.camara(cam,...CM)}});
const mB=M.mundo({fondo:['#FF5E3A','#FFD45C'],piso:'#F5C77E',centro:1130,area:6,vineta:.35,fuerza:2.3,contra:'#FFF0A8',contraluz:2.2},e=>{pon(e,M.rayos3('#FFF07A',.55),.9,4.9,-1.8);const k=M.quiqueJoya();pon(e,k.g,0,0,0);pon(e,sol(.62),.9,4.9,-1.5);
 pon(e,sombrilla(),-1.75,0,-.8);[[-1.2,3.7,.32],[1.5,3.2,.36],[1.4,.9,.26]].forEach(([x,y,r])=>pon(e,M.brillo3(r,'#FFFFFF'),x,y,1));
 return (l,q,d,cam)=>{k.pose({l:.6,cara:'genio',mira:[.4,.6],izq:'cadera',der:'arriba',gestoDer:'abierta'});M.camara(cam,...CM)}});
export const miniatura=()=>{M.dosMundos(mA,mB);T('FRÍO',282,480,190,{max:420});T('CALOR',812,480,190,{max:400,color:'#FFD23F'})};
