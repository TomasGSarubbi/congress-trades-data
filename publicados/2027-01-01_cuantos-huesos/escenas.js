// ¿Cuántos huesos tiene el cuerpo humano? · escenas 3D con Quique. Los tiempos salen de q (inicio de cada subtítulo).
import * as B from '/lienzo/base.js'; import * as M from '/lienzo/mundo.js';
const {c,W,H,T,tag,pie,ez,sp,pop,lerp,clamp,Easing}=B,{X,pon,mat,bola,caja,cilindro,tubo,grupo,escala}=M;
const IO=Easing.easeInOutCubic,AM='#FFD23F';
export const musica='editorial_pulse';

// ---------- piezas propias ----------
const HUESO='#FFF4DC';
// hueso de dibujo animado, acostado sobre el eje x
const hueso=(L=1.6,r=.14,k=HUESO,o={})=>{const m=o.m||mat(k,{b:.5,r:.45}),g=new X.Group();pon(g,cilindro(r,r,L,m,32),0,0,0,0,0,Math.PI/2);
 [-1,1].forEach(s=>[-1,1].forEach(t=>pon(g,bola(r*1.5,m),s*L/2,t*r*1.05,0)));return g};
// el estribo: arco de dos patas, platina abajo y cabeza arriba (la sorpresa)
const estribo=(s=1)=>{const g=new X.Group(),m=mat('#FFEFC9',{b:.7,r:.3});
 pon(g,tubo([[-.55,0,0],[-.52,.55,0],[-.32,.98,0],[0,1.15,0],[.32,.98,0],[.52,.55,0],[.55,0,0]],.1,m,50));
 pon(g,caja(1.5,.18,.5,m,.08),0,-.03,0);pon(g,cilindro(.12,.16,.32,m),0,1.3,0);pon(g,bola(.2,m,1.1,.8,1),0,1.5,0);g.scale.setScalar(s);return g};
// lupa: aro, vidrio y mango
const lupa=(s=1)=>{const g=new X.Group();pon(g,M.rosca(.42,.07,mat('#2A2F55',{b:.7})),0,0,0);pon(g,cilindro(.4,.4,.03,mat('#CFF1FF',{b:1,r:.05,a:.3})),0,0,0,Math.PI/2);
 pon(g,cilindro(.075,.09,.75,mat('#FF4D6D',{b:.5})),0,-.8,0);g.scale.setScalar(s);return g};
// regla amarilla con rayitas
const regla=(L=3)=>{const g=new X.Group();pon(g,caja(L,.5,.12,mat('#FFD23F',{b:.5}),.05),0,0,0);for(let i=0;i<=12;i++)pon(g,caja(.035,i%4?.16:.28,.02,mat('#5A3A00')),-L/2+.15+i*(L-.3)/12,.25-(i%4?.08:.14),.07);return g};
// parlante que suena
const parlante=()=>{const g=new X.Group();pon(g,caja(1,1.5,.8,mat('#2B2350',{b:.6}),.12),0,.75,0);pon(g,cilindro(.34,.34,.06,mat('#FF4D6D',{b:.8})),0,1.0,.42,Math.PI/2);pon(g,cilindro(.17,.17,.06,mat('#FF4D6D',{b:.8})),0,.38,.42,Math.PI/2);return g};

