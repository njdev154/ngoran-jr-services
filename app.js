
const accueil=!!document.getElementById('f'),$=i=>document.getElementById(i)||document.createElement('div'),t=$('t'),calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const info={'Site vitrine':['Site vitrine','la devanture de votre boutique, mais sur Internet.','v'],'Site web complet':['Site web complet','un site où vos clients font des actions. Exemple : un salon de coiffure où l’on réserve en ligne, et où vous voyez vos rendez-vous.','w'],'Maquette':['Maquette','le dessin de votre site, pour le corriger avant de le construire.','m'],'Logo':['Logo','le petit signe qui permet de vous reconnaître.','g'],'Affiche':['Affiche','une image qui annonce une offre ou un événement.','f'],'CV':['CV (curriculum vitae)','une page qui résume vos études et vos expériences.','c']};
[['Site vitrine','Présentez votre boutique ou votre activité en ligne.',['Vos produits ou services','Adapté au téléphone','Bouton pour vous contacter'],'un site vitrine pour mon activité : '],['Site web complet','Un site vitrine montre. Un site complet travaille pour vous.',['Réservations ou commandes','Espace privé pour le gérant','Liste de vos clients ou produits'],'un site web complet pour : '],['Maquette','Voyez le résultat avant le développement.',['Écrans de site ou d’application','Parcours de vos utilisateurs','Modifiable avant de coder'],'une maquette pour : '],['Logo','Une image qu’on reconnaît.',['Couleurs et style choisis avec vous','Pour vos réseaux et supports'],'un logo pour : '],['Affiche','Annoncez une offre ou un événement.',['Pour WhatsApp et Facebook','Ou pour impression'],'une affiche pour : '],['CV','Un CV clair pour un stage ou un emploi.',['Vos informations bien organisées','Fichier PDF'],'un CV pour : ']].forEach(([n,d,l,m])=>{
const set=()=>{if(!accueil){try{sessionStorage.setItem('service',n)}catch(e){}location.href='index.html';return}$('def').textContent=info[n][0]+' : '+info[n][1];t.value='Bonjour Junior, je voudrais '+m;for(const x of $('c').children)x.classList.toggle('on',x.textContent==n);t.focus({preventScroll:true});$('f').scrollIntoView({block:'center'})};
const b=document.createElement('button');b.type='button';b.textContent=n;b.onclick=set;b.onpointerenter=()=>$('def').textContent=info[n][0]+' : '+info[n][1];$('c').append(b);
const a=document.createElement('article');a.className='card r svc';a.innerHTML=`<div class="demo ${info[n][2]}" aria-hidden="true"><u></u><u></u><u></u></div><h3>${info[n][0]}</h3><p><strong>En clair :</strong> ${info[n][1]}</p><p>${d}</p><ul>${l.map(x=>'<li>'+x).join('')}</ul><button type="button">Demander ce service</button>`;a.querySelector('button').onclick=set;a.querySelector('h3').onclick=()=>a.classList.toggle('open');$('s').append(a)});
$('f').onsubmit=e=>{e.preventDefault();if(!t.value.trim()){$('h').textContent='Écrivez d’abord votre besoin.';t.focus();return}open('https://wa.me/2250161506296?text='+encodeURIComponent(t.value),'_blank')};
const ex=['J’ai une boutique de vêtements et je veux être visible en ligne…','Je veux un logo pour mon restaurant…','J’ai besoin d’un CV pour un stage…'];let i=0,k=0;
if(calm)t.placeholder=ex[0];else setInterval(()=>{const s=ex[i];t.placeholder=s.slice(0,++k);if(k>s.length+30){k=0;i=(i+1)%3}},55);
$('band').innerHTML+=$('band').innerHTML;
const bg=$('burger'),menu=$('menu'),ouvrir=o=>{menu.classList.toggle('open',o);bg.classList.toggle('x',o);bg.setAttribute('aria-expanded',o)};bg.onclick=()=>ouvrir(!menu.classList.contains('open'));menu.onclick=()=>ouvrir(false);addEventListener('keydown',e=>e.key==='Escape'&&ouvrir(false));
const o=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('v')),{threshold:.12});document.querySelectorAll('.r').forEach(x=>o.observe(x));
if(!calm&&matchMedia('(hover:hover)').matches){document.querySelectorAll('.card').forEach(c=>{c.onpointermove=e=>{const r=c.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;c.style.setProperty('--x',x+'px');c.style.setProperty('--y',y+'px');c.style.transform=`perspective(800px) rotateX(${(.5-y/r.height)*7}deg) rotateY(${(x/r.width-.5)*7}deg) translateY(-8px)`};c.onpointerleave=()=>c.style.transform=''});
document.querySelectorAll('.btn').forEach(b=>{b.onpointermove=e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.2}px,${(e.clientY-r.top-r.height/2)*.3}px)`};b.onpointerleave=()=>b.style.transform=''})}

/* lettres qui bougent sous le curseur */
document.querySelectorAll('h1 span,h2').forEach(h=>{const txt=h.textContent;h.setAttribute('aria-label',txt);h.innerHTML=txt.split(' ').map(w=>'<span class="wd" aria-hidden="true">'+[...w].map(c=>'<span class="l">'+c+'</span>').join('')+'</span>').join(' ')});
/* la zone de saisie reconnaît le service */
const mots=[/vitrine|boutique|en ligne|commerce/,/application|gestion|réservation|complet/,/maquette|écran/,/logo|identité/,/affiche|flyer|annonce|promo/,/\bcv\b|stage|emploi/];
t.addEventListener('input',()=>{const v=t.value.toLowerCase(),f=[];[...$('c').children].forEach((b,i)=>{const h=mots[i].test(v);b.classList.toggle('hint',h);h&&f.push(b.textContent)});$('h').textContent=f.length?'Service repéré : '+f.join(', ')+'.':'Votre message part sur mon WhatsApp.'});
/* progression */
const suivre=()=>{const d=document.documentElement;$('bar').style.transform=`scaleX(${scrollY/(d.scrollHeight-innerHeight||1)})`};addEventListener('scroll',suivre,{passive:true});suivre();
/* curseur contextuel, comme sur le portfolio */
if(!calm&&matchMedia('(pointer:fine)').matches){const c=$('cur'),p=$('dot');let x=0,y=0,a=0,b=0;
addEventListener('pointermove',e=>{x=e.clientX;y=e.clientY;document.body.classList.add('on-cur');p.style.left=x+'px';p.style.top=y+'px';const el=e.target,say=el.closest('.card');const link=el.closest('a,button,summary');c.classList.toggle('link',!!link);c.classList.toggle('say',!!say&&!link);c.textContent=say&&!link?(say.classList.contains('shot')?'Aperçu':'Choisir'):''});
document.documentElement.onpointerleave=()=>document.body.classList.remove('on-cur');
(function suit(){a+=(x-a)*.18;b+=(y-b)*.18;c.style.left=a+'px';c.style.top=b+'px';requestAnimationFrame(suit)})();
/* une carte de service se choisit d'un clic */
document.querySelectorAll('#s .card').forEach(k=>k.onclick=e=>{e.target.closest('button')||k.querySelector('button').click()})}

/* service choisi depuis la page Services */
if(accueil){try{const v=sessionStorage.getItem('service');sessionStorage.removeItem('service');[...$('c').children].find(b=>b.textContent===v)?.click()}catch(e){}}
