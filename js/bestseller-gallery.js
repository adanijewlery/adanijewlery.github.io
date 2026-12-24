/* Minimal gallery for the approved Best Sellers earring photographs. */
(() => {
 const overlay=document.createElement('dialog');overlay.id='bestseller-lightbox';overlay.setAttribute('aria-labelledby','bestseller-lightbox-title');
 overlay.innerHTML='<button type="button" class="bestseller-lightbox-close" aria-label="Close gallery"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" fill="none" stroke="currentColor" stroke-width="1.3"/></svg></button><img class="bestseller-lightbox-photo" alt="" draggable="false"><h2 id="bestseller-lightbox-title"></h2><div class="bestseller-lightbox-dots" role="group" aria-label="Photographs"></div>';
 document.body.append(overlay);
 const image=overlay.querySelector('img'),title=overlay.querySelector('h2'),dots=overlay.querySelector('.bestseller-lightbox-dots'),close=overlay.querySelector('button');
 let photos=[],index=0,opener=null,start=null,modelFirst=false;
 const words=()=>document.documentElement.lang==='he'?['התכשיט בלבד','על הדוגמנית','סגירת הגלריה']:document.documentElement.lang==='ru'?['Украшение','На модели','Закрыть галерею']:['Jewellery only','On the model','Close gallery'];
 function show(next){index=(next+photos.length)%photos.length;image.src=photos[index];image.alt=title.textContent+' — '+words()[modelFirst?1-index:index];dots.querySelectorAll('button').forEach((dot,i)=>dot.setAttribute('aria-pressed',String(i===index)));}
 document.querySelector('#best-sellers').addEventListener('click',event=>{
  const button=event.target.closest('[data-feature]');if(!button)return;
  event.preventDefault();event.stopImmediatePropagation();opener=button;
  title.textContent=button.closest('figure').querySelector('h3').textContent;
  modelFirst=['classic-petite-diamond-huggies','atelier-emerald-necklace-yellow'].includes(button.dataset.feature);
  photos=button.dataset.feature==='october-ring-emerald-pave'?['assets/bestseller-gallery/emerald-ring-product.jpeg','assets/bestseller-gallery/emerald-ring-model.jpeg']:button.dataset.feature==='atelier-emerald-necklace-yellow'?['assets/bestseller-gallery/emerald-necklace-model.jpeg','assets/bestseller-gallery/emerald-necklace-product.jpeg']:button.dataset.feature==='jadi-minimal-yellow-velvet-v2'?['assets/bestseller-gallery/jadi-product.jpeg','assets/bestseller-gallery/jadi-model.jpeg']:button.dataset.feature==='inspiration-modern-east-west-tennis'?['assets/bestseller-gallery/tennis-product.jpeg','assets/bestseller-gallery/tennis-model.jpeg']:button.dataset.feature==='october-ring-pear-pave'?['assets/bestseller-gallery/pear-product.jpeg','assets/bestseller-gallery/pear-model.jpeg']:modelFirst?['assets/bestseller-gallery/huggies-model.jpeg','assets/bestseller-gallery/huggies-product.jpeg']:button.dataset.feature==='atelier-round-bangle-yellow'?['assets/bestseller-gallery/bangle-product.jpeg','assets/bestseller-gallery/bangle-model.jpeg']:button.dataset.feature==='inspiration-modern-lariat'?['assets/bestseller-gallery/lariat-product.jpeg','assets/bestseller-gallery/lariat-model.jpeg']:button.dataset.feature==='october-ring-marquise-shoulders'?['assets/bestseller-gallery/marquise-product.jpeg','assets/bestseller-gallery/marquise-model.jpeg']:button.dataset.feature==='classic-round-diamond-studs'?['assets/bestseller-gallery/classic-round-studs-product.jpeg','assets/bestseller-gallery/classic-round-studs-model.jpeg']:[button.querySelector('img').currentSrc||button.querySelector('img').src];
  dots.replaceChildren(...photos.map((_,i)=>{const dot=document.createElement('button');dot.type='button';dot.setAttribute('aria-label',words()[modelFirst?1-i:i]);dot.addEventListener('click',()=>show(i));return dot;}));
  dots.hidden=photos.length<2;close.setAttribute('aria-label',words()[2]);show(0);overlay.showModal();photos.slice(1).forEach(src=>{new Image().src=src;});
 },true);
 close.addEventListener('click',()=>overlay.close());
 overlay.addEventListener('click',event=>{if(event.target===overlay){const r=overlay.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)overlay.close();}});
 overlay.addEventListener('close',()=>{start=null;opener?.focus({preventScroll:true});});
 overlay.addEventListener('keydown',event=>{if(photos.length>1&&(event.key==='ArrowRight'||event.key==='ArrowLeft')){event.preventDefault();show(index+(event.key==='ArrowRight'?1:-1));}});
 image.addEventListener('pointerdown',event=>{if(event.isPrimary&&event.button===0){start={x:event.clientX,y:event.clientY,id:event.pointerId};image.setPointerCapture(event.pointerId);}});
 image.addEventListener('pointerup',event=>{if(!start||event.pointerId!==start.id)return;const dx=event.clientX-start.x,dy=event.clientY-start.y;start=null;if(photos.length>1&&Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)*1.3)show(index+(dx<0?1:-1));});
 image.addEventListener('pointercancel',()=>{start=null;});
})();