// 1 · museo de noche: Quique busca con la lupa; el hueso más chico, en negro con un «?»
const s1=M.mundo({fondo:['#1A1446','#4B3C99'],piso:'#2E2466',centro:1040,niebla:[13,32],contra:'#9F8BFF',contraluz:2},(e)=>{
 for(const [x,z,r] of [[-3.2,-2.5,.3],[3.0,-2.8,-.4],[0,-4.2,.1]]){pon(e,cilindro(.55,.6,1.6,mat('#E9E3FF',{b:.4})),x,.8,z);const h=hueso(1.2,.11);pon(e,h,x,1.75,z,0,r,.15)}
 const k=M.quique();pon(e,k.g,-1.0,0,.3);const lu=lupa(.85);e.add(lu);const es=estribo(.9);e.add(es);M.enNegro(es,true);
 return (l,q,d,cam)=>{const g=ez(l,q[3],.6,Easing.easeOutBack),bx=Math.sin(l*1.3)*.35;
  const hx=lerp(1.35,1.6,.5+.5*Math.sin(l*1.3)),hy=1.35;lu.position.set(-1.0+hx,hy+.82,1.15);lu.rotation.z=-.15+Math.sin(l*1.3)*.1;
  k.pose({l,cara:l<q[2]?'serio':l<q[3]?'sorpresa':'duda',mira:[.9,.2],giro:.35,cabeceo:-.05,izq:l<q[3]?'cadera':'menton',der:[hx,hy,.85],gestoDer:'puno'});
  es.position.set(1.05,lerp(2.05,2.2,g)+Math.sin(l*2)*.06,.4);es.rotation.set(0,Math.sin(l*1.2)*.3,Math.sin(l*1.7)*.08);es.scale.setScalar(lerp(.6,.85,g));
  M.camara(cam,[lerp(-.4,.4,l/d),2.6,lerp(10.2,9.5,l/d)],[0,1.95,0])}});

// 2 · llueven huesos: el contador llega a 206
const PILA=[];for(let i=0;i<22;i++){const a=i*2.399,r=.6+((i*.618)%1)*1.7;PILA.push([Math.cos(a)*r*1.1,.13+((i*.37)%1)*.08,.6+Math.sin(a)*r*.5,a*1.7])}
const s2=M.mundo({fondo:['#FF6A3D','#FFC46B'],piso:'#E8652E',centro:1040,area:6,contra:'#FFE3A0',contraluz:1.8},(e)=>{
 const k=M.quique();pon(e,k.g,0,0,0);const tro=hueso(1.3,.13);e.add(tro);
 PILA.forEach(([x,y,z,r])=>{if(Math.abs(x)<.9&&z<1.2)return;pon(e,hueso(.8,.08),x,y,z,0,r,0)});
 const ll=M.caida(e,18,()=>hueso(.6,.07),{area:[7,7,3],v:.45,gira:true,z:-.5});
 return (l,q,d,cam)=>{ll.mover(l);const s=ez(l,q[2]-.1,.5,Easing.easeOutBack),t=l>q[2]?Math.abs(Math.sin((l-q[2])*5))*.2*(1-ez(l,q[2]+1,.5)):0;
  const hp=[lerp(.9,1.15,s),lerp(1.4,3.05,s),lerp(1.1,.6,s)];tro.position.set(hp[0],hp[1]+.2+t,hp[2]);tro.rotation.set(0,0,lerp(.3,1.2,s)+Math.sin(l*3)*.05);
  k.pose({l,cara:l<q[1]?'duda':l<q[2]?'serio':'risa',mira:l<q[2]?[0,.8]:[.5,.9],cabeceo:-.15,izq:l<q[2]?'menton':'cadera',der:hp,gestoDer:'puno',salto:t});
  M.camara(cam,[lerp(.5,-.4,l/d),2.5,lerp(10.2,9.6,l/d)],[0,1.95,0])}});

