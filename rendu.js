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
    if(l.startsWith('- ')){if(!liste){liste=el('ul');art.append(liste)}liste.append(el('li',l.slice(2)));continue}
    liste=null;if(!l)continue;
    if(l.startsWith('## '))art.append(el('h2',l.slice(3)));
    else if(l.startsWith('!! '))art.append(el('div',l.slice(3),'shout'));
    else if(l.startsWith('> '))art.append(el('span',l.slice(2),'note'));
    else if(l.startsWith('~ '))art.append(el('p',l.slice(2),'tag'));
    else art.append(el('p',l));
  }
  const src=(a.sources||'').split('\n').filter(x=>x.trim());
  if(src.length){const d=el('div','','sources'),u=el('ul');src.forEach(x=>u.append(el('li',x)));d.append(el('h3','Sources agrafées'),u);art.append(d)}
  return m;
}
const ytId=u=>(u.match(/(?:youtu\.be\/|[?&]v=|shorts\/)([\w-]{11})/)||[])[1];
