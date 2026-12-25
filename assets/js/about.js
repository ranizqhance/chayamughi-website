/* Chayamughi about page */
/* ---- Count-up numbers ---- */
(function(){
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,fmt=n=>n.toLocaleString('en-IN');
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);
    const el=e.target,end=+el.dataset.count,suffix=end===20?'<sup>+</sup>':'';
    if(reduce){el.innerHTML=fmt(end)+suffix;return;}
    const t0=performance.now(),d=1600;
    (function tick(t){const p=Math.min(1,(t-t0)/d),v=Math.round(end*(1-Math.pow(1-p,3)));el.innerHTML=fmt(v)+(p===1?suffix:'');if(p<1)requestAnimationFrame(tick);})(t0);
  }),{threshold:.5});
  document.querySelectorAll('[data-count]').forEach(n=>io.observe(n));
})();

/* ---- Vanitha feature: stacked pages + lightbox ---- */
(function(){
  const press=document.getElementById('press');if(!press)return;
  const thumbs=[...press.querySelectorAll('.pages img')];
  const mag=press.querySelector('.mag');
  mag.querySelector('.m0').src=thumbs[0].src;mag.querySelector('.m2').src=thumbs[1].src;mag.querySelector('.m1').src=thumbs[3].src;
  const lb=document.getElementById('lb'),img=document.getElementById('lbImg'),cap=document.getElementById('lbCap');
  let i=0,last=null;
  function show(n){i=(n+thumbs.length)%thumbs.length;img.src=thumbs[i].src;img.alt=thumbs[i].alt;
    cap.textContent='Vanitha · '+thumbs[i].nextElementSibling.textContent+' · '+(i+1)+' of '+thumbs.length;}
  function open(n){last=document.activeElement;show(n);lb.classList.add('open');lb.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';document.getElementById('lbX').focus();}
  function close(){lb.classList.remove('open');lb.setAttribute('aria-hidden','true');document.body.style.overflow='';if(last)last.focus();}
  press.querySelectorAll('[data-page]').forEach(b=>b.addEventListener('click',()=>open(+b.dataset.page)));
  document.getElementById('lbX').onclick=close;
  document.getElementById('lbPrev').onclick=()=>show(i-1);
  document.getElementById('lbNext').onclick=()=>show(i+1);
  lb.addEventListener('click',e=>{if(e.target===lb)close();});
  document.addEventListener('keydown',e=>{if(!lb.classList.contains('open'))return;
    if(e.key==='Escape')close();if(e.key==='ArrowLeft')show(i-1);if(e.key==='ArrowRight')show(i+1);});
  let sx=null;lb.addEventListener('touchstart',e=>sx=e.touches[0].clientX,{passive:true});
  lb.addEventListener('touchend',e=>{if(sx===null)return;const dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>50)show(i+(dx<0?1:-1));sx=null;});
})();


/* ---- Our story: the frame follows the chapter you're reading, and turns to colour in 2016 ---- */
(function(){
  const chs=[...document.querySelectorAll('.os-ch')];if(!chs.length)return;
  const frame=document.getElementById('osFrame'),pic=document.getElementById('osPic'),strip=[...document.querySelectorAll('#osStrip li')];
  const yr=document.getElementById('osYear'),no=document.getElementById('osNo'),iso=document.getElementById('osIso');
  let cur=-1;
  function show(i){
    if(i===cur)return;cur=i;const c=chs[i];
    pic.innerHTML=c.querySelector('.os-art').innerHTML;
    const colour=c.classList.contains('colour');
    frame.classList.toggle('bw',!colour);
    iso.textContent=colour?'COLOUR':'ISO 50 · B&W';
    yr.textContent=c.querySelector('.os-tag').textContent;
    no.textContent='▸ '+String(i+1).padStart(2,'0')+'A';
    chs.forEach((x,j)=>x.classList.toggle('on',j===i));
    strip.forEach((s,j)=>{s.classList.toggle('on',j===i);s.classList.toggle('seen',j<i);});
  }
  function pick(){
    const mid=innerHeight*.5;let best=0,bd=1e9;
    chs.forEach((c,i)=>{const r=c.getBoundingClientRect(),d=Math.abs(r.top+r.height/2-mid);if(d<bd){bd=d;best=i;}});
    show(best);
  }
  addEventListener('scroll',pick,{passive:true});addEventListener('resize',pick);pick();
  strip.forEach((s,i)=>s.querySelector('button').addEventListener('click',()=>{
    const r=chs[i].getBoundingClientRect();scrollTo({top:scrollY+r.top+r.height/2-innerHeight/2,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
  }));
})();