// 3 · cuarto de bebé: Quique con gorrito y chupete, rodeado de muchos huesitos
const s3=M.mundo({fondo:['#FF8FB8','#FFE0EC'],piso:'#F5A9C6',centro:1040,area:6},(e)=>{
 const cu=new X.Group();pon(e,cu,-2.1,0,-1.6);pon(cu,caja(2.2,.15,1.2,mat('#FFFFFF',{b:.4}),.06),0,.9,0);for(let i=0;i<8;i++)pon(cu,cilindro(.05,.05,1.2,mat('#FFFFFF',{b:.4})),-1+i*2/7,1.5,.55);pon(cu,caja(2.2,.12,.12,mat('#8FD3FF',{b:.5}),.05),0,2.1,.55);
 [[-1.05,.55],[1.05,.55],[-1.05,-.55],[1.05,-.55]].forEach(([x,z])=>pon(cu,cilindro(.07,.07,2.2,mat('#8FD3FF',{b:.5})),x,1.1,z));
 const k=M.quique();pon(e,k.g,0,0,.4);const go=new X.Mesh(new X.SphereGeometry(1.06,40,20,0,Math.PI*2,0,Math.PI*.42),mat('#8FD3FF',{b:.3,r:.6}));go.castShadow=true;pon(k.cab,go,0,.02,-.08,-.35,0,0);
 pon(k.cab,M.rosca(.13,.045,mat('#FF4D8D',{b:.8})),0,-.42,1.0);pon(k.cab,cilindro(.2,.2,.05,mat('#FFD23F',{b:.8})),0,-.42,.93,Math.PI/2);
 const HS=[];for(let i=0;i<16;i++){const h=hueso(.42,.05);e.add(h);HS.push(h)}
 return (l,q,d,cam)=>{const n=ez(l,q[2]-.2,.9);HS.forEach((h,i)=>{const a=i/16*Math.PI*2+l*.45,r=1.55+(i%3)*.22,v=clamp(n*16-i+1);h.visible=v>0;h.scale.setScalar(Math.max(.01,v));h.position.set(Math.cos(a)*r,2.0+Math.sin(a*2+l)*.5+(i%2)*.4,.4+Math.sin(a)*.6);h.rotation.set(l+i,i,l*1.5+i)});
  k.pose({l,cara:l<q[2]?'feliz':'sorpresa',mira:l<q[2]?[0,0]:[Math.sin(l*2)*.8,.4],izq:l<q[2]?'pecho':'arriba',der:l<q[2]?'pecho':'arriba',gestoIzq:'abierta',gestoDer:'abierta',salto:l>q[2]?Math.abs(Math.sin((l-q[2])*5))*.15:0});
  M.camara(cam,[lerp(-.3,.4,l/d),2.6,lerp(10.6,9.8,l/d)],[0,2.05,0])}});

// 4 · taller azul: dos piezas blandas de cartílago se endurecen y se unen
const CART=mat('#7FD3FF',{b:1,r:.1,a:.78}),HU=mat(HUESO,{b:.5,r:.45});
const media=()=>{const g=new X.Group(),A=new X.Group(),Bq=new X.Group();[A,Bq].forEach((x,i)=>{g.add(x);pon(x,cilindro(.2,.2,1,i?HU:CART,32),0,0,0,0,0,Math.PI/2);[-1,1].forEach(t=>pon(x,bola(.3,i?HU:CART),-.5,t*.2,0))});return {g,A,B:Bq}};
const s4=M.mundo({fondo:['#0F4C81','#5FB0E8'],piso:'#2C6FA8',centro:1040,area:6,contra:'#BFE6FF',contraluz:2},(e)=>{
 pon(e,caja(4.4,.9,1.4,mat('#F2F6FF',{b:.5}),.12),.35,.45,1.0);pon(e,caja(4.42,.14,1.42,mat('#FFC93C'),.05),.35,.93,1.0);
 for(let i=0;i<6;i++)pon(e,caja(1.2,.8,.2,mat(i%2?'#1E5E99':'#2A73B5'),.08),-3+i*1.3,3.4+(i%2)*.5,-3.5);
 const k=M.quique();pon(e,k.g,-1.35,0,-.2);const P=[media(),media()];P.forEach((p,i)=>{e.add(p.g);p.g.rotation.y=i?Math.PI:0});const SC=1.1;
 return (l,q,d,cam)=>{const du=ez(l,q[2],.5),un=ez(l,q[3]-.1,.6,Easing.easeOutBack),bl=(1-du)*.12;
  P.forEach((p,i)=>{const s=i?1:-1,x=.5+s*lerp(1.0,.5,un);p.g.position.set(x,1.38+Math.sin(l*3+i)*.04*(1-un),1.05);p.A.visible=du<.5;p.B.visible=du>=.5;
   p.g.scale.set(SC*(1+bl*Math.sin(l*9+i)),SC*(1-bl*Math.sin(l*9+i)),SC);p.g.rotation.z=un>0&&un<1?Math.sin(l*30)*.03:0});
  const lx=.5-lerp(1.0,.5,un)-.5*1.1-.35;k.pose({l,cara:l<q[2]?'duda':l<q[3]-.1?'serio':'orgullo',mira:[.9,-.4],giro:.4,cabeceo:.15,izq:l<q[2]?[.5+Math.sin(l*4)*.1,1.4,1.0]:'cadera',der:[lx+1.5,1.38,1.05],gestoIzq:'senala',gestoDer:'abierta',cuerpo:[0,.2,-.08*un]});
  M.camara(cam,[lerp(-.3,.3,l/d),2.9,lerp(10.6,10.0,l/d)],[0,1.75,.3])}});

