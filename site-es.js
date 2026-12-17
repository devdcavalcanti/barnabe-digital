{
'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),sv=(p,a,b)=>{const t=cl((p-a)/(b-a));return t*t*(3-2*t)},mix=(a,b,t)=>a+(b-a)*t;
const calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;
let fila=false;const ZAP='https://wa.me/5581988584466',zap=t=>ZAP+'?text='+encodeURIComponent(t);

/* ---- dados: tabela de preços Barnabé Digital, coluna Recife/NE, revisão 12/12/2026 ---- */
const PLANOS=[
 {n:'Sitio Esencial',s:'Para empezar bien',e:'1.500',m:'149',i:['Una página con efectos de desplazamiento','Versión para celular','WhatsApp con mensaje listo','SEO básico','Por mes: alojamiento, dominio, conexión segura, copia de seguridad y 1 ajuste pequeño']},
 {n:'Sitio Completo',s:'El más elegido',c:'meio',e:'2.700',m:'249',i:['Todo lo del Esencial','Un recurso especial: simulador, catálogo, menú o galería','Por mes: hasta 4 actualizaciones de catálogo y monitoreo']},
 {n:'Sitio Completo + Barnabé',s:'Sitio y atención juntos',c:'cheio',e:'3.500',m:'549',i:['Todo lo del Sitio Completo','Atención con IA las 24 h en WhatsApp','Resuelve dudas, informa horario y precios','Llama a una persona cuando hace falta','R$ 400 menos de entrada que contratarlo por separado']}];
const OUTROS=[['Solo la atención: Barnabé Esencial','R$ 1.200 + R$ 397/mes','IA en WhatsApp'],['Solo la atención: Barnabé Completo','R$ 1.900 + R$ 597/mes','WhatsApp e Instagram, agenda horarios, envía catálogo e informe mensual'],['Sitio institucional, hasta 5 páginas','R$ 4.500 + R$ 299/mes','Listo en 15 a 20 días hábiles después de recibir fotos y textos'],['Catálogo con pedido por WhatsApp','R$ 3.900 + R$ 299/mes','Carrito que envía el pedido listo, sin pago en línea'],['Mantenimiento y seguridad de un sitio que ya existe','R$ 300 + R$ 249/mes','Actualizaciones, copia de seguridad, firewall y monitoreo, con autorización del dueño'],['Diagnóstico de seguridad','R$ 490','Informe en PDF. El valor se convierte en descuento si contratas el mantenimiento']];
$('#planos').innerHTML=PLANOS.map(p=>`<article class="plano ${p.c||''}"><p class="selo">${p.s}</p><h3>${p.n}</h3><p class="apartir">Desde</p><b>R$ ${p.e}</b><p class="mes">+ R$ ${p.m} por mes</p><ul>${p.i.map(x=>`<li>${x}</li>`).join('')}</ul><a class="bt" href="#pedido" data-p="${p.n}">Elegir este</a></article>`).join('');
$('#outros').innerHTML=OUTROS.map(o=>`<p><span><b>${o[0]}</b></span><strong>${o[1]}</strong><span>${o[2]}</span></p>`).join('');

/* ---- fotos: carregador e enquadramento comuns às cenas ---- */
const foto=(src,ok)=>{const m=new Image();m.onload=ok;m.src=src;return m},tem=m=>m&&m.complete&&m.naturalWidth;
const tela=c=>{const w=c.clientWidth,h=c.clientHeight,d=Math.min(2,devicePixelRatio||1);if(c.width!==Math.round(w*d)||c.height!==Math.round(h*d)){c.width=Math.round(w*d);c.height=Math.round(h*d)}const x=c.getContext('2d');x.setTransform(d,0,0,d,0,0);x.imageSmoothingQuality='high';return[x,w,h]};

/* ---- abertura: a porta desce, anoitece e a loja reabre ---- */
const hero=$('.hero'),cena=$('#cena'),falas=$$('.fala'),fone=$('#fone'),msgs=$$('.m'),topo=$('#topo'),dica=$('.dica'),flut=$('#flut');
const FW=1920,FH=1086,VAO=[957,63,711,844],F={};let vh=innerHeight,estreito=false;
F.tarde=foto('../cena/tarde.webp',()=>{pede();for(const n of['porta','noite','manha'])F[n]=foto(`../cena/${n}.webp`,()=>pede())});
const medir=()=>{vh=$('.palco').clientHeight;const w=$('.palco').clientWidth;estreito=w<=900||w/vh<=1.1};
const prog=s=>{const b=s.getBoundingClientRect();return cl(-b.top/Math.max(1,b.height-vh))};
function pintaCena(p){
 const[c,w,h]=tela(cena);if(!tem(F.tarde))return;
 const z=1+.07*sv(p,0,1);let e,x,y;
 if(estreito){e=Math.max(w/1350,Math.min(w/900,(h-300)/FH))*z;x=w/2-1245*e;y=h-FH*e}
 else{e=Math.max(w/FW,h/FH)*z;x=Math.min(0,Math.max(w-FW*e,.46*w-780*e));y=(h-FH*e)*.62}
 const quadro=(m,a)=>{if(!tem(m)||a<=.003)return;c.globalAlpha=a;
  if(y>0){c.drawImage(m,0,0,740,860,0,0,w,y+140);}
  c.drawImage(m,x,y,FW*e,FH*e);c.globalAlpha=1};
 const porta=(s,a)=>{if(!tem(F.porta)||a<=0)return;const[X,Y,L,A]=VAO,v=A*(.148+.852*s);c.save();c.beginPath();c.rect(x+X*e,y+Y*e,L*e,v*e);c.clip();c.globalAlpha=a;c.drawImage(F.porta,x+X*e,y+(Y+v-A)*e,L*e,A*e);
  c.globalAlpha=a*.5;const g=c.createLinearGradient(0,y+Y*e,0,y+(Y+60)*e);g.addColorStop(0,'#000');g.addColorStop(1,'#0000');c.fillStyle=g;c.fillRect(x+X*e,y+Y*e,L*e,60*e);if(p>.65){c.globalAlpha=a*.17;c.fillStyle='#CFC6C8';c.fillRect(x+X*e,y+Y*e,L*e,v*e)}c.restore()};
 const cedo=p<.65,s=cedo?sv(p,.17,.36):1-sv(p,.86,.96),n=cedo?sv(p,.32,.46):1-sv(p,.8,.9);
 quadro(cedo?F.tarde:(tem(F.manha)?F.manha:F.tarde),1);if(s>.001)porta(s,cl(s/.05));quadro(F.noite,n);
 if(y>0){const g=c.createLinearGradient(0,y-10,0,y+150);const k=cedo?mix(24,9,n):mix(48,9,n);g.addColorStop(0,`rgba(${k},${k-1},${k},0)`);g.addColorStop(.12,`rgba(${k},${k-1},${k},.96)`);g.addColorStop(1,`rgba(${k},${k-1},${k},0)`);c.fillStyle=g;c.fillRect(0,y-10,w,160);
  const t=c.createLinearGradient(0,0,0,y+60);t.addColorStop(0,'rgba(10,10,12,.55)');t.addColorStop(1,'rgba(10,10,12,.1)');c.fillStyle=t;c.fillRect(0,0,w,y+60)}
 else{const g=c.createLinearGradient(0,0,w*.6,0);g.addColorStop(0,'rgba(10,10,12,.5)');g.addColorStop(1,'rgba(10,10,12,0)');c.fillStyle=g;c.fillRect(0,0,w,h);const t=c.createLinearGradient(0,0,0,130);t.addColorStop(0,'rgba(10,10,12,.72)');t.addColorStop(1,'rgba(10,10,12,0)');c.fillStyle=t;c.fillRect(0,0,w,130)}
}
function pintaHero(p){
 pintaCena(p);
 for(const x of falas){const a=+x.dataset.de,b=+x.dataset.ate,o=(a?sv(p,a-.035,a+.02):1)*(1-sv(p,b,b+.04));x.style.opacity=o;x.style.visibility=o>.02?'visible':'hidden';x.style.transform=`translateY(${a&&p<a+.02?(1-o)*26:(o-1)*26}px)`}
 const q=sv(p,.47,.54)*(1-sv(p,.81,.86));fone.style.opacity=q;fone.style.visibility=q>.02?'visible':'hidden';fone.style.transform=`translateY(${(1-q)*(p<.65?90:-60)}px)`;
 msgs.forEach((m,i)=>m.classList.toggle('on',p>[.53,.57,.605,.65,.69,.745][i]));
 dica.style.opacity=1-sv(p,.02,.06);
}

/* ---- gatinho: 48 quadros, carregados só perto da seção ---- */
const demo=$('#demo'),cv=$('#gato'),cx=cv.getContext('2d'),Q=48,qs=[];let pronto=false,ult=-1;
const desenha=i=>{let k=i;while(k>=0&&!(qs[k]&&qs[k].complete&&qs[k].naturalWidth))k--;if(k<0||k===ult)return;ult=k;cx.drawImage(qs[k],0,0,960,540)};
const carrega=()=>{if(pronto)return;pronto=true;for(let i=0;i<Q;i++){const m=new Image();m.onload=()=>{ult=-1;pinta()};m.src=`../gato/${String(i).padStart(2,'0')}.webp`;qs.push(m)}};
const olho=new IntersectionObserver(r=>{if(r.some(x=>x.isIntersecting)){carrega();olho.disconnect()}},{rootMargin:'120% 0px'});olho.observe(demo);
const LG=['Un poquito de curiosidad.','Un salto de valentía.','Mucho amor en el camino.'],lg=$('#lg');let lgi=-1;
function pintaGato(p){const i=Math.round(cl((p-.04)/.9)*(Q-1));desenha(i);const k=i<14?0:i<26?1:2;if(k!==lgi){lgi=k;lg.textContent=LG[k];lg.classList.toggle('n',i>=26)}$('#prog').style.transform=`scaleX(${p})`}

/* ---- ramos: peças recortadas das fotos; r = lugar na foto, d = centro final, e = escala final, t = trecho da rolagem ---- */
const R=[
{n:'Hamburguesería',k:'burger',W:1920,H:1086,f:1414,q:1000,l:780,cor:'#262322',t:'#FFF4E8',h:'La hamburguesa se arma con el hambre del cliente',p:'Cada ingrediente cae en su lugar mientras la persona desliza. Al final, el menú y el botón para pedir.',z:'una hamburguesería',
 s:[['carne',[1169,691,517,131],[1414,795],1.07,[.08,.24]],['queijo',[1172,558,505,127],[1414,755],1.08,[.2,.38]],['tomate',[1187,444,460,99],[1420,706],1.1,[.34,.52]],['alface',[1154,263,528,163],[1414,646],1.17,[.48,.66]],['pao',[1183,63,472,197],[1414,521],1.13,[.62,.8]]]},
{n:'Óptica',k:'oculos',W:1920,H:1086,f:1364,q:880,l:1010,cor:'#DDBF93',t:'#17130F',h:'La montura se encaja, pieza por pieza',p:'Lentes y patillas se juntan en el centro de la pantalla. Después, los modelos, la reserva del examen y la dirección.',z:'una óptica',
 s:[['hastee',[895,219,468,102],[1046,724],.15,[.44,.78],1],['hasted',[1378,220,482,101],[1684,724],.15,[.44,.78],1],['lentee',[1021,344,283,205],[1178,702],.95,[.08,.4]],['lented',[1421,344,284,204],[1551,702],.95,[.14,.46]]]},
{n:'Escuela',k:'robo/',W:1344,H:752,f:896,q:700,l:420,cor:'#FCEBD6',t:'#17130F',h:'La clase de robótica cobra vida',p:'El robot aparece en partes y queda listo frente a los padres. Después, los grupos y la reserva de la visita.',z:'una escuela',
 s:[['pilhas',[808,396,218,107],[912,520],1.08,[.08,.24]],['placa',[808,312,234,86],[906,480],1.17,[.22,.38]],['fios',[820,246,225,60],[906,446],.92,[.36,.52]],['sensor',[860,140,145,105],[896,390],1.2,[.5,.66]],['garra',[835,20,210,125],[824,574],1.21,[.62,.8]]]}];
const ram=$('#ramos'),mesa=$('#mesa'),abas=$('.abas');let ra=0,pr=0,alvo=0,deF=0,iniF=0,iniA=0;
abas.innerHTML=R.map((r,i)=>`<button role="tab" id="aba${i}" aria-controls="mesa" type="button">${r.n}</button>`).join('');
const bts=[...abas.children];
const buscar=i=>{const r=R[i];if(r.img)return;const g=n=>foto(`../cena/${r.k}${r.k.endsWith('/')?'':'-'}${n}.webp`,()=>pede());r.img={base:g('base'),fim:g(r.k==='robo/'?'final':'fim')};for(const s of r.s)r.img[s[0]]=g(s[0])};
function ramo(i,anima){ra=i;const r=R[i];buscar(i);ram.style.setProperty('--rc',r.cor);ram.style.setProperty('--rt',r.t);ram.classList.toggle('esc',r.t==='#FFF4E8');
 bts.forEach((b,j)=>{b.setAttribute('aria-selected',j===i);b.tabIndex=j===i?0:-1});$('#rh').textContent=r.h;$('#rp').textContent=r.p;$('#rz').href=zap(`¡Hola, Daniel! Vi en el sitio el concepto de ${r.z} y quiero uno así para mi negocio.`);
 mesa.setAttribute('aria-label',`Foto de ${r.z} que se arma pieza por pieza con el desplazamiento`);alvo=deF=0;iniA=anima&&!calmo?performance.now():0;pede()}
/* borda da foto suavizada, para continuar o fundo sem riscos */
const fx=new WeakMap();const faixa=(m,y)=>{let o=fx.get(m);if(!o)fx.set(m,o={});if(!o[y]){const a=document.createElement('canvas');a.width=40;a.height=2;const c=a.getContext('2d');c.imageSmoothingQuality='high';c.drawImage(m,0,y,m.naturalWidth,6,0,0,40,2);o[y]=a}return o[y]};
const lado=m=>{let o=fx.get(m);if(!o)fx.set(m,o={});if(!o.v){const a=document.createElement('canvas');a.width=2;a.height=36;const c=a.getContext('2d');c.imageSmoothingQuality='high';c.drawImage(m,0,0,24,m.naturalHeight,0,0,2,36);o.v=a}return o.v};
function montar(){
 const[c,w,h]=tela(mesa),r=R[ra],I=r.img;if(!I||!tem(I.base))return;
 const tA=iniA?cl((performance.now()-iniA)/1500):1;if(iniA){if(tA<1)pede();else iniA=0}
 const p=Math.min(cl(pr/.8),tA),{W,H}=r;let e,x,y;
 if(w<=900||w/h<=1.1){const a=ram.querySelector('.rtx').getBoundingClientRect().bottom-mesa.getBoundingClientRect().top+6;e=Math.min(w/r.l,(h-a-84)/(H*.96));y=h-84-H*e;x=Math.max(w/2-r.f*e,w-W*e)}
 else{e=Math.min((h-66)/H,w*.53/(W-r.q));x=w-W*e;y=h-H*e}
 const fundo=m=>{const L=W*e,A=H*e;if(y>0)c.drawImage(faixa(m,0),Math.min(0,x),0,Math.max(w,x+L)-Math.min(0,x),y+1);if(y+A<h)c.drawImage(faixa(m,H-6),x,y+A-1,L,h-y-A+2);c.drawImage(m,x,y,L,A);if(x>0)c.drawImage(lado(m),0,y,x+1,A);if(x+L<w)c.drawImage(m,W-4,0,4,H,x+L-1,0,w-x-L+2,h)};
 const q=p>.84&&tem(I.fim)?1:0,ag=performance.now();let f=deF+(alvo-deF)*cl((ag-iniF)/380);if(q!==alvo){deF=f;alvo=q;iniF=ag}if(calmo)f=q;else if(f!==alvo)pede();
 c.fillStyle=r.cor;c.fillRect(0,0,w,h);fundo(I.base);
 if(f<1)for(const[n,b,d,es,t,fx]of r.s){const m=I[n];if(!tem(m))continue;const k=sv(p,t[0],t[1]),ox=b[0]+b[2]/2,oy=b[1]+b[3]/2,mx=mix(ox,d[0],k),my=mix(oy,d[1],fx?k*k:k),sx=mix(1,es,fx?Math.pow(k,1.5):k)*e,sy=fx?e:sx;
  if(fx)c.globalAlpha=1-sv(k,.86,1);c.drawImage(m,x+mx*e-b[2]/2*sx,y+my*e-b[3]/2*sy,b[2]*sx,b[3]*sy);c.globalAlpha=1}
 if(f>0){c.globalAlpha=f;fundo(I.fim);c.globalAlpha=1}
}
bts.forEach((b,i)=>{b.addEventListener('click',()=>ramo(i,true));b.addEventListener('keydown',v=>{const d={ArrowRight:1,ArrowLeft:-1}[v.key];if(d){const j=(i+d+3)%3;ramo(j,true);bts[j].focus()}})});

/* ---- laço: só recalcula quando rola ---- */
function pinta(){const hb=hero.getBoundingClientRect().bottom;if(hb>-50)pintaHero(prog(hero));
 topo.classList.toggle('cheio',hb<=70);flut.classList.toggle('on',ram.getBoundingClientRect().bottom<vh*.4&&$('#pedido').getBoundingClientRect().top>vh*.8);
 pintaGato(prog(demo));const b=ram.getBoundingClientRect();pr=cl(-b.top/Math.max(1,b.height-vh));if(b.top<vh&&b.bottom>0)montar()}
function pede(){if(!fila){fila=true;requestAnimationFrame(()=>{fila=false;pinta()})}}
medir();ramo(0);pinta();new IntersectionObserver((r,o)=>{if(r[0].isIntersecting){buscar(1);buscar(2);o.disconnect()}}).observe(ram);addEventListener('scroll',pede,{passive:true});addEventListener('resize',()=>{medir();pede()});

/* ---- pedido: monta a mensagem no navegador, nada é enviado a servidor ---- */
const v=i=>$('#f-'+i).value.trim(),env=$('#enviar');
const msg=()=>{const L=['¡Hola, Daniel! Vi el sitio de Barnabé y quiero una demo.'];if(v('nome'))L.push('Nome: '+v('nome'));if(v('neg'))L.push('Negocio: '+v('neg'));if(v('ramo'))L.push('Sector: '+v('ramo'));L.push('Busco: '+v('pac'));if(v('obj'))L.push('Objetivo del sitio: '+v('obj'));env.href=zap(L.join('\n'))};
$('#form').addEventListener('input',msg);$('#form').addEventListener('submit',x=>{x.preventDefault();msg();env.click()});msg();
$('#planos').addEventListener('click',x=>{const a=x.target.closest('[data-p]');if(a){$('#f-pac').value=a.dataset.p;msg()}});
}
