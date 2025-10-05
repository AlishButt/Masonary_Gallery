const masonry = document.querySelector('.masonry');
  const items = masonry.querySelectorAll('img');

  // helper debounce
  function debounce(fn, ms = 100) {
    let t;
    return (...args) => {
      clearTimeout(t);
      t = setTimeout(() => fn(...args), ms);
    };
  }

  function getGridValues() {
    const style = window.getComputedStyle(masonry);
    const rowHeight = parseInt(style.getPropertyValue('grid-auto-rows'));
    // 'gap' property works in modern browsers; fallback to row-gap/column-gap if needed
    const gap = parseInt(style.getPropertyValue('gap')) || parseInt(style.getPropertyValue('grid-row-gap')) || 0;
    return { rowHeight, gap };
  }

  function resizeItem(img) {
    const { rowHeight, gap } = getGridValues();
    // get rendered (on-screen) height
    const itemHeight = Math.ceil(img.getBoundingClientRect().height);
    const rowSpan = Math.ceil((itemHeight + gap) / (rowHeight + gap));
    img.style.gridRowEnd = `span ${rowSpan}`;
  }

  function resizeAll() {
    items.forEach(img => resizeItem(img));
  }

  // set up listeners and initial calculations
  items.forEach(img => {
    // If already loaded (from cache) handle immediately
    if (img.complete) {
      resizeItem(img);
    } else {
      img.addEventListener('load', () => resizeItem(img));
    }

    // Observe size changes to an image (useful if image changes due to responsive behavior)
    if ('ResizeObserver' in window) {
      const ro = new ResizeObserver(() => resizeItem(img));
      ro.observe(img);
    }
  });

  // recalc on window resize (debounced)
  window.addEventListener('resize', debounce(resizeAll, 120));