// 5 · parque verde: cinco placas de colores se juntan sobre la cabeza de Quique, como un casco-rompecabezas
const COL=['#FF5A6E','#FFC93C','#2EC4B6','#8E6BFF','#FF8A3D'];
const s5=M.mundo({fondo:['#1E8C4E','#A6E36B'],piso:'#3DAE5C',centro:1040,area:6,contra:'#FFF3A8',contraluz:1.6},(e)=>{
 for(const [x,z,s] of [[-3,-3,1],[3.2,-3.4,1.2],[-4.5,-5,1.3]]){pon(e,cilindro(.18,.24,1.6*s,mat('#7A4A22')),x,.8*s,z);pon(e,bola(.9*s,mat('#2E9E4F',{b:.2})),x,1.9*s,z)}
 const k=M.quique();pon(e,k.g,0,0,.3);const PL=COL.map((col,i)=>{const p=new X.Mesh(new X.SphereGeometry(1.1,32,16,i/5*Math.PI*2+.04,Math.PI*2/5-.08,.3,Math.PI*.36),mat(col,{b:.6,r:.4,doble:true}));p.castShadow=true;k.cab.add(p);p.userData.a=i/5*Math.PI*2+Math.PI/5;return p});
 return (l,q,d,cam)=>{PL.forEach((p,i)=>{const j=ez(l,q[3]-.1+i*.12,.7,Easing.easeOutBack),v=pop(l,q[2]-.2+i*.08,.4),r=lerp(1.5,0,j),a=p.userData.a;p.visible=v>0;p.scale.setScalar(Math.max(.01,v));p.position.set(Math.sin(a)*r,.2+r*.5,Math.cos(a)*r)});
  const fin=ez(l,q[3]+.8,.3);k.pose({l,cara:l<q[2]?'feliz':l<q[3]?'sorpresa':fin>0?'risa':'susto',mira:[0,.9],cabeceo:-.1,izq:l<q[3]?'abierta':'cadera',der:l<q[3]?'abierta':'cadera',gestoIzq:'abierta',gestoDer:'abierta',aplasta:l>q[3]&&l<q[3]+.9?.12:0});
  M.camara(cam,[lerp(-.6,.5,l/d),3.2,lerp(10.5,9.6,l/d)],[0,2.2,0])}});

// 6 · sala roja con un parlante: Quique escucha; el «?» sigue ahí
const s6=M.mundo({fondo:['#5C0B1E','#C73750'],piso:'#8A1B33',centro:1040,niebla:[13,32],contra:'#FFB36B',contraluz:2.2},(e)=>{
 const pa=parlante();pon(e,pa,-2.15,0,-.2,0,.45,0);const k=M.quique();pon(e,k.g,-.35,0,.3);const es=estribo(.85);e.add(es);M.enNegro(es,true);
 const ON=[0,1,2].map(i=>{const o=M.rosca(.5,.045,mat('#FFD23F',{luz:true,fuerza:.6}),Math.PI*.6);pon(e,o,-1.75,1.0,.2,0,.45,-Math.PI*.3);return o});
 return (l,q,d,cam)=>{ON.forEach((o,i)=>{const u=(l*.9+i/3)%1;o.scale.setScalar(.5+u*1.6);o.material.opacity=1-u;o.material.transparent=true;o.visible=l>q[1]-.2});
  k.pose({l,cara:l<q[1]?'duda':l<q[2]?'serio':'sorpresa',mira:l<q[2]?[1,.2]:[-.8,.1],giro:l<q[2]?.35:-.3,ladeo:l>q[1]?-.15:0,izq:l>q[1]-.2?'cabeza':'cadera',der:l<q[2]?'menton':'senala',gestoIzq:'abierta'});
  es.position.set(1.15,2.2+Math.sin(l*2)*.07,.4);es.rotation.set(0,Math.sin(l*1.2)*.3,0);es.scale.setScalar(.85*(1+.04*Math.sin(l*9)));
  M.camara(cam,[lerp(-.3,.3,l/d),2.5,lerp(10.2,9.5,l/d)],[0,1.95,0])}});

