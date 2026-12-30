// Mundo 3D de Pregunta Clave: escenarios de plastilina con luz, sombras y cámara, y a Quique, el personaje del canal.
// Se usa desde escenas.js (README, sección 1b):   const m=M.mundo({fondo:['#FFB45C','#FF7A4A']},e=>{ …armar… return (l,q,d)=>{ …mover… }});
//   y en dibujo(l,q,d):  m.pinta(l,q,d);   después, los textos de base.js encima.
// Unidades: Quique mide unos 3 de alto y pisa en y=0. x crece a la derecha, z hacia la cámara.
import * as X from './motor/three/three.min.js';
import {c,W,H,ez,sp,clamp,lerp,Easing} from './base.js';
export {X};
const V=(x,y,z)=>new X.Vector3(x,y,z),TAU=Math.PI*2;
// ---- motor: un solo dibujante para todas las escenas ----
const R=new X.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});
R.setPixelRatio(1);R.setSize(W,H,false);R.shadowMap.enabled=true;R.shadowMap.type=X.PCFShadowMap;R.toneMapping=X.NeutralToneMapping;R.toneMappingExposure=1;R.outputColorSpace=X.SRGBColorSpace;R.setClearColor(0,0);
globalThis.CALIDAD=n=>R.setSize(W*n,H*n,false);   // la miniatura sale al doble
const ENT=new X.PMREMGenerator(R).fromScene(new X.RoomEnvironment(),.05).texture;
// ---- materiales ----
const MM={};
// mat: plastilina. o: r rugosidad, b barniz 0..1, luz (brilla sola, color), a transparencia, metal
export function mat(col,o={}){const k=col+JSON.stringify(o);if(MM[k])return MM[k];const m=new X.MeshPhysicalMaterial({color:col,roughness:o.r??.55,metalness:o.metal||0,clearcoat:o.b??.25,clearcoatRoughness:.35,envMapIntensity:o.env??.3});
 if(o.luz){m.emissive=new X.Color(o.luz===true?col:o.luz);m.emissiveIntensity=o.fuerza??.7}if(o.a!==undefined){m.transparent=true;m.opacity=o.a;m.depthWrite=false}if(o.doble)m.side=X.DoubleSide;return MM[k]=m}
