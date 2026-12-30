// ¿Por qué se arrugan los dedos en el agua? · escenas 3D con Quique. Los tiempos salen de q (inicio de cada subtítulo).
import * as B from '/lienzo/base.js'; import * as M from '/lienzo/mundo.js';
const {c,W,H,T,tag,pie,ez,sp,pop,lerp,clamp,Easing}=B,{X,pon,mat,bola,caja,cilindro,tubo,grupo,escala}=M;
const IO=Easing.easeInOutCubic;
export const musica='bento_warm';
// baño: pared de azulejos, piso y espuma
const bano=(e,k1,k2)=>{pon(e,M.azulejos(k1,k2),0,5,-3.2)};
const ESP=[];for(let i=0;i<46;i++){const a=i*2.399,r=.5+((i*.618)%1)*1.35;ESP.push([Math.cos(a)*r*1.05,1.42+((i*.37)%1)*.12,Math.sin(a)*r*.66,.13+((i*.73)%1)*.17])}
// 1 · en la bañera, con la mano arrugada; la rueda, en negro
const s1=M.mundo({fondo:['#2FB7C9','#8BE4E0'],piso:'#F7D9A8',centro:1040,area:6},(e)=>{
 bano(e,'#46C5D3','#E9FBFA');const b=M.banera();pon(e,b,-.35,0,0);const k=M.quique();pon(e,k.g,-.35,.55,-.1);k.g.userData.y=.55;pon(e,M.espuma(ESP.filter(p=>p[2]>.25||Math.abs(p[0])>.95)),-.35,0,0);
 const p=M.patito(.95);e.add(p);const m=M.mano();e.add(m);m.userData.gesto('abierta');m.userData.arruga(1);m.scale.setScalar(1.55);const r=M.rueda(.78,.62);e.add(r);M.enNegro(r,true);
 return (l,q,d,cam)=>{const g=ez(l,q[3],.6,Easing.easeOutBack);k.pose({l,cara:l<q[2]?'susto':l<q[3]?'duda':'sorpresa',mira:l<q[2]?[-1,-.1]:l<q[3]?[0,.2]:[1,-.3],giro:l<q[2]?-.35:lerp(0,.4,ez(l,q[3],.3)),izq:'pecho',der:l<q[3]?'cabeza':'menton',sinPies:true});
  p.position.set(1.05+Math.sin(l*1.1)*.1,1.5+Math.sin(l*2.4)*.03,.65);p.rotation.set(Math.sin(l*2)*.06,-2.6+Math.sin(l)*.2,Math.sin(l*2.4)*.06);
  const s=lerp(1,.82,ez(l,q[3],.5));m.position.set(-1.2,1.75+Math.sin(l*2)*.04,2.1);m.scale.setScalar(1.5*s);m.rotation.set(-.08,.25+Math.sin(l*1.6)*.22,.12);
  r.position.set(lerp(1.3,1.0,g),lerp(1.2,1.75,g),lerp(1.9,2.2,g));r.rotation.set(0,-.75,Math.sin(l*2.2)*.09);r.rotateX(l*.8);r.scale.setScalar(lerp(.85,1.3,g));
  M.camara(cam,[lerp(-.5,.35,l/d),lerp(2.7,2.5,l/d),lerp(10.2,9.4,l/d)],[0,1.75,0])}});
