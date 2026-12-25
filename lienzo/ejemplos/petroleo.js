// Petróleo -6% · escenas ilustradas. Los tiempos salen de q (inicio de cada subtítulo), así sirven con cualquier toma de voz.
import * as B from '/lienzo/base.js'; import * as A from '/lienzo/arte.js';
const {c,W,H,T,tag,pie,ez,sp,pop,cuenta,num,lerp,clamp,Easing}=B;
export const musica='docu_drone';
const desierto=(l)=>{B.cielo(['#2B1055','#B23A6B','#FF8A4C','#FFD08A'],1250);B.brillo(780,900,520,'#FFE7A0',.95);c.fillStyle='#FFF1C2';c.beginPath();c.arc(780,900,130,0,7);c.fill();A.hills(c,1080,170,260,l*8,'#B5524F');A.hills(c,1150,120,180,l*20+200,'#7E3350');B.piso(1180,['#5A2342','#2C1130','#180A20'])};
// líneas de velocidad que caen
const caida=(l,col='rgba(255,255,255,.16)')=>{c.fillStyle=col;for(let i=0;i<16;i++){const y=((i*271+l*1500)%2300)-300;c.fillRect((i*197)%1080,y,8,220)}};
const cierres=[91.63,89.89,90.75,89.70,90.18,84.77]; // datos.brent_cierres_usd, 4 al 11/12
export const escenas=[
 {efectos:q=>[[.05,'riser',.4],[q[1],'sub_drop',.75],[q[1]+.05,'stamp',.6]],
  dibujo(l,q){B.cielo(['#3B0A2A','#A3122F','#FF5A36']);B.rayos(540,1000,1700,20,'rgba(255,200,120,.13)',l*.08);caida(l);
   const y=lerp(960,1330,ez(l,q[1],.45,Easing.easeInCubic)),g=l>q[1]+.45?Math.sin((l-q[1])*42)*14*Math.exp(-(l-q[1]-.45)*7):0;
   c.fillStyle='rgba(30,4,20,.55)';c.fillRect(0,1290,W,H);A.flecha(c,880,700,880,1260,92,'#FFD23F',ez(l,.1,.6));A.barril(c,430+g,y,1.12,{a:-.08+Math.sin(l*3)*.03,color:'#2D7DD2'});
   T('PETRÓLEO',540,190,130);T('-6%',470,490,350,{p:l<q[1]?.82:lerp(.82,1,sp(l,q[1],260,11)),color:'#FFD23F'});T('EN UN SOLO DÍA',470,750,92,{max:640,p:pop(l,q[2])});pie('Barril de Brent · viernes 11/12/2026',1515)}},
 {entra:'barrido',colorEntra:'#0B2A4A',efectos:q=>[[q[0]+.2,'data_tick',.4],[q[1],'data_tick',.4],[q[1]+1,'sub_drop',.6],[q[2]+.2,'stamp',.6]],
  dibujo(l,q){const D=cierres;B.cielo(['#06233F','#0E4C75','#1B8296']);c.strokeStyle='rgba(255,255,255,.12)';c.lineWidth=4;
   const X=i=>130+i*164,Y=v=>1250-(v-83)*62;for(const v of [85,90]){c.beginPath();c.moveTo(60,Y(v));c.lineTo(1020,Y(v));c.stroke();pie(String(v),Y(v)-12,{x:46+34,size:34})}
   const p=ez(l,q[0]+.1,q[1]+1.1-q[0],Easing.easeInOutCubic)*5,N=[];for(let i=0;i<=p;i++)N.push([X(i),Y(D[i])]);const f=Math.floor(p),r=p-f;if(f<5)N.push([lerp(X(f),X(f+1),r),lerp(Y(D[f]),Y(D[f+1]),r)]);const u=N.at(-1);
   c.fillStyle=A.grad(c,0,700,0,1330,['rgba(255,210,63,.45)','rgba(255,210,63,0)']);c.beginPath();c.moveTo(N[0][0],1330);N.forEach(n=>c.lineTo(...n));c.lineTo(u[0],1330);c.fill();
   const L=(a,k)=>{for(const [col,w] of [['#1A0E1E',34],[k,20]]){c.strokeStyle=col;c.lineWidth=w;c.lineJoin=c.lineCap='round';c.beginPath();a.forEach((n,i)=>i?c.lineTo(...n):c.moveTo(...n));c.stroke()}};L(N.slice(0,6),'#FFD23F');if(p>4)L([[X(4),Y(D[4])],u],'#FF4D3D');
   ['VIE 4','LUN 7','MAR 8','MIÉ 9','JUE 10','VIE 11'].forEach((x,i)=>pie(x,1318,{x:X(i),size:34,color:i===5?'#FFB3A6':'#fff'}));A.barril(c,u[0],u[1]-14,.27,{a:p>4?.25:-.08});
   T('BARRIL DE BRENT',540,190,104,{p:pop(l,0,.7)});T('≈ '+num(p>=5?85:cuenta(l,q[1],1.1,85,92))+' USD',540,400,240,{p:pop(l,q[1]-.1),color:'#FFD23F'});
   if(l>q[2])tag('EL MÁS BAJO DESDE AGOSTO',540,600,80,'#FF4D3D','#fff',{p:pop(l,q[2]+.15),a:-.03});pie('Futuros de Brent (ICE), cierre diario. Fuentes: Reuters y The Nation.',1515)}},
 {entra:'circulo',colorEntra:'#1B1036',efectos:q=>[[q[0],'pop',.6],[q[1],'radar_ping',.5],[q[2],'marker',.6]],
  dibujo(l,q){B.cielo(['#1B1036','#3E2A78','#7A4BB0']);B.rayos(540,1150,1600,26,'rgba(255,255,255,.06)',-l*.06);
   const m=ez(l,q[1]-.15,.3);if(m<1)T('¿POR QUÉ?',540,640,300,{p:pop(l,0)*(1-m*.4),a:-.04,color:'#FFD23F',alpha:1-m});
   if(m>0){c.save();c.globalAlpha=m;T('EL MERCADO VE',540,215,100);T('MENOS RIESGO',540,390,205,{color:'#7DF0B2',p:pop(l,q[2])});T('EN MEDIO ORIENTE',540,575,104,{p:pop(l,q[3])});
    c.translate(540,1180);const k=['#38C172','#9BD64A','#FFD23F','#FF9A3C','#F0432E'];c.lineCap='butt';c.strokeStyle='#120A26';c.lineWidth=168;c.beginPath();c.arc(0,0,370,Math.PI-.03,Math.PI*2+.03);c.stroke();k.forEach((x,i)=>{c.strokeStyle=x;c.lineWidth=136;c.beginPath();c.arc(0,0,370,Math.PI+i*Math.PI/5+.012,Math.PI+(i+1)*Math.PI/5-.012);c.stroke()});
    const a=Math.PI+Math.PI*lerp(.86,.44,sp(l,q[2],60,9))+Math.sin(l*11)*.012;c.save();c.rotate(a);c.fillStyle='#120A26';c.beginPath();c.moveTo(0,-34);c.lineTo(352,0);c.lineTo(0,34);c.fill();c.fillStyle='#fff';c.beginPath();c.moveTo(0,-18);c.lineTo(322,0);c.lineTo(0,18);c.fill();c.restore();c.fillStyle='#120A26';c.beginPath();c.arc(0,0,62,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(0,0,34,0,7);c.fill();
    T('MENOS',-370,110,66);T('MÁS',370,110,66);c.restore()}
   if(l>q[1])pie('Según Reuters (11/12/2026). También pesaron los inventarios en alza.',1515)}},
 {entra:'telon',colorEntra:'#2B1055',efectos:q=>[[q[1]-.1,'stamp',.5],[q[2],'sub_drop',.6]],
  dibujo(l,q){desierto(l);A.bomba(c,300,1330,.9,l*2.4);A.bomba(c,820,1240,.5,l*2.4+2,'#C24A63');
   T('PETROLERAS',540,215,150,{p:pop(l,0,.7)});[['EXXON','-5,3%',275],['CHEVRON','-5,5%',808]].forEach(([a,b,x],i)=>{const at=q[1]+i*.3;T(a,x,415,92,{max:430,p:pop(l,at)});const y=l>q[2]?Math.sin((l-q[2])*30)*10*Math.exp(-(l-q[2])*4):0;tag(b,x,575+y,150,'#F0432E','#fff',{p:pop(l,at+.12),a:i?.03:-.03,max:450})});pie('Variación de la acción, viernes 11/12/2026.',1515)}},
 {entra:'barrido',colorEntra:'#1583D6',efectos:q=>[[q[1],'whoosh',.6],[q[2],'riser',.4],[q[3],'chime',.55]],
  dibujo(l,q){B.cielo(['#0F6FC9','#5CC0F4','#DDF5FF']);B.brillo(900,300,500,'#FFF6CF',.8);for(let i=0;i<9;i++)A.nube(c,1300-((i*337+l*(120+i%3*110))%1700),620+(i*211%760),.7+(i%3)*.3,'#fff',.85);
   const u=ez(l,q[1]-.1,1.3,Easing.easeOutCubic),x=lerp(-420,520,u),y=lerp(1330,1010,u)+Math.sin(l*2.2)*14;c.strokeStyle='rgba(255,255,255,.75)';c.lineWidth=22;c.lineCap='round';c.beginPath();c.moveTo(x-1000,y+460);c.quadraticCurveTo(x-600,y+190,x-370,y+84);c.stroke();A.avion(c,x,y,1.02,{a:lerp(-.24,-.12,u)});
   T('AEROLÍNEAS',540,195,140,{p:pop(l,0,.7)});if(l>q[2]-.05){T('UNITED',540,390,100,{p:pop(l,q[2])});T('+'+num(cuenta(l,q[2]+.1,.75,10.8),1)+'%',540,585,280,{p:pop(l,q[2]),color:'#7DFFB0'})}if(l>q[3]+.7)tag('AMERICAN: +9,3%',540,810,78,'#0E9F5B','#fff',{p:pop(l,q[3]+.7),a:-.02});pie('Variación de la acción, viernes 11/12/2026.',1515)}},
 {entra:'destello',efectos:q=>[[q[1],'pop',.5],[q[2],'stamp',.6],[q[2]+.6,'data_tick',.4]],
  dibujo(l,q){B.cielo(['#0C5C57','#17917F','#8FE0B8']);B.ciudad(1180,'#0E6F66','rgba(255,240,170,.35)',5);B.piso(1180,['#2C4A52','#16282F']);A.surtidor(c,250,1330,1.12,{});
   T('GASTOS DE UNITED',540,185,112,{p:pop(l,0,.7)});if(l>q[1])T(num(cuenta(l,q[1],q[2]-q[1]+.4,29.5),1)+'%',540,425,270,{color:'#FFD23F',p:pop(l,q[1])});if(l>q[2])T('ES COMBUSTIBLE',540,650,120,{p:pop(l,q[2])});
   // tanque: 100 litros de gasto, 29,5 son combustible
   const h=560,y0=1330,x0=560;A.rr(c,x0-14,y0-h-14,408,h+28,36,'#0D1B22');[['COMBUSTIBLE 29,5%',.295,'#FFD23F','#1A0E1E',q[1]],['SUELDOS 30,2%',.302,'#5AA9E6','#fff',q[2]+.5],['RESTO 40,3%',.403,'#C9D6DF','#1A0E1E',q[2]+.8]].reduce((y,[s,v,k,f,at])=>{const a=h*v*ez(l,at,.5);if(a>4){A.rr(c,x0,y-a+3,380,a-6,14,k);if(a>90)T(s,x0+190,y-a/2,52,{color:f,stroke:null,max:340})}return y-a},y0);
   pie('Un año antes: 21,7%. Fuente: United, informe 10-Q (jul.–sep.).',1515)}},
 {entra:'circulo',colorEntra:'#120A26',efectos:q=>[[q[1],'chime',.45],[q[2],'sub_drop',.5],[q[3],'stamp',.55]],
  dibujo(l,q){B.mitades(['#8E1330','#E0483A'],['#0B6B53','#25B37E']);const m=ez(l,q[2]-.1,.45,Easing.easeInOutCubic);
   if(l>q[2]-.1){A.bomba(c,285,1330,.68,l*2.4);A.avion(c,815,1180+Math.sin(l*2.3)*12,.5,{a:-.12});T('PETROLERAS',270,590,84,{p:pop(l,q[2]),max:470});T('MENOS',270,740,150,{p:pop(l,q[2]+.1),color:'#FFD23F'});T('INGRESOS',270,890,104,{p:pop(l,q[2]+.2),max:470})}
   if(l>q[3]-.1){T('AEROLÍNEAS',810,590,84,{p:pop(l,q[3]),max:470});T('MENOS',810,740,150,{p:pop(l,q[3]+.1),color:'#FFD23F'});T('COSTOS',810,890,104,{p:pop(l,q[3]+.2),max:470})}
   A.barril(c,540,lerp(1190,500,m),lerp(1.35,.5,m)*Math.min(1,.7+.3*sp(l,0)),{a:Math.sin(l*2.5)*.05});if(m<1){c.save();c.globalAlpha=1-m;T('EL MISMO BARRIL',540,240,150,{p:pop(l,0,.7)});if(l>q[1])tag('MÁS BARATO',540,440,140,'#FFD23F','#1A0E1E',{p:pop(l,q[1]),a:-.04});c.restore()}
   pie('Son movimientos de un solo día.',1515)}},
 {entra:'telon',colorEntra:'#2B1055',efectos:q=>[[q[3],'chime',.5]],dibujo(l){desierto(l);A.bomba(c,260,1290,.6,l*2.4);A.barril(c,800,1300,.62,{a:.04});A.barril(c,640,1310,.5,{color:'#E8542F'})}},
];