export const plano=(col,o={})=>new X.MeshBasicMaterial({color:col,side:X.DoubleSide,transparent:o.a!==undefined,opacity:o.a??1});
// ---- piezas: cada una devuelve un objeto; pon(e,pieza,x,y,z) lo agrega ----
const malla=(g,m,som=true)=>{const p=new X.Mesh(g,typeof m==='string'?mat(m):m);p.castShadow=p.receiveShadow=som&&!p.material.transparent;return p};
export const bola=(r,m,ex=1,ey=1,ez=1)=>{const p=malla(new X.SphereGeometry(r,40,28),m);p.scale.set(ex,ey,ez);return p};
export const caja=(a,h,p,m,r=.08)=>malla(new X.RoundedBoxGeometry(a,h,p,5,Math.min(r,a/2.01,h/2.01,p/2.01)),m);
export const pastilla=(r,largo,m)=>malla(new X.CapsuleGeometry(r,largo,10,24),m);
export const cilindro=(r1,r2,h,m,n=48)=>malla(new X.CylinderGeometry(r1,r2,h,n),m);
export const rosca=(r,g,m,arco=TAU)=>malla(new X.TorusGeometry(r,g,18,60,arco),m);
export const torno=(pts,m,n=56)=>malla(new X.LatheGeometry(pts.map(([x,y])=>new X.Vector2(x,y)),n),m);          // perfil [radio, alto] que gira
export const tubo=(pts,r,m,n=40)=>malla(new X.TubeGeometry(new X.CatmullRomCurve3(pts.map(p=>V(...p))),n,r,12),m);
export const extruido=(d,prof,m,o={})=>{const s=new X.Shape();d(s);return malla(new X.ExtrudeGeometry(s,{depth:prof,bevelEnabled:true,bevelSize:o.bisel??.05,bevelThickness:o.bisel??.05,bevelSegments:4,curveSegments:24}),m)};
export const grupo=(...h)=>{const g=new X.Group();h.forEach(x=>g.add(x));return g};
export const pon=(e,p,x=0,y=0,z=0,rx=0,ry=0,rz=0)=>{p.position.set(x,y,z);p.rotation.set(rx,ry,rz);e.add(p);return p};
export const escala=(p,s)=>{p.visible=s>.004;p.scale.setScalar(Math.max(s,.004));return p};                    // escala(p,pop(l,q[1]))
// signo «?» con volumen
export const interrogacion=(m,t=1,g=.13)=>{const k=grupo(tubo([[-.34,.62,0],[-.3,.92,0],[0,1.08,0],[.32,.9,0],[.32,.62,0],[.08,.4,0],[0,.2,0],[0,.02,0]],g,m,60),bola(g,m),bola(g*1.18,m));k.children[1].position.set(-.34,.62,0);k.children[2].position.set(0,-.34,0);const f=bola(g,m);f.position.set(0,.02,0);k.add(f);k.scale.setScalar(t);return k};
// ---- escena ----
// o: fondo [arriba, abajo] · piso color (null = sin piso) · luz color · sol [x,y,z] · niebla [cerca, lejos] · ambiente 0..1 · centro (altura de pantalla del punto que mira la cámara)
export function mundo(o,armar){let E=null,cam,mover,al=null;
 const crear=()=>{E=new X.Scene();E.environment=ENT;const [f1,f2]=o.fondo;
  cam=new X.PerspectiveCamera(o.lente||43,W/H,.1,120);cam.setViewOffset(W,H,0,960-(o.centro||1010),W,H);cam.position.set(0,2.2,11);cam.userData.mira=V(0,1.6,0);
  E.add(new X.HemisphereLight(o.cielo||'#FFFFFF',o.rebote||f2,(o.ambiente??1)*.95));
  const s=new X.DirectionalLight(o.luz||'#FFF1D8',o.fuerza??2);s.position.set(...(o.sol||[-4,8,7]));s.castShadow=true;s.shadow.mapSize.set(1536,1536);const z=o.area||7;Object.assign(s.shadow.camera,{left:-z,right:z,top:z,bottom:-z,near:.5,far:40});s.shadow.bias=-.0006;s.shadow.normalBias=.03;s.shadow.radius=5;E.add(s);
  const contra=new X.DirectionalLight(o.contra||'#9FC4FF',o.contraluz??1.1);contra.position.set(5,5,-6);E.add(contra);
  if(o.niebla)E.fog=new X.Fog(o.pisoLejos||f2,...o.niebla);
  if(o.piso!==null){const p=new X.Mesh(new X.PlaneGeometry(90,60),mat(o.piso||f2,{r:.95,b:0,env:.06}));p.rotation.x=-Math.PI/2;p.position.z=-8;p.receiveShadow=true;E.add(p)}
  mover=armar(E,cam)};
 return {pinta(l,q,d,cx=c){if(!E)crear();if(cx===c&&o.fondo){const g=c.createLinearGradient(0,0,0,o.horizonte||H);g.addColorStop(0,o.fondo[0]);g.addColorStop(1,o.fondo[1]);c.fillStyle=g;c.fillRect(-40,-40,W+80,H+80)}
   if(o.detras)o.detras(l,q,d);mover(l,q,d,cam);cam.lookAt(cam.userData.mira);if(globalThis.SIN3D){cam.updateMatrixWorld();return}R.render(E,cam);cx.drawImage(R.domElement,0,0,W,H);
   if(cx===c&&o.vineta!==0){const a=o.vineta??.8,v=c.createLinearGradient(0,1330,0,H);v.addColorStop(0,'rgba(120,70,190,0)');v.addColorStop(1,`rgba(120,70,190,${a})`);c.save();c.globalCompositeOperation='multiply';c.fillStyle=v;c.fillRect(-40,1330,W+80,H-1290);c.restore()}},
  // punto del mundo -> pixel de la pantalla, para poner un texto o un cartel al lado de algo
  xy(p){const v=p.isObject3D?p.getWorldPosition(V()):V(...p);v.project(cam);return [(v.x+1)*W/2,(1-v.y)*H/2]}}}
// camara(cam, [x,y,z], [mx,my,mz]): dónde está y qué mira. Mezclar dos tomas con entre(a,b,p)
export const camara=(cam,p,m)=>{cam.position.set(...p);cam.userData.mira.set(...m)};
export const entre=(a,b,p)=>a.map((v,i)=>lerp(v,b[i],p));
// sombra(obj, t): t=1 el objeto en negro (la sorpresa), t=0 a color. Usa materiales propios: no llamarlo con piezas compartidas a media tinta
const NEGRO=new X.MeshBasicMaterial({color:'#0B0614'});
export function enNegro(obj,si){obj.traverse(p=>{if(!p.isMesh)return;if(!p.userData.m)p.userData.m=p.material;p.material=si?NEGRO:p.userData.m})}