// 2 · sala de mando: aprieta el botón y la orden viaja por el cable
const s2=M.mundo({fondo:['#2A1166','#7B3BE0'],piso:'#4A22A8',centro:1030,niebla:[14,34],contra:'#FF7BD5',contraluz:2.4},(e)=>{
 const k=M.quique({});pon(e,k.g,-1.05,0,.1);const mesa=pon(e,caja(1.5,.95,1,mat('#F3EDFF',{b:.8}),.16),.35,.48,.75);pon(e,caja(1.52,.16,1.02,mat('#FFC93C'),.07),.35,.2,.75);
 const bt=pon(e,cilindro(.34,.36,.2,mat('#FF2D4F',{b:1,r:.2,luz:true,fuerza:.35})),.35,1.04,.8);pon(e,cilindro(.43,.45,.1,mat('#2B2350',{b:.6})),.35,.98,.8);
 const C=[[1.1,.5,.7],[1.5,.12,1],[1.95,.12,.4],[1.75,.5,-.3],[1.62,1,-.5]];pon(e,tubo(C,.085,mat('#FFC93C',{b:.7}),60));const cu=new X.CatmullRomCurve3(C.map(p=>new X.Vector3(...p)));
 const m=M.mano();pon(e,m,1.62,1.0,-.45);m.scale.setScalar(1.9);pon(e,cilindro(.42,.5,.5,mat('#6C4BE8',{b:.1,r:.8})),1.62,.85,-.5);
 const ch=[0,1,2].map(i=>pon(e,bola(.17-.035*i,mat('#FFF38A',{luz:'#FFE12E',fuerza:1.6}))));
 for(let i=0;i<9;i++){const z=pon(e,caja(.9,.9,.2,mat(i%2?'#3A1A8C':'#5A2CC4'),.1),-3.2+(i%5)*1.6,3.1+Math.floor(i/5)*1.3+(i%2)*.2,-3.4);z.rotation.z=(i%3-1)*.08}
 return (l,q,d,cam)=>{const a=q[2]+.25,ap=ez(l,a-.35,.3,Easing.easeInCubic),su=ez(l,a+.25,.4),mano=[lerp(1.0,1.38,ap),lerp(2.55,1.2,ap)+su*.0,lerp(.6,.78,ap)];bt.position.y=1.04-.1*(l>a?1-ez(l,a+.5,.3):0);
  k.pose({l,cara:l<q[2]-.2?'duda':l<q[3]?'enojo':'risa',mira:l<q[2]-.2?[.8,.5]:[.7,-.5],giro:l<q[2]-.2?.35:.3,izq:l<q[2]-.2?'menton':'cadera',der:l<q[2]-.4?[1.02,.8,.3]:mano,gestoDer:'puno',cuerpo:[0,.25,-.1*ap],salto:l<a?ez(l,a-.5,.25)*(1-ap)*.25:0});
  const u=clamp((l-a)/.55);ch.forEach((b,i)=>{const v=clamp(u-i*.06);b.visible=u>0&&u<1;b.position.copy(cu.getPoint(v))});const w=ez(l,a+.5,.7);m.userData.arruga(w);m.userData.gesto('abierta');m.rotation.set(0,-.2+Math.sin(l*1.5)*.08,(l>a+.45&&l<a+1.1?Math.sin(l*48)*.05:0));m.scale.setScalar(1.9*(1+.12*Math.sin(clamp((l-a-.45)/.5)*Math.PI)));
  const z=ez(l,a+.2,.7,IO);M.camara(cam,M.entre([-.6,2.7,10],[.75,2.5,9],z),M.entre([.1,1.7,0],[.45,1.75,0],z))}});
