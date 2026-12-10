(() => {
  'use strict';

  document.querySelectorAll('.tcj-nav-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (window.matchMedia('(max-width: 768px)').matches) btn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    });
  });
})();