// ================= QUIQUE =================
// const k=M.quique({ropa:'#6C4BE8'}); pon(e,k.g,0,0,0);
// en el movimiento: k.pose({l, cara:'sorpresa', mira:[x,y], giro, cabeceo, ladeo, izq:[x,y,z], der:[x,y,z], salto, aplasta, camina, cuerpo})
//   izq y der son dónde va cada mano, medido desde el piso y el centro de Quique (izq = la de la izquierda de la pantalla). M.MANOS trae posiciones hechas.
export const PIEL='#FFA526',ROPA='#6C4BE8',RULO='#4A25C9';
export const MANOS={abajo:[1.02,.78,.25],arriba:[1.25,2.95,.2],cadera:[.86,.95,.5],pecho:[.34,1.12,1.0],frente:[.62,1.45,1.35],saludo:[1.5,2.35,.35],cabeza:[.98,2.35,.45],menton:[.36,1.36,1.02],senala:[1.75,1.55,.55],abierta:[1.6,1.35,.7]};
const lado=(n,z)=>{const p=Array.isArray(n)?n:MANOS[n]||MANOS.abajo;return Array.isArray(n)?p:[p[0]*z,p[1],p[2]]};
export const CARAS={ // ojos (0 cerrado .. 1.25 enorme), pupila, cejas [alto, inclinación], boca, feliz = ojos en arco
 feliz:{o:1,p:1,c:[.02,-.1],b:'sonrisa'},risa:{arco:1,c:[.08,-.15],b:'grande'},sorpresa:{o:1.25,p:.62,c:[.17,-.1],b:'o'},duda:{o:.85,p:1,c:[.05,0],b:'chueca',raro:1},enojo:{o:.72,p:.9,c:[-.09,.42],b:'triste'},
 asco:{o:.55,p:.85,c:[-.04,.25],b:'onda'},susto:{o:1.3,p:.45,c:[.18,-.4],b:'dientes'},triste:{o:.8,p:1.1,c:[.05,-.42],b:'triste'},dormido:{o:0,c:[-.02,-.08],b:'o1'},orgullo:{cerrado:1,c:[.1,-.12],b:'sonrisa'},serio:{o:.7,p:1,c:[-.03,0],b:'recta'},genio:{o:1.1,p:1.1,c:[.15,-.12],b:'grande'}};
const HR=.98; // radio de la cabeza
const enCara=(x,y,sube=0)=>{const a=x/HR,b=y/HR,z=Math.sqrt(Math.max(.02,1-a*a-b*b))*HR*.94+sube;return [x,y,z]};
const lineaCara=(pts,g,m)=>{const t=tubo(pts.map(([x,y])=>enCara(x,y,.01)),g,m,26);t.castShadow=false;const a=pts[0],b=pts.at(-1),r=grupo(t);for(const p of [a,b]){const q=bola(g,m);q.castShadow=false;q.position.set(...enCara(...p,.01));r.add(q)}return r};
function bocaForma(d,m,lengua,dientes){const f=(dd,mm,alza)=>{const s=new X.Shape();dd(s);const pts=s.getPoints(20),g=new X.ShapeGeometry(s,20),P=g.attributes.position;for(let i=0;i<P.count;i++){const [x,y,z]=enCara(P.getX(i),P.getY(i),alza);P.setXYZ(i,x,y,z)}g.computeVertexNormals();return new X.Mesh(g,mm)};
 const r=grupo(f(d,m,.035));if(lengua)r.add(f(lengua,plano('#FF6F86'),.045));if(dientes)r.add(f(dientes,plano('#FFFFFF'),.05));return r}
