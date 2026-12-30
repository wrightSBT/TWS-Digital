(() => {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;

  if (finePointer) {
    document.querySelectorAll('.work-image').forEach(frame => {
      const pill = document.createElement('span');
      pill.className = 'view-pill';
      pill.setAttribute('aria-hidden', 'true');
      pill.textContent = 'Visit site';
      frame.append(pill);
      frame.addEventListener('pointermove', e => {
        const box = frame.getBoundingClientRect();
        // Keep the tag inside the frame so it is never clipped at the right or bottom edge.
        frame.style.setProperty('--x', `${Math.min(e.clientX - box.left, box.width - pill.offsetWidth - 22)}px`);
        frame.style.setProperty('--y', `${Math.min(e.clientY - box.top, box.height - pill.offsetHeight - 22)}px`);
      });
    });
  }

  if (still) return;

  const art = document.querySelector('.hero-art');
  if (art && finePointer) {
    art.addEventListener('pointermove', e => {
      const box = art.getBoundingClientRect();
      art.style.setProperty('--px', `${((e.clientX - box.left) / box.width - 0.5) * -18}px`);
      art.style.setProperty('--py', `${((e.clientY - box.top) / box.height - 0.5) * -12}px`);
    });
    art.addEventListener('pointerleave', () => {
      art.style.removeProperty('--px');
      art.style.removeProperty('--py');
    });
  }

  if (!('IntersectionObserver' in window)) return;

  const once = (items, options, run) => {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      run(entry.target);
      observer.unobserve(entry.target);
    }), options);
    items.forEach(item => observer.observe(item));
  };

  // Only hide previews that are still below the screen, so nothing visible ever blinks out.
  // The card is observed rather than the frame, because a fully clipped frame never intersects.
  const cards = [...document.querySelectorAll('.work-card')]
    .filter(card => card.getBoundingClientRect().top > innerHeight);
  cards.forEach(card => card.querySelector('.work-image').classList.add('wait'));
  once(cards, { rootMargin: '0px 0px -10% 0px' },
    card => card.querySelector('.work-image').classList.remove('wait'));

  once(document.querySelectorAll('.process-list article'), { rootMargin: '0px 0px -30% 0px' },
    step => step.classList.add('is-reached'));
})();