// 3 · un trozo de piel por dentro: los vasos se achican, el techo baja y se pliega (con Quique parado arriba)
const s3=M.mundo({fondo:['#7A0F3C','#FF6A5E'],piso:'#B3244C',centro:1040,niebla:[15,34],contra:'#FFD08A',contraluz:1.8},(e)=>{
 const AN=3.7,PR=1.9,G=new X.Group();pon(e,G,0,0,0);pon(G,caja(AN,.62,PR,mat('#F0527A',{b:.3}),.12),0,.31,0);pon(G,caja(AN-.1,1.7,.16,mat('#8C1240',{b:.1,r:.9}),.05),0,1.2,-PR/2+.1);
 const vaso=mat('#D4002F',{b:.7,r:.3}),vaso2=mat('#FF2B55',{b:.7,r:.3}),VS=[];for(let i=0;i<5;i++){const x=-1.42+i*.71,z=.42-(i%2)*.5;VS.push([[x-.3,.5,z],[x-.3,1.0,z],[x-.2,1.5,z],[x,1.68,z],[x+.2,1.5,z],[x+.3,1.0,z],[x+.3,.5,z]])}
 const vs=VS.map((P,i)=>{const t=tubo(P,.17,i%2?vaso2:vaso,60);G.add(t);return t});
 const ge=new X.BoxGeometry(AN,.42,PR,130,3,46),b0=ge.attributes.position.array.slice(),pi=new X.Mesh(ge,mat(M.PIEL,{b:.35,r:.5}));pi.castShadow=pi.receiveShadow=true;pon(G,pi,0,2.1,0);
 const k=M.quique();e.add(k.g);k.g.scale.setScalar(.62);let ult=-1;const gl=M.caida(e,14,i=>bola(.05+.02*(i%3),mat('#8FE0FF',{b:1,r:.1}),1,1.3,1),{area:[6,6,3],v:.35});
 return (l,q,d,cam)=>{const a=ez(l,q[3]-.05,.9,IO),w=ez(l,q[5]-.1,.9,Easing.easeOutBack),gr=lerp(.18,.065,a)*(1+(1-a)*.07*Math.sin(l*9)),baja=lerp(0,.34,a);gl.mover(l);
  const kk=Math.round(gr*500+baja*300);if(kk!==ult){ult=kk;vs.forEach((t,i)=>{t.geometry.dispose();t.geometry=new X.TubeGeometry(new X.CatmullRomCurve3(VS[i].map(([x,y,z])=>new X.Vector3(x,.5+(y-.5)*(1-baja*.32),z))),50,gr,12)})}
  const alt=(x,z)=>.2*w*Math.sin(x*6.2+Math.sin(z*2.3)*.9)*(.8+.2*Math.sin(x*2.1+1)),P=ge.attributes.position;for(let i=0;i<P.count;i++)P.setY(i,b0[i*3+1]+alt(b0[i*3],b0[i*3+2]));P.needsUpdate=true;ge.computeVertexNormals();pi.position.y=2.1-baja*1.05;
  const kx=.3;k.g.userData.y=pi.position.y+.2+alt(kx,.1);k.g.position.set(kx,0,.1);const tem=l>q[3]&&l<q[3]+1?Math.sin(l*40)*.04:0;
  k.pose({l,cara:l<q[2]?'duda':l<q[3]?'sorpresa':l<q[5]?'susto':'risa',mira:[-.2,l<q[4]?-.9:-.4],cabeceo:l<q[4]?.22:.08,izq:l<q[3]?'cadera':l<q[5]?'abierta':'arriba',der:l<q[3]?'menton':l<q[5]?'abierta':'arriba',ladeo:tem*2,cuerpo:[0,0,tem+(l>q[3]&&l<q[6]?Math.sin(l*7)*.09:0)]});
  G.rotation.y=-.16+Math.sin(l*.6)*.1;const z=ez(l,q[2]-.2,.8,IO);M.camara(cam,M.entre([-1.2,3.9,10.6],[.4,2.8,10],z),M.entre([0,2.2,0],[0,1.95,0],z))}});
// 4 · el jabón que se escapa
const s4=M.mundo({fondo:['#FF9F45','#FFD27A'],piso:'#F07C3A',centro:1040},(e)=>{
 bano(e,'#FFB765','#FFE9C2');const k=M.quique();pon(e,k.g,0,0,0);const j=M.jabon();e.add(j);const ch=M.espuma([[-1.7,.1,1,.2],[-1.4,.08,1.3,.13],[1.6,.1,.9,.24],[1.95,.1,1.2,.15],[1.3,.07,1.5,.1],[-2,.08,.6,.12]]);e.add(ch);const pa=M.patito(.9);pon(e,pa,1.9,.2,-1);
 return (l,q,d,cam)=>{const t0=q[1]-.1,ci=.78,n=Math.max(0,l-t0),v=n%ci/ci,i=Math.floor(n/ci),agarra=l>t0,al=agarra?Math.sin(v*Math.PI)*1.55:0,lad=i%2?1:-1,x0=agarra?lerp(-lad*.42*(i>0?1:0),lad*.42,v):0;
  j.position.set(x0,1.5+al,1.35);j.rotation.set(agarra?v*7+.2:.25,l*.8,agarra?v*4*lad:Math.sin(l*2)*.1);
  const hy=1.42+Math.max(0,.35-v)*1.2*(agarra?1:0),ap=agarra?.34+.35*Math.sin(v*Math.PI):.46;
  k.pose({l,cara:!agarra?'duda':v<.25?'susto':l>q[3]?'enojo':'sorpresa',mira:[agarra?x0*1.2:0,agarra?-.2+al*.7:-.6],cabeceo:agarra?.12-al*.24:.14,giro:x0*.3,izq:[x0-ap,hy,1.3],der:[x0+ap,hy,1.3],gestoIzq:'pinza',gestoDer:'pinza',cuerpo:[0,0,-x0*.16],salto:agarra&&v>.1&&v<.6?Math.sin((v-.1)*2*Math.PI)*.12:0,aplasta:agarra&&v<.12?.25:0});pa.rotation.set(0,-2.4,Math.sin(l*9)*.06);
  M.camara(cam,[lerp(-.7,.7,l/d),2.5,lerp(10.2,9.3,l/d)],[0,2.0,0])}});