export function quique(o={}){const piel=mat(o.piel||PIEL,{b:.35,r:.5}),ropa=mat(o.ropa||ROPA,{b:.05,r:.85}),puno=mat(o.puno||'#FFFFFF',{b:.05,r:.85}),zap=mat(o.zapatos||'#FFFFFF',{b:.4}),rulo=mat(o.rulo||RULO,{b:.6,r:.35}),tinta=mat('#22103A',{b:.7,r:.3}),blanco=mat('#FFFFFF',{b:.8,r:.25}),osc=plano('#5A1030');
 const g=new X.Group(),cu=new X.Group(),ca=new X.Group();g.add(cu);
 // cuerpo: buzo con capucha y bolsillo
 const torso=torno([[0,.38],[.5,.38],[.68,.5],[.72,.78],[.64,1.12],[.5,1.38],[.3,1.5],[0,1.52]],ropa);cu.add(torso);
 const cap=rosca(.44,.15,ropa);cap.rotation.x=Math.PI/2-.12;cap.position.set(0,1.4,0);cap.scale.set(1.08,1,1);cu.add(cap);
 const bols=caja(.72,.3,.12,mat(o.bolsillo||'#5537CC',{b:.05,r:.85}),.06);bols.position.set(0,.76,.66);bols.rotation.x=-.06;cu.add(bols);
 for(const z of [-1,1]){const t=tubo([[z*.14,1.36,.5],[z*.16,1.22,.62],[z*.15,1.06,.68]],.026,puno,14);cu.add(t)}
 const pies=[-1,1].map(z=>{const p=grupo(pastilla(.17,.2,mat('#2B2350',{b:.05,r:.9})),bola(.25,zap,1,.72,1.35));p.children[0].position.y=.32;p.children[1].position.set(0,.17,.1);const su=bola(.255,mat('#FF5A6E'),1.02,.3,1.37);su.position.set(0,.075,.1);p.add(su);p.position.x=z*.33;g.add(p);return p});
 // cabeza
 ca.position.y=1.42;cu.add(ca);const cab=new X.Group();cab.position.y=.86;ca.add(cab);const cr=bola(HR,piel,1,.94,.94);cab.add(cr);
 for(const z of [-1,1]){const or=bola(.2,piel,.6,1,.8);or.position.set(z*HR*.98,-.06,0);cab.add(or);const ch=new X.Mesh(new X.CircleGeometry(.15,24),plano('#FF6B4A',{a:.42}));ch.position.set(...enCara(z*.6,-.3,.05));ch.rotation.y=z*.68;ch.rotation.x=.3;ch.scale.y=.68;cab.add(ch)}
 const rz=interrogacion(rulo,.62,.17);rz.position.set(0,1.13,0);const pr=new X.Group();pr.position.y=.0;pr.add(rz);cab.add(pr);
 const nariz=bola(.1,mat('#FF9A1F',{b:.5}),1.15,.9,.9);nariz.position.set(...enCara(0,-.14,.04));cab.add(nariz);
 // ojos
 const ojos=[-1,1].map(z=>{const e=new X.Group();e.position.set(...enCara(z*.33,.1,-.06));e.rotation.y=z*.26;e.rotation.x=-.1;const b=bola(.235,blanco,.92,1.12,.52);b.castShadow=false;e.add(b);const pu=new X.Group();const p=bola(.125,tinta,1,1.12,.42);p.castShadow=false;pu.add(p);const br=bola(.042,plano('#FFFFFF'));br.castShadow=false;br.position.set(.045,.06,.05);pu.add(br);e.add(pu);
  const pa=new X.Mesh(new X.SphereGeometry(.252,32,20,0,TAU,0,Math.PI/2),piel);pa.scale.set(.94,1.14,.56);e.add(pa);cab.add(e);
  const arco=lineaCara([[z*.33-.18,.04],[z*.33-.1,.17],[z*.33,.21],[z*.33+.1,.17],[z*.33+.18,.04]],.042,tinta),cer=lineaCara([[z*.33-.18,.1],[z*.33-.09,.01],[z*.33,-.02],[z*.33+.09,.01],[z*.33+.18,.1]],.042,tinta);cab.add(arco,cer);
  const ce=new X.Group();const cc=pastilla(.052,.24,rulo);cc.castShadow=false;cc.rotation.z=Math.PI/2;ce.add(cc);cab.add(ce);return {e,b,pu,pa,arco,cer,ce,z}});
 const el=(x,y,a,b)=>s=>s.absellipse(x,y,a,b,0,TAU);
 const BO={sonrisa:lineaCara([[-.24,-.35],[-.13,-.46],[0,-.5],[.13,-.46],[.24,-.35]],.036,tinta),recta:lineaCara([[-.17,-.44],[0,-.44],[.17,-.44]],.036,tinta),triste:lineaCara([[-.2,-.52],[-.1,-.43],[0,-.4],[.1,-.43],[.2,-.52]],.036,tinta),chueca:lineaCara([[-.18,-.47],[-.03,-.48],[.1,-.43],[.22,-.34]],.036,tinta),
  onda:lineaCara([[-.26,-.44],[-.17,-.39],[-.08,-.48],[0,-.4],[.08,-.48],[.17,-.39],[.26,-.44]],.036,tinta),o:bocaForma(el(0,-.5,.15,.2),osc,el(0,-.6,.09,.07)),o1:bocaForma(el(0,-.46,.075,.09),osc),
  grande:bocaForma(s=>{s.moveTo(-.34,-.32);s.quadraticCurveTo(0,-.4,.34,-.32);s.bezierCurveTo(.32,-.78,-.32,-.78,-.34,-.32)},osc,el(0,-.6,.15,.065),s=>{s.moveTo(-.29,-.34);s.quadraticCurveTo(0,-.41,.29,-.34);s.lineTo(.25,-.42);s.quadraticCurveTo(0,-.48,-.25,-.42)}),
  dientes:bocaForma(s=>{s.moveTo(-.26,-.38);s.quadraticCurveTo(0,-.42,.26,-.38);s.lineTo(.27,-.54);s.quadraticCurveTo(0,-.6,-.27,-.54);s.closePath()},osc,null,s=>{s.moveTo(-.235,-.4);s.quadraticCurveTo(0,-.44,.235,-.4);s.lineTo(.24,-.52);s.quadraticCurveTo(0,-.57,-.24,-.52);s.closePath()})};
 Object.values(BO).forEach(b=>cab.add(b));
 // brazos y manos
 const brazos=[-1,1].map(z=>{const br=malla(new X.BufferGeometry(),ropa);cu.add(br);const ma=mano({piel,z});ma.scale.setScalar(.62);const pu=bola(.17,puno,1,1,1);cu.add(ma,pu);return {br,ma,pu,z}});
 const curva=new X.QuadraticBezierCurve3(V(0,0,0),V(0,0,0),V(0,0,0));
 function pose(p={}){const l=p.l||0,f=CARAS[p.cara]||CARAS.feliz,resp=Math.sin(l*2.6)*.012,ap=(p.aplasta||0);g.position.y=(g.userData.y||0)+(p.salto||0);
  cu.scale.set(1+ap*.35,1-ap*.35+resp,1+ap*.35);cu.rotation.set(p.cuerpo?.[0]||0,p.cuerpo?.[1]||0,p.cuerpo?.[2]||0);
  const an=p.camina?l*p.camina:0;pies.forEach((q,i)=>{const s=p.camina?Math.sin(an+i*Math.PI):0;q.position.z=s*.34;q.position.y=p.camina?Math.max(0,Math.cos(an+i*Math.PI))*.16:0;q.visible=!p.sinPies});
  cab.rotation.set((p.cabeceo||0)+Math.sin(l*1.9)*.015,(p.giro||0),(p.ladeo||0)+Math.sin(l*1.3)*.02+(p.camina?Math.sin(an)*.05:0));
  pr.rotation.z=Math.sin(l*3.1)*.09+(p.rulo||0);pr.rotation.x=Math.sin(l*2.3)*.05;const sq=f===CARAS.sorpresa||f===CARAS.susto?1.12:1;pr.scale.set(1,sq,1);
  const pest=((l+2.4)*1000%3700)<130&&!f.arco&&!f.cerrado,[mx,my]=p.mira||[0,0];
  for(const q of ojos){const ar=!!f.arco,ce=!!f.cerrado||f.o===0||pest;q.arco.visible=ar;q.cer.visible=ce&&!ar;q.e.visible=!ar&&!ce;const o=f.raro&&q.z<0?f.o*.62:f.o||1;const gr=o>1?o:1;q.e.scale.set(gr,gr,1);q.pa.rotation.x=lerp(1.25,-.75,clamp(o));
   q.pu.position.set(clamp(mx,-1,1)*.075,clamp(my,-1,1)*.085-.005,.105);q.pu.scale.setScalar(f.p||1);
   const alto=.44+f.c[0]+(f.raro?(q.z>0?.09:-.05):0)+(o>1?.06:0);q.ce.position.set(...enCara(q.z*.34,alto,.03));q.ce.rotation.set(-.42,q.z*.36,q.z*f.c[1])}
  for(const n in BO)BO[n].visible=n===f.b;if(p.habla&&['sonrisa','grande','recta','chueca'].includes(f.b)){BO[f.b].visible=false;const a=Math.abs(Math.sin(l*13));(a>.6?BO.grande:a>.25?BO.o1:BO[f.b]).visible=true}
  brazos.forEach((q,i)=>{const [hx,hy,hz]=lado(i?p.der:p.izq,q.z),h=V(q.z*.5,1.2,.05),m=V(hx,hy,hz),dir=m.clone().sub(h),cod=h.clone().add(m).multiplyScalar(.5).add(V(q.z*Math.max(.08,.42-dir.length()*.16),-.2,-.12));curva.v0.copy(h);curva.v1.copy(cod);curva.v2.copy(m);
   q.br.geometry.dispose();q.br.geometry=new X.TubeGeometry(curva,18,.165,14);q.pu.position.copy(m);const t=m.clone().sub(cod).normalize();q.ma.position.copy(m).addScaledVector(t,.1);
   const giro=i?p.giroDer:p.giroIzq;q.ma.quaternion.setFromUnitVectors(V(0,1,0),t);if(giro)q.ma.quaternion.setFromEuler(new X.Euler(...giro));const gesto=(i?p.gestoDer:p.gestoIzq);q.ma.userData.gesto(gesto||'suelta');escala(q.ma,.62*((i?p.manoDer:p.manoIzq)||1))})}
 pose({});return {g,pose,cab,cu,manos:brazos.map(b=>b.ma)}}
