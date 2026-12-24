
const accueil=!!document.getElementById('f'),$=i=>document.getElementById(i)||document.createElement('div'),t=$('t'),calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const info={'Site vitrine':['Site vitrine','la devanture de votre boutique, mais sur Internet.','v'],'Site web complet':['Site web complet','un site où vos clients font des actions. Exemple : un salon de coiffure où l’on réserve en ligne, et où vous voyez vos rendez-vous.','w'],'Maquette':['Maquette','le dessin de votre site, pour le corriger avant de le construire.','m'],'Logo':['Logo','le petit signe qui permet de vous reconnaître.','g'],'Affiche':['Affiche','une image qui annonce une offre ou un événement.','f'],'CV':['CV (curriculum vitae)','une page qui résume vos études et vos expériences.','c']};
[['Site vitrine','Présentez votre boutique ou votre activité en ligne.',['Vos produits ou services','Adapté au téléphone','Bouton pour vous contacter'],'un site vitrine pour mon activité : '],['Site web complet','Un site vitrine montre. Un site complet travaille pour vous.',['Réservations ou commandes','Espace privé pour le gérant','Liste de vos clients ou produits'],'un site web complet pour : '],['Maquette','Voyez le résultat avant le développement.',['Écrans de site ou d’application','Parcours de vos utilisateurs','Modifiable avant de coder'],'une maquette pour : '],['Logo','Une image qu’on reconnaît.',['Couleurs et style choisis avec vous','Pour vos réseaux et supports'],'un logo pour : '],['Affiche','Annoncez une offre ou un événement.',['Pour WhatsApp et Facebook','Ou pour impression'],'une affiche pour : '],['CV','Un CV clair pour un stage ou un emploi.',['Vos informations bien organisées','Fichier PDF'],'un CV pour : ']].forEach(([n,d,l,m])=>{
const set=()=>{if(!accueil){try{sessionStorage.setItem('service',n)}catch(e){}location.href='index.html';return}$('def').textContent=info[n][0]+' : '+info[n][1];const base='Bonjour Junior, je voudrais ',v=t.value.trim();if(!v||(v.startsWith(base.trim())&&v.endsWith(':')))t.value=base+m;else if(v.startsWith(base.trim()))t.value=base+m+v.slice(v.indexOf(':')+1).trim();else t.value=v;[...$('c').children].forEach(x=>x.classList.remove('hint'));$('h').textContent='Service choisi : '+n+'.';for(const x of $('c').children)x.classList.toggle('on',x.textContent==n);t.focus({preventScroll:true});$('f').scrollIntoView({block:'center'})};
const b=document.createElement('button');b.type='button';b.textContent=n;b.onclick=set;b.onpointerenter=()=>$('def').textContent=info[n][0]+' : '+info[n][1];$('c').append(b);
const a=document.createElement('article');a.className='card r svc';a.innerHTML=`<div class="demo d-${info[n][2]}" aria-hidden="true"><u></u><u></u><u></u></div><h3>${info[n][0]}</h3><p><strong>En clair :</strong> ${info[n][1]}</p><p>${d}</p><ul>${l.map(x=>'<li>'+x).join('')}</ul><button type="button">Demander ce service</button>`;a.querySelector('button').onclick=set;a.querySelector('h3').onclick=()=>a.classList.toggle('open');$('s').append(a)});
$('f').onsubmit=e=>{e.preventDefault();if(!t.value.trim()){$('h').textContent='Écrivez d’abord votre besoin.';t.focus();return}open('https://wa.me/2250161506296?text='+encodeURIComponent(t.value),'_blank')};
const ex=['J’ai une boutique de vêtements et je veux être visible en ligne…','Je veux un logo pour mon restaurant…','J’ai besoin d’un CV pour un stage…'];let i=0,k=0;
if(calm)t.placeholder=ex[0];else setInterval(()=>{const s=ex[i];t.placeholder=s.slice(0,++k);if(k>s.length+30){k=0;i=(i+1)%3}},55);
$('band').innerHTML+=$('band').innerHTML;
const bg=$('burger'),menu=$('menu'),ouvrir=o=>{menu.classList.toggle('open',o);bg.classList.toggle('x',o);bg.setAttribute('aria-expanded',o)};bg.onclick=()=>ouvrir(!menu.classList.contains('open'));menu.onclick=()=>ouvrir(false);addEventListener('keydown',e=>e.key==='Escape'&&ouvrir(false));
const o=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('v')),{threshold:.12});document.querySelectorAll('.r').forEach(x=>o.observe(x));
if(!calm&&matchMedia('(hover:hover)').matches){document.querySelectorAll('.card').forEach(c=>{c.onpointermove=e=>{const r=c.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;c.style.setProperty('--x',x+'px');c.style.setProperty('--y',y+'px');c.style.transform=`perspective(800px) rotateX(${(.5-y/r.height)*7}deg) rotateY(${(x/r.width-.5)*7}deg) translateY(-8px)`};c.onpointerleave=()=>c.style.transform=''});
document.querySelectorAll('.btn').forEach(b=>{b.onpointermove=e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.2}px,${(e.clientY-r.top-r.height/2)*.3}px)`};b.onpointerleave=()=>b.style.transform=''})}

/* la zone de saisie reconnaît le service */
const mots=[/vitrine|boutique|en ligne|commerce/,/application|gestion|réservation|complet/,/maquette|écran/,/logo|identité/,/affiche|flyer|annonce|promo/,/\bcv\b|stage|emploi/];
t.addEventListener('input',()=>{const v=t.value.toLowerCase(),f=[];[...$('c').children].forEach((b,i)=>{const h=mots[i].test(v);b.classList.toggle('hint',h);h&&f.push(b.textContent)});$('h').textContent=f.length?'Service repéré : '+f.join(', ')+'.':'Votre message part sur mon WhatsApp.'});
/* progression */
const suivre=()=>{const d=document.documentElement;$('bar').style.transform=`scaleX(${scrollY/(d.scrollHeight-innerHeight||1)})`};addEventListener('scroll',suivre,{passive:true});suivre();
/* curseur contextuel, comme sur le portfolio */
if(!calm&&matchMedia('(pointer:fine)').matches){const c=$('cur'),p=$('dot');let x=0,y=0,a=0,b=0;
addEventListener('pointermove',e=>{x=e.clientX;y=e.clientY;document.body.classList.add('on-cur');p.style.left=x+'px';p.style.top=y+'px';const el=e.target,say=el.closest('.card');const link=el.closest('a,button,summary');c.classList.toggle('link',!!link);c.classList.toggle('say',!!say&&!link&&!say.classList.contains('shot'));c.textContent=say&&!link&&!say.classList.contains('shot')?'Choisir':''});
document.documentElement.onpointerleave=()=>document.body.classList.remove('on-cur');
(function suit(){a+=(x-a)*.18;b+=(y-b)*.18;c.style.left=a+'px';c.style.top=b+'px';requestAnimationFrame(suit)})();
/* une carte de service se choisit d'un clic */
document.querySelectorAll('#s .card').forEach(k=>k.onclick=e=>{e.target.closest('button')||k.querySelector('button').click()})}

/* service choisi depuis la page Services */
if(accueil){try{const v=sessionStorage.getItem('service');sessionStorage.removeItem('service');[...$('c').children].find(b=>b.textContent===v)?.click()}catch(e){}}

/* formulaire e-mail, copie du numéro et partage */
(()=>{const q=i=>document.getElementById(i),f=q('mail');if(!f)return;const etat=q('etat'),btn=f.querySelector('button');
f.onsubmit=async e=>{e.preventDefault();btn.disabled=true;etat.textContent='Envoi en cours…';
try{const r=await fetch(f.action,{method:'POST',body:new FormData(f),headers:{Accept:'application/json'}});if(!r.ok)throw 0;f.reset();etat.textContent='Message envoyé. Merci, je vous répondrai dès que possible.'}
catch(x){etat.textContent='L’envoi a échoué. Votre texte est conservé : réessayez ou écrivez-moi sur WhatsApp.'}btn.disabled=false};
const copie=async(v,b,ok)=>{const t=b.textContent;try{await navigator.clipboard.writeText(v);b.textContent=ok}catch(x){b.textContent=v}setTimeout(()=>b.textContent=t,2500)};
q('copier').onclick=e=>copie('0161506296',e.currentTarget,'Numéro copié');
q('partager').onclick=async e=>{const u='https://njdev154.github.io/ngoran-jr-services/';if(navigator.share){try{await navigator.share({title:'ngoran.jr services',url:u})}catch(x){}}else copie(u,e.currentTarget,'Lien copié')}})();
/* entrée animée au défilement : le contenu reste visible si le script échoue */
if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&'IntersectionObserver'in window){
const vus=new IntersectionObserver(l=>l.filter(e=>e.isIntersecting).forEach((e,i)=>{vus.unobserve(e.target);const g=e.target.matches('.voie:nth-child(odd),.faq>div:first-child,ol li:nth-child(odd)');
e.target.animate([{opacity:0,translate:g?'-40px 0':'0 45px',scale:.94},{opacity:1,translate:'0 0',scale:1}],{duration:750,delay:i*110,easing:'cubic-bezier(.2,.8,.2,1)',fill:'backwards'})}),{threshold:.15});
document.querySelectorAll('main h2,main section>p,.card,.voie,.panneau,.payer,ol li,.faq>div,details,.links a,.ask').forEach(x=>vus.observe(x))}