// 5a · con arrugas no se escapa   5b · la rueda en la lluvia
const s5a=M.mundo({fondo:['#0F8F6B','#7BE08A'],piso:'#2FB56F',centro:1040,niebla:[14,32]},(e)=>{
 const k=M.quique();pon(e,k.g,0,0,0);k.manos.forEach(m=>{m.userData.arruga(1)});const j=M.jabon();e.add(j);const ray=new X.Group();for(let i=0;i<14;i++){const p=new X.Mesh(new X.CircleGeometry(9,3,0,.2),M.plano('#C8FFB8',{a:.22}));p.rotation.z=i/14*Math.PI*2;ray.add(p)}pon(e,ray,0,2.6,-3);
 const got=M.caida(e,16,i=>bola(.05+.03*(i%3),mat('#8FE6FF',{b:1,r:.1}),1,1.3,1),{area:[5,5,2],v:.7});
 return (l,q,d,cam)=>{const s=ez(l,q[1]-.1,.4,Easing.easeOutBack),y=lerp(1.45,3.65,s);j.position.set(0,y+.02,lerp(1.4,.75,s));j.rotation.set(.35+Math.sin(l*3)*.05,Math.sin(l*2)*.15,0);const h=lerp(.44,.6,s);
  k.pose({l,cara:l<q[1]-.1?'serio':'risa',mira:[0,.7],cabeceo:-.08*s,izq:[-h,y-.08,lerp(1.35,.8,s)],der:[h,y-.08,lerp(1.35,.8,s)],gestoIzq:'pinza',gestoDer:'pinza',salto:s>.9?Math.abs(Math.sin((l-q[1])*6))*.16:0});j.position.y+=k.g.position.y;ray.rotation.z=l*.3;got.mover(l);
  M.camara(cam,[Math.sin(l*.7)*.7,2.4,10.6],[0,2.25,0])}});