// 7 · la revelación: el estribo a color, gigante, con la regla; Quique lo mira con la lupa
const s7=M.mundo({fondo:['#FF9F1C','#FFE08A'],piso:'#F0B24A',centro:1040,area:6,fuerza:2.4,contra:'#FFF0A8',contraluz:2},(e)=>{
 pon(e,M.rayos3('#FFF7C2',.45),.9,2.6,-3);const es=estribo(1.15);e.add(es);const re=regla(2.2);pon(e,re,.95,.55,1.2);
 const k=M.quique();pon(e,k.g,-1.3,0,.1);const lu=lupa(1);e.add(lu);[[1.9,3.6,.3],[-.1,3.9,.22],[2.1,1.5,.2]].forEach(([x,y,r])=>pon(e,M.brillo3(r,'#FFFFFF'),x,y,1));
 return (l,q,d,cam)=>{const rv=l>.3;M.enNegro(es,!rv);const g=ez(l,.3,.5,Easing.easeOutBack);es.position.set(.95,1.05+Math.sin(l*2)*.05,1.0);es.rotation.set(0,Math.sin(l*1.1)*.35,0);es.scale.setScalar(lerp(1.0,1.15,g));
  re.visible=l>q[2]-.2;re.scale.setScalar(Math.max(.01,pop(l,q[2]-.2,.4)));
  lu.position.set(-.05,2.35+Math.sin(l*1.6)*.05,1.3);lu.rotation.z=-.3;
  k.pose({l,cara:!rv?'duda':l<q[2]?'sorpresa':'risa',mira:[1,-.2],giro:.4,izq:'cadera',der:[1.1,1.6,1.15],gestoDer:'puno',salto:l>q[2]&&l<q[2]+.6?Math.sin((l-q[2])/.6*Math.PI)*.2:0});
  M.camara(cam,[lerp(-.2,.4,l/d),2.5,lerp(9.8,9.2,l/d)],[.1,1.85,0])}});

// 8 · cierre: Quique y un huesito con ojos que rebota
const s8=M.mundo({fondo:['#0E7C7B','#7FE3C4'],piso:'#2BA595',centro:1130,niebla:[13,30]},(e)=>{
 const k=M.quique();pon(e,k.g,-1.0,0,0);const hc=new X.Group();pon(e,hc,1.3,1.2,.2);hc.add(hueso(1.6,.2));
 const oj=[-1,1].map(z=>{const o=grupo(bola(.2,mat('#FFFFFF',{b:.8,r:.25}),1,1.15,.5),bola(.1,mat('#22103A',{b:.7}),1,1.1,.5));o.children[1].position.set(0,0,.09);o.position.set(z*.28,.05,.2);hc.add(o);return o});
 hc.add(tubo([[-.15,-.12,.2],[0,-.2,.22],[.15,-.12,.2]],.03,mat('#22103A')));
 return (l,q,d,cam)=>{k.pose({l,cara:l<q[1]?'duda':'risa',habla:l<d-.8,mira:[.8,-.1],giro:.3,izq:l>q[2]?'saludo':'cadera',der:l<q[2]?[1.9,1.5,.35]:'abajo',gestoDer:'senala',gestoIzq:'abierta'});
  const b=Math.abs(Math.sin(l*4))*.25,s=pop(l,.1,.6);hc.scale.set(s*(1+b*.15),s*(1-b*.1),s);hc.position.y=1.2+b;hc.rotation.z=Math.sin(l*4)*.12;const pest=(l*1000%2700)<130;oj.forEach(o=>o.scale.y=pest?.12:1);
  M.camara(cam,[0,2.3,14.2],[.1,1.7,0])}});

