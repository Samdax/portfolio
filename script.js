(() => {
  'use strict';
  const lang = document.documentElement.lang === 'es' ? 'es' : 'en';
  const menuLabels = lang === 'es' ? ['Abrir menú', 'Cerrar menú'] : ['Open menu', 'Close menu'];
  const storageKey = 'samdax-portfolio-language';
  // English is the first-visit default; explicit choices are remembered locally.
  try {
    if (lang === 'en' && !new URLSearchParams(location.search).has('lang') && localStorage.getItem(storageKey) === 'es') {
      location.replace('es.html' + location.search + location.hash);
      return;
    }
  } catch (_) { /* Static language links still work when storage is disabled. */ }
  document.querySelectorAll('.language-switch a').forEach(link => {
    link.addEventListener('click', event => {
      const target = link.dataset.lang;
      try { localStorage.setItem(storageKey, target); } catch (_) {}
      if (target === lang) { event.preventDefault(); return; }
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
      event.preventDefault();
      const sections = [...document.querySelectorAll('main section[id], .asset-chapter[id]')];
      const current = sections.filter(section => section.getBoundingClientRect().top <= 130).pop();
      const hash = current ? '#' + current.id : location.hash;
      location.assign(link.getAttribute('href') + (target === 'en' ? '?lang=en' : '') + hash);
    });
  });
  const header = document.querySelector('#site-header');
  const nav = document.querySelector('#primary-nav');
  const menuToggle = document.querySelector('.menu-toggle');
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 28);
  onScroll();
  window.addEventListener('scroll', onScroll, {passive: true});

  const closeMenu = () => {
    header.classList.remove('menu-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', menuLabels[0]);
  };
  menuToggle.addEventListener('click', () => {
    const open = header.classList.toggle('menu-open');
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? menuLabels[1] : menuLabels[0]);
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
  window.addEventListener('resize', () => {if (window.innerWidth > 1000) closeMenu();});

  // Image zoom: click to open, touch and keyboard buttons to move between images.
  const lightbox = document.querySelector('#lightbox');
  const lbImage = document.querySelector('#lightbox-image');
  const lbCaption = document.querySelector('#lightbox-caption');
  const lbCounter = document.querySelector('#lightbox-counter');
  const lbClose = document.querySelector('#lightbox-close');
  const lbPrev = document.querySelector('#lightbox-prev');
  const lbNext = document.querySelector('#lightbox-next');
  const items = Array.from(document.querySelectorAll('.image-zoom[data-full]'));
  let selected = 0;
  let previousFocus = null;
  let touchStartX = null;
  const updateLightbox = (index) => {
    selected = (index + items.length) % items.length;
    const item = items[selected];
    const image = item.querySelector('img');
    lbImage.src = item.dataset.full;
    lbImage.alt = image?.alt || '';
    lbCaption.textContent = item.dataset.caption || '';
    lbCounter.textContent = `${selected + 1} / ${items.length}`;
  };
  const showLightbox = (index) => {
    previousFocus = document.activeElement;
    updateLightbox(index);
    if (typeof lightbox.showModal === 'function') lightbox.showModal();
    else lightbox.setAttribute('open','');
    document.body.classList.add('lightbox-open');
    lbClose.focus();
  };
  const hideLightbox = () => {
    if (typeof lightbox.close === 'function') lightbox.close();
    else lightbox.removeAttribute('open');
    document.body.classList.remove('lightbox-open');
    previousFocus?.focus?.();
  };
  items.forEach((item, i) => item.addEventListener('click', () => showLightbox(i)));
  lbClose.addEventListener('click', hideLightbox);
  lbPrev.addEventListener('click', () => updateLightbox(selected - 1));
  lbNext.addEventListener('click', () => updateLightbox(selected + 1));
  lightbox.addEventListener('click', event => {if (event.target === lightbox || event.target.classList.contains('lightbox-content')) hideLightbox();});
  lightbox.addEventListener('close', () => {document.body.classList.remove('lightbox-open');previousFocus?.focus?.();});
  document.addEventListener('keydown', event => {
    if (!lightbox.open) return;
    if (event.key === 'ArrowRight') {event.preventDefault();updateLightbox(selected+1);}
    if (event.key === 'ArrowLeft') {event.preventDefault();updateLightbox(selected-1);}
    if (event.key === 'Escape' && typeof lightbox.close !== 'function') hideLightbox();
  });
  lightbox.addEventListener('touchstart', event => {touchStartX = event.changedTouches?.[0]?.screenX ?? null;}, {passive:true});
  lightbox.addEventListener('touchend', event => {
    if(touchStartX == null) return;
    const delta = (event.changedTouches?.[0]?.screenX ?? touchStartX) - touchStartX;
    if (Math.abs(delta) > 55) updateLightbox(selected + (delta < 0 ? 1 : -1));
    touchStartX = null;
  }, {passive:true});

  const video = document.querySelector('#goner-reel');
  const videoOverlay = document.querySelector('#video-preplay');
  const play = videoOverlay?.querySelector('button');
  if (video && play) {
    play.addEventListener('click', () => {
      videoOverlay.classList.add('hidden');
      const promise = video.play();
      if (promise?.catch) promise.catch(() => videoOverlay.classList.remove('hidden'));
    });
    video.addEventListener('play', () => videoOverlay.classList.add('hidden'));
    video.addEventListener('ended', () => videoOverlay.classList.remove('hidden'));
  }
})();