const s5b=M.mundo({fondo:['#1B2A5C','#4C6FB8'],piso:'#3A4470',centro:1040,niebla:[11,30],luz:'#DDE8FF',fuerza:2.7,contra:'#FFC46B',contraluz:2.6},(e)=>{
 const r=M.rueda(1.25,1.15);e.add(r);const m=M.mano();e.add(m);m.userData.gesto('abierta');m.userData.arruga(1);m.scale.setScalar(2.05);const k=M.quique();pon(e,k.g,-.2,.0,-1.3);
 const ag=pon(e,new X.Mesh(new X.CircleGeometry(3.6,50),mat('#6FA0E8',{b:1,r:.08,env:.9})),0,.012,.6);ag.rotation.x=-Math.PI/2;ag.receiveShadow=true;
 const ll=M.caida(e,70,()=>caja(.02,.42,.02,mat('#BFE0FF',{luz:true,fuerza:.5}),.009),{area:[8,8,7],v:1.7,vx:-.5});const sal=[];for(let i=0;i<34;i++)sal.push(pon(e,bola(.05+(i%4)*.022,mat('#D7F0FF',{b:1,r:.1}))));
 for(let i=0;i<7;i++){const h=2+((i*37)%5)*.8;pon(e,caja(1.5,h,1,mat(i%2?'#2A3A78':'#344891'),.08),-5.2+i*1.75,h/2,-6);for(let a=0;a<6;a++)if((a+i)%3)pon(e,caja(.26,.3,.05,mat('#FFD977',{luz:true,fuerza:.7}),.03),-5.5+i*1.75+(a%2)*.6,.8+Math.floor(a/2)*.65,-5.48)}
 return (l,q,d,cam)=>{const t=l-q[4],rev=t>.38;M.enNegro(r,!rev);const gi=Math.max(0,t-.38);r.position.set(1.15,1.25,.7);r.rotation.set(0,-.62,0);r.children.forEach(x=>0);r.rotateX(gi*3.2);r.scale.setScalar(rev?lerp(1.22,1,ez(t,.38,.35)):1+.04*Math.sin(l*18));
  m.position.set(-1.35,.35+Math.sin(l*2)*.05,1.0);m.rotation.set(-.05,.28+Math.sin(l*1.8)*.12,.08);k.pose({l,cara:rev?'sorpresa':'duda',mira:[rev?.6:0,-.1],giro:.15,izq:'cabeza',der:'cabeza'});ll.mover(l);
  sal.forEach((g,i)=>{const u=(l*1.6+i*.618)%1,a=1.9+((i*.37)%1)*1.0,s=i%2?1:-1;g.visible=rev;g.position.set(1.02+s*(.5+u*1.5)*((i*.53)%1+.35),.1+Math.sin(u*Math.PI)*.75*((i*.29)%1+.3),1.4+u*.9*Math.sin(a))});
  M.camara(cam,M.entre([.5,1.7,8.2],[-.2,2.5,9.8],ez(l,q[4]+.3,.7,IO)),[0,1.55,0])}});
// 6 · cierre: Quique y la pasa
const s6=M.mundo({fondo:['#4B1FA8','#FF6FA8'],piso:'#E0559A',centro:1130,niebla:[13,30]},(e)=>{
 const k=M.quique();pon(e,k.g,-.95,0,0);const g=new X.SphereGeometry(1.02,90,70),P=g.attributes.position;for(let i=0;i<P.count;i++){const v=new X.Vector3().fromBufferAttribute(P,i),n=v.clone().normalize(),o=Math.sin(n.y*13+Math.sin(n.x*4+1)*1.9+Math.sin(n.z*5)*1.4),h=1-.1*Math.pow(.5+.5*o,2)-.05*Math.sin(n.x*7+n.y*3);v.multiplyScalar(h);P.setXYZ(i,v.x*1.0,v.y*1.12,v.z*.95)}g.computeVertexNormals();
 const pa=new X.Group(),cu=new X.Mesh(g,mat('#6B2A86',{b:.5,r:.45}));cu.castShadow=cu.receiveShadow=true;pa.add(cu);const oj=[-1,1].map(z=>{const o=grupo(bola(.23,mat('#FFFFFF',{b:.8,r:.25}),1,1.15,.5),bola(.11,mat('#22103A',{b:.7}),1,1.1,.5),bola(.035,M.plano('#FFFFFF')));o.children[1].position.set(-.05,0,.1);o.children[2].position.set(0,.06,.17);o.position.set(z*.3,.24,.86);pa.add(o);return o});
 const bo=tubo([[-.2,-.2,.93],[-.08,-.3,.96],[.08,-.3,.96],[.2,-.2,.93]],.035,mat('#22103A'));pa.add(bo);pon(e,pa,1.28,1.15,.2);
 for(const z of [-1,1]){const p=bola(.2,mat('#4A1A63'),1.1,.7,1.3);pon(e,p,1.28+z*.38,.13,.3)}
 return (l,q,d,cam)=>{k.pose({l,cara:l<q[1]?'feliz':l<q[1]+1.3?'asco':'risa',habla:l<d-.8,mira:l>q[1]&&l<q[1]+1.3?[1,-.1]:[0,0],giro:l>q[1]&&l<q[1]+1.3?.45:.08,izq:l>q[2]?'saludo':'cadera',der:l>q[1]&&l<q[2]?[1.12,1.5,.35]:'abajo',gestoDer:'senala',giroIzq:l>q[2]?[0,0,.25+Math.sin(l*9)*.3]:null,gestoIzq:'abierta'});
  const s=pop(l,.1,.6),b=Math.abs(Math.sin(l*4))*.1;pa.scale.set(s*(1+.04-b*.4),s*(.96+b*.4),s);pa.position.y=1.12+b;pa.rotation.z=Math.sin(l*4)*.05;pa.rotation.y=-.12+Math.sin(l*2)*.1;const pest=(l*1000%2900)<130;oj.forEach(o=>o.scale.y=pest?.12:1);
  M.camara(cam,[0,2.3,14.2],[.1,1.7,0])}});