const Q=(x,y,s,l)=>T('?',x,y,s,{p:1+.05*Math.sin(l*5),a:Math.sin(l*2.6)*.08,color:AM});
export const escenas=[
 {quieta:true,efectos:q=>[[.05,'glitch',.4],[q[2],'pop',.5],[q[3],'riser',.4]],dibujo(l,q,d){s1.pinta(l,q,d);
  if(l<q[3]-.3){T('TU HUESO MÁS CHICO',540,240,140,{p:pop(l,-.2,.8)});if(l>q[2])T('MIDE 3 MM',540,440,220,{p:pop(l,q[2]),color:AM})}
  else{T('¿CUÁNTOS HUESOS',540,240,150,{p:pop(l,q[3]-.3,.7)});T('TIENES?',540,440,240,{p:pop(l,q[3]-.18),color:AM})}
  const g=ez(l,q[3],.6,Easing.easeOutBack),[x,y]=s1.xy([1.05,lerp(2.05,2.2,g)+.55,.4]);Q(x,y,lerp(170,260,g),l)}},
 {quieta:true,entra:'circulo',colorEntra:'#7A2A0A',efectos:q=>[[q[2]-.1,'stamp',.6],[q[2],'data_tick',.5],[q[2]+.6,'chime',.4]],dibujo(l,q,d){s2.pinta(l,q,d);
  if(l<q[2]-.1){T('¿CUÁNTOS HUESOS',540,240,150,{p:1});T('TIENE EL CUERPO?',540,440,170,{p:pop(l,0,.8),color:AM})}
  else{const n=Math.round(206*ez(l,q[2]-.1,.9));T('UN ADULTO',540,240,170,{p:pop(l,q[2]-.1,.7)});T(n+' HUESOS',540,450,220,{p:1,color:AM})}
  pie('Fuente: Cleveland Clinic',1515)}},
 {quieta:true,entra:'barrido',colorEntra:'#B0305E',efectos:q=>[[q[2]-.2,'riser',.35],[q[2],'pop',.6]],dibujo(l,q,d){s3.pinta(l,q,d);
  T('UN BEBÉ NACE CON',540,240,150,{p:pop(l,0,.7)});if(l>q[1])T(l<q[2]?'MÁS HUESOS...':'¡HASTA 300!',540,450,l<q[2]?190:240,{p:pop(l,l<q[2]?q[1]:q[2]),color:AM});
  pie('Cleveland Clinic: entre 275 y 300 al nacer',1515)}},
 {quieta:true,entra:'telon',colorEntra:'#0A3358',efectos:q=>[[q[2],'click',.5],[q[3]+.1,'stamp',.6],[q[3]+.2,'chime',.4]],dibujo(l,q,d){s4.pinta(l,q,d);
  if(l<q[2]){T('PRIMERO:',540,240,150,{p:pop(l,0,.7)});T('CARTÍLAGO',540,440,220,{p:pop(l,q[1]-.1),color:'#8FE0FF'})}
  else if(l<q[3]-.1){T('AL CRECER',540,240,160,{p:pop(l,q[2],.7)});T('SE ENDURECEN',540,440,190,{p:pop(l,q[2]+.1),color:AM})}
  else{T('Y SE',540,240,170,{p:pop(l,q[3]-.1,.7)});T('¡UNEN!',540,480,240,{p:pop(l,q[3]),color:AM})}
  pie('Fuente: Cleveland Clinic',1515)}},
 {quieta:true,entra:'destello',efectos:q=>[[q[2]-.2,'pop',.4],[q[3],'whoosh',.5],[q[3]+.7,'stamp',.5]],dibujo(l,q,d){s5.pinta(l,q,d);
  T('EL CRÁNEO DEL BEBÉ',540,240,140,{p:pop(l,0,.7)});if(l>q[2]-.2)T(l<q[3]?'5 HUESOS':'SE VAN JUNTANDO',540,440,l<q[3]?240:170,{p:pop(l,l<q[3]?q[2]-.2:q[3]),color:AM});
  pie('Fuente: Cleveland Clinic',1515)}},
 {quieta:true,entra:'circulo',colorEntra:'#3A0612',efectos:q=>[[.05,'whoosh',.4],[q[1],'radar_ping',.5],[q[2],'marker',.5]],dibujo(l,q,d){s6.pinta(l,q,d);
  if(l<q[1]){T('¿Y EL MÁS',540,240,170,{p:pop(l,0,.7)});T('CHICO?',540,480,230,{p:pop(l,.15),color:AM})}
  else{T('PISTA:',540,240,170,{p:pop(l,q[1],.7)});if(l>q[2])T('LO USAS PARA OÍR',540,440,170,{p:pop(l,q[2]),color:AM})}
  const [x,y]=s6.xy([1.15,2.9,.4]);Q(x,y,250,l)}},
 {quieta:true,entra:'corte',efectos:q=>[[.25,'sub_drop',.6],[.3,'shutter',.5],[q[2]-.2,'pop',.5]],dibujo(l,q,d){s7.pinta(l,q,d);
  if(l<.3){const [x,y]=s7.xy([.95,1.75,1.0]);Q(x,y,300,l)}else if(l<.45){c.fillStyle=`rgba(255,255,255,${.9*(1-(l-.3)/.15)})`;c.fillRect(0,0,W,H)}
  if(l<q[2]-.2){T('EL ESTRIBO',540,240,190,{p:pop(l,.3,.7)});if(l>q[1])T('DENTRO DEL OÍDO',540,440,170,{p:pop(l,q[1]),color:'#7A1FD1'})}
  else{T('EL ESTRIBO',540,240,190,{p:1});T('MIDE 3 MM',540,440,230,{p:pop(l,q[2]-.2),color:'#7A1FD1'})}
  pie('Fuente: Live Science (2,6 a 3,4 mm). Dibujo agrandado',1515)}},
 {quieta:true,entra:'circulo',colorEntra:'#064A49',efectos:q=>[[.05,'whoosh',.4],[q[1],'pop',.5],[q[2],'pop',.5]],dibujo(l,q,d){s8.pinta(l,q,d)}}
];

