(() => {
  'use strict';

  const root = document.getElementById('tcj-r4-root');
  if (!root) return;

  const input = root.querySelector('#tcj-r4-amount');
  const clearBtn = root.querySelector('#tcj-r4-clear');
  const toggleBtns = root.querySelectorAll('[data-r4-susp]');
  const panel = root.querySelector('#tcj-r4-panel');
  const statusEl = root.querySelector('#tcj-r4-status');
  const copyBtn = root.querySelector('#tcj-r4-copy');
  const grossEl = root.querySelector('#tcj-r4-gross');
  const retEl = root.querySelector('#tcj-r4-ret');
  const netEl = root.querySelector('#tcj-r4-net');

  let hasSuspension = false;
  let currentNet = 0;

  const round2 = (n) => Math.round((n + Number.EPSILON) * 100) / 100;
  const fmt = (n) => `S/ ${n.toLocaleString('es-PE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  const parseAmount = (raw) => {
    const cleaned = String(raw).replace(/[^\d.,-]/g, '').replace(/,/g, '');
    if (cleaned === '' || cleaned === '.') return null;
    const num = Number(cleaned);
    return Number.isFinite(num) ? num : NaN;
  };

  const update = () => {
    const raw = input.value.trim();
    panel.className = 'tcj-r4__output-side';

    if (raw === '') {
      currentNet = 0;
      panel.classList.add('is-clean');
      statusEl.textContent = hasSuspension ? 'Suspensión vigente' : 'Sin retención';
      grossEl.textContent = 'S/ 0.00';
      retEl.textContent = 'S/ 0.00';
      netEl.textContent = 'S/ 0.00';
      return;
    }

    const val = parseAmount(raw);
    if (val === null || Number.isNaN(val) || val < 0) {
      currentNet = 0;
      panel.classList.add('is-error');
      statusEl.textContent = 'Monto inválido';
      grossEl.textContent = '—';
      retEl.textContent = '—';
      netEl.textContent = '—';
      return;
    }

    const gross = round2(val);
    let retencion = 0;

    if (hasSuspension) {
      retencion = 0;
      panel.classList.add('is-clean');
      statusEl.textContent = 'Suspensión vigente · 0%';
    } else if (gross > 1500) {
      retencion = round2(gross * 0.08);
      panel.classList.add('is-retained');
      statusEl.textContent = 'Afecto a retención · 8%';
    } else {
      retencion = 0;
      panel.classList.add('is-clean');
      statusEl.textContent = 'Sin retención · ≤ S/ 1,500';
    }

    const net = round2(gross - retencion);
    currentNet = net;

    grossEl.textContent = fmt(gross);
    retEl.textContent = fmt(retencion);
    netEl.textContent = fmt(net);
  };

  ['input', 'keyup', 'change'].forEach((ev) => input.addEventListener(ev, update));

  toggleBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      hasSuspension = btn.getAttribute('data-r4-susp') === 'si';
      toggleBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-checked', String(active));
      });
      update();
    });
  });

  clearBtn.addEventListener('click', () => {
    input.value = '';
    update();
    input.focus();
  });

  copyBtn.addEventListener('click', async () => {
    const txt = currentNet.toFixed(2);
    const prev = copyBtn.textContent;
    try {
      await navigator.clipboard.writeText(txt);
      copyBtn.textContent = '¡Copiado!';
    } catch {
      copyBtn.textContent = txt;
    }
    setTimeout(() => {
      copyBtn.textContent = prev;
    }, 1200);
  });

  update();
})();