// ---- mano de dibujo animado: 4 dedos, palma hacia +z, dedos hacia +y ----
// arruga(p) 0..1 marca los surcos en las yemas · gesto: suelta, abierta, puno, senala, pinza
export function mano(o={}){const piel=o.piel||mat(PIEL,{b:.35,r:.5}),z=o.z||1,g=new X.Group(),sur=mat(o.surco||'#D9781A',{b:.1,r:.8}),S=[];
 const palma=bola(.32,piel,1,1.02,.62);palma.position.y=.26;g.add(palma);
 const ded=(x,y,la,r,a,pul)=>{const base=new X.Group();base.position.set(x,y,0);base.rotation.z=a;const f1=pastilla(r,la*.5,piel);f1.position.y=la*.3;base.add(f1);const nudo=new X.Group();nudo.position.y=la*.58;const f2=pastilla(r*1.02,la*.34,piel);f2.position.y=la*.2;nudo.add(f2);base.add(nudo);g.add(base);
  const lin=grupo();for(let i=0;i<4;i++){const an=r*(i===0||i===3?.55:.8),y0=la*.02+i*la*.135,pts=[];for(let j=0;j<=8;j++){const u=j/8*2-1,x=u*an,oz=Math.sqrt(Math.max(0,r*r*1.04-x*x));pts.push([x,y0+Math.sin(j*1.6+i*2.1)*r*.09+(1-u*u)*r*.22,oz*.985])}const t=tubo(pts,r*.075,sur,18);t.castShadow=false;lin.add(t)}nudo.add(lin);lin.visible=false;S.push(lin);
  return {base,nudo,a,pul}};
 const D=[ded(-.2*z,.46,.44,.112,.16*z),ded(.01*z,.52,.5,.118,0),ded(.21*z,.46,.43,.11,-.17*z),ded(-.29*z,.2,.36,.118,.95*z,1)];
 const G={suelta:[.35,.35,.4,.2],abierta:[0,0,0,0],puno:[1.75,1.75,1.75,.9],senala:[0,1.75,1.75,.9],pinza:[.75,.9,1,.55]};
 g.userData.gesto=n=>{const k=G[n]||G.suelta;D.forEach((d,i)=>{d.base.rotation.x=k[i]*.62;d.nudo.rotation.x=k[i]*.75})};
 g.userData.arruga=p=>S.forEach(s=>{s.visible=p>.02;s.scale.set(1,1,lerp(.9,1.0,p));s.children.forEach((t,i)=>t.visible=p>i/4*.9)});g.userData.dedos=D;return g}