// miniatura: antes y después — SUELTOS (huesitos desparramados) / UNIDOS (un hueso entero y brillante)
const CM=[[0,2.5,12.6],[0,1.95,0]];
const mA=M.mundo({fondo:['#5E5A66','#9A8F86'],piso:'#766C66',centro:1130,area:6,vineta:.5,fuerza:1.6},e=>{const k=M.quiqueDesastre();pon(e,k.g,0,0,0);
 const gr=mat('#C9BBA2',{b:.2,r:.7});[[-1.3,.12,1.4,.4],[-.5,.1,1.9,-.9],[.7,.12,1.6,1.2],[1.4,.1,1.1,-.3],[.1,.1,2.2,.2],[-1.6,.1,.6,1.0]].forEach(([x,y,z,r])=>pon(e,hueso(.55,.07,'',{m:gr}),x,y,z,0,r,0));
 [[-1.1,1.9,1.3,.6],[1.15,2.6,1.2,-.8],[.9,1.4,1.5,1.9]].forEach(([x,y,z,r])=>pon(e,hueso(.5,.07,'',{m:gr}),x,y,z,r,r,r));pon(e,M.nube('#4B4452',.9),-1.5,3.5,-.5);
 return (l,q,d,cam)=>{k.pose({l:.6,cara:'susto',mira:[.2,-.6],giro:.1,cabeceo:.1,izq:'abierta',der:'abierta',gestoIzq:'abierta',gestoDer:'abierta',cuerpo:[0,0,.1]});M.camara(cam,...CM)}});
const mB=M.mundo({fondo:['#00A6D6','#7BF0E0'],piso:'#FFD98A',centro:1130,area:6,vineta:.35,fuerza:2.3,contra:'#FFF0A8',contraluz:2.2},e=>{pon(e,M.rayos3('#FFF07A',.6),0,2.6,-3);const k=M.quiqueJoya();pon(e,k.g,0,0,0);
 const h=hueso(1.5,.16,'#FFFFFF');pon(e,h,.05,3.55,1.0,0,0,.25);[[-1.3,3.9,.32],[1.35,3.2,.4],[1.4,1.0,.26]].forEach(([x,y,r])=>pon(e,M.brillo3(r,'#FFFFFF'),x,y,1));
 return (l,q,d,cam)=>{k.pose({l:.6,cara:'genio',mira:[0,.7],izq:[-.75,3.45,1.0],der:[.85,3.7,1.0],gestoIzq:'puno',gestoDer:'puno'});M.camara(cam,...CM)}});
export const miniatura=()=>{M.dosMundos(mA,mB);T('SUELTOS',282,480,165,{max:420});T('UNIDOS',812,480,170,{max:400,color:AM})};
