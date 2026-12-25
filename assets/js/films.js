/* Chayamughi films page: film player */

const FILMS=[["Aarathi & Deepu", "Namboothiri wedding", "5-Ut4NOBX_8"], ["Sreedevi & Arjun", "Namboothiri wedding", "40DfG5k5qCc"], ["Nayana & Manu", "Namboothiri wedding", "lcs1MIKlKq4"], ["Indu & Sukanth", "Namboothiri wedding", "klALij3C4mI"], ["Aswathy & Abhiram", "Namboothiri wedding", "g0BaI68k_M8"]];
(function(){
  const pm=document.getElementById('pm'),scr=document.getElementById('pmScreen');let i=0,last=null;
  function load(n){i=(n+FILMS.length)%FILMS.length;const f=FILMS[i];
    scr.innerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${f[2]}?autoplay=1&rel=0" title="${f[0]}: wedding highlights" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
    document.getElementById('pmTitle').textContent=f[0];document.getElementById('pmSub').textContent=f[1]+' · '+(i+1)+' of '+FILMS.length;}
  function open(n){last=document.activeElement;load(n);pm.classList.add('open');pm.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';document.getElementById('pmX').focus();}
  function close(){pm.classList.remove('open');pm.setAttribute('aria-hidden','true');scr.innerHTML='';document.body.style.overflow='';if(last)last.focus();}
  document.querySelectorAll('[data-f]').forEach(b=>b.addEventListener('click',()=>open(+b.dataset.f)));
  document.getElementById('pmX').onclick=close;
  document.getElementById('pmPrev').onclick=()=>load(i-1);
  document.getElementById('pmNext').onclick=()=>load(i+1);
  pm.addEventListener('click',e=>{if(e.target===pm)close();});
  document.addEventListener('keydown',e=>{if(!pm.classList.contains('open'))return;if(e.key==='Escape')close();});
})();
