(() => {
  'use strict';

  const root = document.getElementById('tcj-igv-root');
  if (!root) return;

  const baseInput = root.querySelector('#tcj-igv-base');
  const totalInput = root.querySelector('#tcj-igv-total');
  const clearBtn = root.querySelector('#tcj-igv-clear');
  const copyBtn = root.querySelector('#tcj-igv-copy');
  const outTax = root.querySelector('#tcj-igv-tax');
  const outMode = root.querySelector('#tcj-igv-mode');

  let currentTax = 0;

  const round2 = (n) => Math.round((n + Number.EPSILON) * 100) / 100;
  const fmt = (n) => `S/ ${n.toLocaleString('es-PE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  const parseAmount = (raw) => {
    const cleaned = raw.replace(/[^\d.,-]/g, '').replace(/,/g, '');
    if (cleaned === '' || cleaned === '.') return null;
    const num = Number(cleaned);
    return Number.isFinite(num) ? num : NaN;
  };

  const reset = () => {
    baseInput.value = '';
    totalInput.value = '';
    currentTax = 0;
    outTax.textContent = 'S/ 0.00';
    outMode.textContent = 'Escribe en cualquiera de los dos campos';
  };

  baseInput.addEventListener('input', () => {
    const raw = baseInput.value.trim();
    if (raw === '') {
      reset();
      return;
    }
    const base = parseAmount(raw);
    if (base === null || Number.isNaN(base) || base < 0) {
      totalInput.value = '';
      currentTax = 0;
      outTax.textContent = '—';
      outMode.textContent = 'Ingresa un monto válido igual o mayor a 0.';
      return;
    }
    const cleanBase = round2(base);
    const tax = round2(cleanBase * 0.18);
    const total = round2(cleanBase + tax);
    currentTax = tax;
    totalInput.value = total.toFixed(2);
    outTax.textContent = fmt(tax);
    outMode.textContent = `Directo desde Base ${fmt(cleanBase)} (× 1.18)`;
  });

  totalInput.addEventListener('input', () => {
    const raw = totalInput.value.trim();
    if (raw === '') {
      reset();
      return;
    }
    const total = parseAmount(raw);
    if (total === null || Number.isNaN(total) || total < 0) {
      baseInput.value = '';
      currentTax = 0;
      outTax.textContent = '—';
      outMode.textContent = 'Ingresa un monto válido igual o mayor a 0.';
      return;
    }
    const cleanTotal = round2(total);
    const base = round2(cleanTotal / 1.18);
    const tax = round2(cleanTotal - base);
    currentTax = tax;
    baseInput.value = base.toFixed(2);
    outTax.textContent = fmt(tax);
    outMode.textContent = `Inverso desde Total ${fmt(cleanTotal)} (÷ 1.18)`;
  });

  clearBtn.addEventListener('click', reset);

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
})();