export const escenas=[
 {quieta:true,efectos:q=>[[.05,'glitch',.4],[q[2],'pop',.4],[q[3],'riser',.4],[q[3]+.35,'stamp',.5]],dibujo(l,q,d){s1.pinta(l,q,d);
  if(l<q[2]){T('ESTO NO LO HACE',540,240,150,{p:pop(l,-.2,.8)});T('EL AGUA',540,440,240,{p:l<q[1]?.92:pop(l,q[1],.8),color:'#FFD23F'})}else if(l<q[3]){T('LO HACE',540,240,150,{p:pop(l,q[2],.7)});T('TU CUERPO',540,440,240,{p:pop(l,q[2]+.12),color:'#FFD23F'})}
  else{T('Y SE PARECE',540,240,170,{p:pop(l,q[3],.7)});T('A ESTO...',540,440,220,{p:pop(l,q[3]+.12),color:'#FFD23F'})}
  const g=ez(l,q[3],.6,Easing.easeOutBack),[x,y]=s1.xy([lerp(1.3,1.0,g),lerp(1.2,1.75,g),lerp(1.9,2.2,g)]);T('?',x,y,lerp(170,330,g),{p:1+.05*Math.sin(l*5),a:Math.sin(l*2.6)*.08,color:'#FFD23F'})}},
 {quieta:true,entra:'circulo',colorEntra:'#2A1166',efectos:q=>[[q[2]+.25,'stamp',.6],[q[2]+.35,'data_tick',.5],[q[2]+.8,'chime',.5]],dibujo(l,q,d){s2.pinta(l,q,d);
  if(l<q[2]){T('¿POR QUÉ SE ARRUGAN',540,240,140,{p:pop(l,0,.7)});T('LOS DEDOS?',540,440,230,{p:pop(l,.12),color:'#FFD23F'})}else{T('TUS NERVIOS',540,240,180,{p:pop(l,q[2],.7)});T('DAN LA ORDEN',540,440,190,{p:pop(l,q[3]),color:'#FFD23F'})}
  pie('Fuente: Nature News, 2013',1515)}},
 {quieta:true,entra:'barrido',colorEntra:'#5A0A24',efectos:q=>[[q[1],'pop',.4],[q[3],'sub_drop',.5],[q[5],'paper_flip',.6],[q[6],'stamp',.4]],dibujo(l,q,d){s3.pinta(l,q,d);
  if(l<q[2])T('TU PIEL POR DENTRO',540,300,150,{p:pop(l,.05,.7)});else if(l<q[4]){T('LOS VASOS',540,240,170,{p:pop(l,q[2],.7)});T('SE ACHICAN',540,440,220,{p:pop(l,q[3]),color:'#FFD23F'})}else{T('LA PIEL SOBRA...',540,240,160,{p:pop(l,q[4],.7)});T('¡Y SE PLIEGA!',540,440,210,{p:pop(l,q[6]-.1),color:'#FFD23F'})}
  pie('Fuentes: Nature News y The Scientist',1515)}},
 {quieta:true,entra:'telon',colorEntra:'#7A2E08',efectos:q=>[[q[1]-.05,'pop',.6],[q[1]+.73,'pop',.6],[q[1]+1.51,'pop',.6],[q[1]+2.29,'pop',.6]],dibujo(l,q,d){s4.pinta(l,q,d);
  if(l<q[1]-.1)T('¿Y PARA QUÉ SIRVE?',540,330,170,{p:pop(l,0,.7)});else{T('CON DEDOS LISOS',540,240,160,{p:pop(l,q[1]-.1,.7)});T('SE ESCAPA',540,440,230,{p:pop(l,q[2]),color:'#FFD23F'})}}},
 {quieta:true,entra:'destello',efectos:q=>[[q[1]-.1,'chime',.6],[q[4]-.25,'riser',.35],[q[4]+.38,'sub_drop',.6],[q[4]+.4,'shutter',.5]],dibujo(l,q,d){
  if(l<q[4]){s5a.pinta(l,q,d);T('CON ARRUGAS',540,240,190,{p:pop(l,0,.7)});if(l>q[2])T('MÁS RÁPIDO',540,465,205,{p:pop(l,q[2]),color:'#FFD23F'});pie('Nature News, 2013. Otro estudio, de 2014, no lo confirmó',1515)}
  else{s5b.pinta(l,q,d);const t=l-q[4];if(t<.38){const [x,y]=s5b.xy([1.15,1.25,.9]);T('?',x,y,380,{color:'#FFD23F'})}else if(t<.52){c.fillStyle=`rgba(255,255,255,${.85*(1-(t-.38)/.14)})`;c.fillRect(0,0,W,H)}T('COMO LAS RUEDAS',540,240,160,{p:pop(l,q[4],.7)});if(l>q[5])T('EN LA LLUVIA',540,440,210,{p:pop(l,q[5]),color:'#FFD23F'});pie('Es la explicación más citada; todavía se discute',1515)}}},
 {quieta:true,entra:'circulo',colorEntra:'#2A1166',efectos:q=>[[.05,'whoosh',.4],[q[1],'pop',.5],[q[2],'pop',.5]],dibujo(l,q,d){s6.pinta(l,q,d)}}
];

