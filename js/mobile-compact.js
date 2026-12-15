/* Give phone collection rows visible swipe and keyboard-friendly browse controls. */
(() => {
  const selectors = '.inspiration-grid, #pieces .piece-grid, .tennis-grid, .house-feature-grid, .craft-films, .customer-review-grid, .detail-grid';
  document.querySelectorAll(selectors).forEach(rail => {
    if (rail.children.length < 2) return;
    const controls = document.createElement('div');
    controls.className = 'mobile-browse-controls';
    const hint = document.createElement('span');
    hint.textContent = 'Swipe to explore';
    const arrows = document.createElement('span');
    [-1, 1].forEach(direction => {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = direction < 0 ? '←' : '→';
      button.setAttribute('aria-label', direction < 0 ? 'Previous items' : 'Next items');
      button.addEventListener('click', () => {
        const rtl = getComputedStyle(rail).direction === 'rtl' ? -1 : 1;
        const card = [...rail.children].find(child => !child.hidden);
        const distance = card ? card.getBoundingClientRect().width + 16 : rail.clientWidth;
        rail.scrollBy({left: direction * rtl * distance, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
      });
      arrows.append(button);
    });
    controls.append(hint, arrows);
    rail.before(controls);
  });
})();
