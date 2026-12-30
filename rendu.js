// Mise en page des articles (utilisée par le site et par l'atelier)
function el(tag,txt,cls){const e=document.createElement(tag);if(cls)e.className=cls;if(txt){txt.split(/==(.+?)==/).forEach((t,i)=>e.append(i%2?el('mark',t):t))}return e}
function rendre(a){
  const m=el('main','','page art'),art=el('article','','paper sheet tape');
  m.id=a.id;m.dataset.titre=a.titre;m.hidden=true;
  const r=el('a','← tous les articles','chip');r.href='#articles';m.append(r,art);
  if(a.image){const i=el('img');i.src=a.image;i.alt='';art.append(i)}
  art.append(el('h1',a.titre));
  let liste=null;
  for(const brut of a.texte.split('\n')){
    const l=brut.trim();
    const puce=l.match(/^[-–—•]\s*(.*)/);
    if(puce){if(!liste){liste=el('ul');art.append(liste)}liste.append(el('li',puce[1]));continue}
    liste=null;if(!l)continue;
    const [,s,t]=l.match(/^(##|!!|>|›|»|~)?\s*(.*)/);
    if(s=='##')art.append(el('h2',t));
    else if(s=='!!')art.append(el('div',t,'shout'));
    else if(s=='~')art.append(el('p',t,'tag'));
    else if(s)art.append(el('span',t,'note'));
    else art.append(el('p',l));
  }
  const src=(a.sources||'').split('\n').filter(x=>x.trim());
  if(src.length){const d=el('div','','sources'),u=el('ul');src.forEach(x=>u.append(el('li',x)));d.append(el('h3','Sources agrafées'),u);art.append(d)}
  return m;
}
const ytId=u=>(u.match(/(?:youtu\.be\/|[?&]v=|shorts\/)([\w-]{11})/)||[])[1];
// Vidéos et interviews : la plus récente en premier
const DEPART='https://youtu.be/0f9-5GBGFns?si=mlWFggJzr5hp3FPa';
function listeDe(c,type){
  const l=c[type]||[{id:'depart',titre:type=='videos'?'Vidéo':'Interview',lien:(c.liens||{})[type.slice(0,-1)]||DEPART,date:''}];
  return [...l].sort((a,b)=>(b.date||'').localeCompare(a.date||''));
}
