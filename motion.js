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

  // Wrap the belief statement in words so it can ink in as it is read.
  const statement = document.querySelector('.intro-statement');
  if (statement) {
    let count = 0;
    const walker = document.createTreeWalker(statement, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(node => node.replaceWith(...node.textContent.split(/(\s+)/).map(part => {
      if (!part.trim()) return part;
      const word = document.createElement('span');
      word.className = 'w';
      word.style.setProperty('--i', count++);
      word.textContent = part;
      return word;
    })));
    statement.style.setProperty('--n', count);
  }

  const clamp = n => Math.max(0, Math.min(1, n));
  // Layout position, unaffected by the translate the animation itself applies.
  const pageTop = el => el.offsetTop + (el.offsetParent ? pageTop(el.offsetParent) : 0);

  // Each item settles between entering the screen and reaching `end` of its height.
  // Neighbours in a row start a little after one another.
  const items = [
    ['.section-head h2, .about-grid h2, .contact-section h2', 0.55],
    ['.section-aside, .about-grid > div:last-child, .offer-problem .wrap > *, .brief-actions, .work-footer', 0.7],
    ['.intro-statement', 0.4],
    ['.service-card, .offer-card, .offer-list li, .process-list article', 0.62],
    ['.faq-list details', 0.75],
    ['.work-image, .work-meta', 0.55],
  ].flatMap(([selector, end]) => [...document.querySelectorAll(selector)].map(el => ({ el, end })));

  const header = document.querySelector('.site-header');
  const hero = document.querySelector('.hero-art');
  const steps = [...document.querySelectorAll('.process-list article')];
  let queued = false;

  const update = () => {
    queued = false;
    const y = scrollY;
    const vh = innerHeight;
    const max = document.documentElement.scrollHeight - vh;
    const measured = items.map(({ el, end }) => {
      const top = pageTop(el);
      const lag = el.matches('.service-card, .offer-card, .process-list article, .work-image')
        ? (el.offsetLeft / innerWidth) * vh * 0.18 : 0;
      const from = top - vh + lag;
      // Items near the foot of the page must still finish at the last scroll position.
      const to = Math.max(from + 1, Math.min(top - vh * end + lag, max));
      return [el, clamp((y - from) / (to - from))];
    });
    const reached = steps.map(step => pageTop(step) - y < vh * 0.68 || y >= max - 2);

    measured.forEach(([el, p]) => el.style.setProperty('--p', p.toFixed(3)));
    steps.forEach((step, i) => step.classList.toggle('is-reached', reached[i]));
    header?.style.setProperty('--read', max > 0 ? clamp(y / max) : 0);
    hero?.style.setProperty('--s', clamp(y / vh).toFixed(3));
  };
  const queue = () => {
    if (!queued) {
      queued = true;
      requestAnimationFrame(update);
    }
  };

  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue);
  // Fonts, images and opened FAQ answers all move things down the page.
  if ('ResizeObserver' in window) new ResizeObserver(queue).observe(document.body);
  update();
})();