// ================= COSAS PARA LOS ESCENARIOS =================
export const jabon=(k='#FF7FB6')=>{const g=grupo(caja(1,.42,.66,mat(k,{b:1,r:.2}),.2));const s=rosca(.2,.025,mat('#FFD3E6',{b:1}));s.rotation.x=Math.PI/2;s.position.y=.21;s.scale.x=1.5;g.add(s);return g};
export const patito=(s=1)=>{const a=mat('#FFD928',{b:.9,r:.25}),g=grupo(bola(.36,a,1.2,.8,1),bola(.25,a),bola(.12,mat('#FF7A1F',{b:.8}),1.2,.45,1),bola(.045,mat('#22103A')),bola(.045,mat('#22103A')),bola(.16,a,1,.7,.5));const P=[[0,.2,0],[.24,.62,0],[.5,.58,0],[.42,.72,.14],[.42,.72,-.14],[-.42,.38,0]];g.children.forEach((p,i)=>p.position.set(...P[i]));g.scale.setScalar(s);return g};
export function banera(k='#FFFFFF'){const g=new X.Group(),m=mat(k,{b:1,r:.2});const c1=torno([[1.55,.25],[1.9,.4],[2.1,.95],[2.16,1.45],[2.3,1.5],[2.3,1.6],[2.1,1.62],[2.0,1.45]],m);c1.material.side=X.DoubleSide;c1.scale.z=.66;g.add(c1);const ag=cilindro(2.05,2.05,.05,mat('#5FD3F5',{b:1,r:.08,env:.9}));ag.scale.z=.66;ag.position.y=1.38;g.add(ag);for(const [x,z] of [[-1.2,.75],[1.2,.75],[-1.2,-.75],[1.2,-.75]]){const p=bola(.2,mat('#FFC93C',{metal:.5,r:.25}),1,1.2,1);p.position.set(x,.2,z);g.add(p)}g.userData.agua=1.4;return g}
// burbujas: racimo de espuma; lista [[x,y,z,r],…]
export const espuma=(L,k='#FFFFFF')=>{const g=new X.Group(),m=mat(k,{b:.6,r:.35,env:.7});L.forEach(([x,y,z,r])=>{const b=bola(r,m);b.position.set(x,y,z);g.add(b)});return g};
// rueda de auto de pie, mirando a la cámara de costado (eje en x). surcos en la banda
export function rueda(r=1.2,an=.95){const g=new X.Group(),goma=mat('#2A2733',{b:.25,r:.7}),prof=mat('#15131B',{b:0,r:1});const A=an/2,cu=torno([[r*.62,-A],[r*.9,-A*1.02],[r*.985,-A*.82],[r,-A*.55],[r,A*.55],[r*.985,A*.82],[r*.9,A*1.02],[r*.62,A]],goma,72);cu.rotation.z=Math.PI/2;g.add(cu);
 for(const x of [-.24*an,0,.24*an]){const t=rosca(r*1.002,.03,prof);t.rotation.y=Math.PI/2;t.position.x=x;g.add(t)}
 const n=26;for(let i=0;i<n;i++)for(const s of [-1,1]){const t=caja(.3*an,.05,.055,prof,.02);const a=(i+(s>0?.5:0))/n*TAU,p=new X.Group();t.position.set(s*.33*an,r*.978,0);t.rotation.y=s*.5;p.add(t);p.rotation.x=a;g.add(p)}
 for(const s of [-1,1]){const d=cilindro(r*.62,r*.62,.06,mat('#D9DEE8',{metal:.75,r:.25,env:1}));d.rotation.z=Math.PI/2;d.position.x=s*A*.8;g.add(d);for(let i=0;i<5;i++){const b=caja(.07,r*.56,r*.17,mat('#F4F6FA',{metal:.5,r:.25,env:1}),.03),p=new X.Group();b.position.set(s*A*.92,r*.31,0);p.add(b);p.rotation.x=i/5*TAU;g.add(p)}const c0=bola(r*.13,mat('#FFC93C',{metal:.4,r:.3}));c0.position.x=s*A*.95;g.add(c0)}return g}