// miniatura: antes y después (filmar.py miniatura)
const CM=[[0,2.5,12.6],[0,1.95,0]];
const mA=M.mundo({fondo:['#6B5A52','#A88D78'],piso:'#7D6A5E',centro:1130,area:6,vineta:.5,fuerza:1.6},e=>{pon(e,M.azulejos('#8A7768','#5E5048'),0,5,-3.2);const k=M.quiqueDesastre();pon(e,k.g,0,0,0);const j=M.jabon('#C86A92');pon(e,j,.1,.72,2.0,.6,.3,-.6);pon(e,M.espuma([[-1.2,.1,1,.26],[-.8,.08,1.4,.16],[1.1,.1,1,.3],[.7,.08,1.5,.18]],'#D8CFC4'),0,0,0);
 return (l,q,d,cam)=>{k.pose({l:.6,cara:'susto',mira:[.1,-1],giro:.1,cabeceo:.1,izq:[-.95,1.55,1.3],der:[1.0,1.5,1.3],gestoIzq:'abierta',gestoDer:'abierta',cuerpo:[0,0,.1]});M.camara(cam,...CM)}});
const mB=M.mundo({fondo:['#00A6D6','#7BF0E0'],piso:'#FFD98A',centro:1130,area:6,vineta:.35,fuerza:2.3,contra:'#FFF0A8',contraluz:2.2},e=>{pon(e,M.rayos3('#FFF07A',.6),0,2.6,-3);const k=M.quiqueJoya();pon(e,k.g,0,0,0);k.manos.forEach(m=>m.userData.arruga(1));const j=M.jabon('#FF4F9E');pon(e,j,0,2.0,1.75,.45,0,0);j.scale.setScalar(1);[[-1.2,3.7,.32],[1.25,3.4,.4],[1.35,.9,.26]].forEach(([x,y,r])=>pon(e,M.brillo3(r,'#FFFFFF'),x,y,1));
 return (l,q,d,cam)=>{k.pose({l:.6,cara:'genio',mira:[0,.1],izq:[-.62,1.12,1.25],der:[1.12,2.5,1.0],gestoIzq:'pinza',gestoDer:'abierta',manoDer:1.7});j.position.set(-.1,1.12,1.6);M.camara(cam,...CM)}});
export const miniatura=()=>{M.dosMundos(mA,mB);T('RESBALA',282,480,170,{max:420});T('AGARRA',812,480,170,{max:400,color:'#FFD23F'})};
