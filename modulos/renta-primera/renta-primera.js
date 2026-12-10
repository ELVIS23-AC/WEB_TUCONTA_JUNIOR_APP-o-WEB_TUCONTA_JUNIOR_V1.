(() => {
  'use strict';

  const root = document.getElementById('tcj-r1-root');
  if (!root) return;

  const input = root.querySelector('#tcj-r1-rent');
  const clearBtn = root.querySelector('#tcj-r1-clear');
  const copyBtn = root.querySelector('#tcj-r1-copy');
  const outTax = root.querySelector('#tcj-r1-tax');
  const outNet = root.querySelector('#tcj-r1-net');

  let currentTax = 0;

  const round2 = (n) => Math.round((n + Number.EPSILON) * 100) / 100;
  const fmt = (n) => `S/ ${n.toLocaleString('es-PE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  const parseAmount = (raw) => {
    const cleaned = raw.replace(/[^\d.,-]/g, '').replace(/,/g, '');
    if (cleaned === '' || cleaned === '.') return null;
    const num = Number(cleaned);
    return Number.isFinite(num) ? num : NaN;
  };

  const update = () => {
    const raw = input.value.trim();
    if (raw === '') {
      currentTax = 0;
      outTax.textContent = 'S/ 0.00';
      outNet.textContent = 'Neto propietario (95%): S/ 0.00';
      return;
    }

    const val = parseAmount(raw);
    if (val === null || Number.isNaN(val) || val < 0) {
      currentTax = 0;
      outTax.textContent = '—';
      outNet.textContent = 'Ingresa un alquiler válido igual o mayor a 0.';
      return;
    }

    const tax = Math.round(Number((val * 0.05).toFixed(2)));
    const net = round2(val - tax);
    currentTax = tax;

    outTax.textContent = fmt(tax);
    outNet.textContent = `Alquiler ${fmt(val)} · Neto propietario (95%): ${fmt(net)}`;
  };

  ['input', 'keyup', 'change'].forEach((ev) => input.addEventListener(ev, update));
  clearBtn.addEventListener('click', () => {
    input.value = '';
    update();
    input.focus();
  });

  copyBtn.addEventListener('click', async () => {
    const txt = currentTax.toFixed(2);
    const prev = copyBtn.textContent;
    try {
      await navigator.clipboard.writeText(txt);
      copyBtn.textContent = '¡Copiado!';
    } catch {
      copyBtn.textContent = txt;
    }
    setTimeout(() => {
      copyBtn.textContent = prev;
    }, 1300);
  });

  update();
})();