// lluvia o confeti: n piezas que caen en bucle. en el movimiento: x.mover(l)
export function caida(e,n,pieza,o={}){const L=[];for(let i=0;i<n;i++){const p=pieza(i);e.add(p);L.push(p)}const [ax,ay,az]=o.area||[9,8,6];return {L,mover(l){L.forEach((p,i)=>{const u=(l*(o.v||.9)+i*.6180339)%1;p.position.set(((i*.7548776)%1-.5)*ax+(o.vx||0)*u,(o.y0||0)+(1-u)*ay,((i*.5698402)%1-.5)*az+(o.z||0));if(o.gira)p.rotation.set(l*3+i,l*2+i,i)})}}}
// pared de azulejos detrás
export function azulejos(k1,k2,o={}){const cv=document.createElement('canvas');cv.width=cv.height=256;const g=cv.getContext('2d');g.fillStyle=k2;g.fillRect(0,0,256,256);g.fillStyle=k1;g.beginPath();g.roundRect(7,7,242,242,20);g.fill();const gr=g.createLinearGradient(0,0,256,256);gr.addColorStop(0,'rgba(255,255,255,.28)');gr.addColorStop(.5,'rgba(255,255,255,0)');g.fillStyle=gr;g.fill();const t=new X.CanvasTexture(cv);t.colorSpace=X.SRGBColorSpace;t.wrapS=t.wrapT=X.RepeatWrapping;t.repeat.set(o.nx||16,o.ny||12);t.anisotropy=8;
 const p=new X.Mesh(new X.PlaneGeometry(o.an||16,o.al||12),new X.MeshStandardMaterial({map:t,roughness:.35,envMapIntensity:.4}));p.receiveShadow=true;return p}

