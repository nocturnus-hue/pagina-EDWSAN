/* EDWSAN 3.0 — 3D por inclinación (no son modelos 3D rotables en 360°). */
(() => {
  const enabled = matchMedia('(hover:hover) and (pointer:fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!enabled) return;
  const clamp = (v,min,max) => Math.max(min,Math.min(max,v));
  const attach = (surface, target, maxX, maxY, lift) => {
    if (!surface || !target) return;
    let frame = 0, next = null;
    const update = () => {
      frame = 0;
      if (!next) return;
      const r = surface.getBoundingClientRect();
      const x = clamp((next.x-r.left)/r.width,0,1), y = clamp((next.y-r.top)/r.height,0,1);
      target.style.transform = `perspective(1100px) rotateX(${((.5-y)*maxX).toFixed(2)}deg) rotateY(${((x-.5)*maxY).toFixed(2)}deg) translateY(-${lift}px)`;
      target.style.setProperty('--mx',`${(x*100).toFixed(1)}%`);
      target.style.setProperty('--my',`${(y*100).toFixed(1)}%`);
      target.classList.add('is-tilting');
    };
    surface.addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse') return;
      next = {x:e.clientX,y:e.clientY};
      if (!frame) frame = requestAnimationFrame(update);
    }, {passive:true});
    surface.addEventListener('pointerleave', () => {
      if (frame) cancelAnimationFrame(frame);
      frame=0; next=null; target.style.transform=''; target.classList.remove('is-tilting');
      target.style.removeProperty('--mx');target.style.removeProperty('--my');
    });
  };
  const art = document.querySelector('.hero-art');
  attach(art,art?.querySelector('.shirt-card'),14,20,8);
  document.querySelectorAll('.product-card').forEach(card=>attach(card,card,9,12,9));
  // Resplandor rojo sutil, sin bloquear clics.
  const glow=document.createElement('div');glow.className='mouse-glow';glow.setAttribute('aria-hidden','true');document.body.appendChild(glow);
  let raf=0;
  window.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;if(raf)cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>{glow.style.left=e.clientX+'px';glow.style.top=e.clientY+'px';raf=0;});},{passive:true});
})();