// ================= ANTES Y DESPUÉS (miniaturas, foto y banner del canal) =================
// Quique hecho un desastre y Quique hecho una joya: mismos huesos, se posan igual que siempre
export const DESASTRE={piel:'#C58A52',ropa:'#6E6678',bolsillo:'#575063',rulo:'#2B2530',puno:'#A79E8E',zapatos:'#8E8678'};
export const JOYA={ropa:'#FFB800',bolsillo:'#F09A00',rulo:'#FFC400',puno:'#FFFFFF',zapatos:'#FFFFFF'};
export function quiqueDesastre(o={}){const k=quique({...DESASTRE,...o}),hol=mat('#3A2E2C',{b:0,r:1}),ven=mat('#FFF1DC',{b:.1,r:.8});
 for(const [x,y,r] of [[-.62,.42,.17],[-.44,.55,.1],[.66,.3,.13],[-.68,-.12,.1],[.44,-.5,.15],[.62,-.36,.08],[-.36,-.62,.1]]){const p=bola(r,hol,1,.8,.16);p.castShadow=false;p.position.set(...enCara(x,y,.03));p.lookAt(p.position.clone().multiplyScalar(2));k.cab.add(p)}
 for(const a of [.7,-.7]){const p=caja(.42,.12,.05,ven,.05);p.castShadow=false;p.position.set(...enCara(.4,.66,.07));p.lookAt(p.position.clone().multiplyScalar(2));p.rotateZ(a);k.cab.add(p)}
 for(const [x,y] of [[-.32,.95],[.1,.8],[.42,1.0]]){const p=bola(.13,hol,1.1,.8,.2);p.castShadow=false;p.position.set(x,y,.68);k.cu.add(p)}
 return k}
export function quiqueJoya(o={}){return quique({...JOYA,...o})}
// humo o nubarrón encima de algo · brillos: estrellas de cuatro puntas
export const nube=(k='#4B4452',s=1)=>{const g=grupo();[[0,0,.42],[-.45,-.06,.3],[.45,-.04,.33],[-.2,.24,.3],[.24,.25,.33]].forEach(([x,y,r])=>{const b=bola(r,mat(k,{b:0,r:1}));b.position.set(x,y,0);g.add(b)});g.scale.setScalar(s);return g};
export const brillo3=(r=.3,k='#FFF6C8')=>{const s=new X.Shape();for(let i=0;i<8;i++){const a=i/8*TAU,q=i%2?r*.24:r;s[i?'lineTo':'moveTo'](Math.sin(a)*q,Math.cos(a)*q)}return new X.Mesh(new X.ShapeGeometry(s),plano(k))};
export function rayos3(k='#FFF2A8',a=.45,n=14){const g=new X.Group();for(let i=0;i<n;i++){const p=new X.Mesh(new X.CircleGeometry(12,3,0,Math.PI/n),plano(k,{a}));p.rotation.z=i/n*TAU;g.add(p)}return g}
// dosMundos(A,B): A a la izquierda y B a la derecha, cada uno centrado en su mitad, con un corte inclinado
export function dosMundos(A,B,o={}){const s=o.corte??60,m=W/2,t=o.t||0;[[A,-1],[B,1]].forEach(([w,z])=>{c.save();c.beginPath();c.moveTo(z<0?-60:W+60,-60);c.lineTo(m+s,-60);c.lineTo(m-s,H+60);c.lineTo(z<0?-60:W+60,H+60);c.closePath();c.clip();c.translate(z*W/4,0);w.pinta(t,[],1);c.restore()});
 c.save();c.strokeStyle='#1A0E1E';c.lineWidth=34;c.beginPath();c.moveTo(m+s,-60);c.lineTo(m-s,H+60);c.stroke();c.strokeStyle='#fff';c.lineWidth=18;c.stroke();c.restore()}
