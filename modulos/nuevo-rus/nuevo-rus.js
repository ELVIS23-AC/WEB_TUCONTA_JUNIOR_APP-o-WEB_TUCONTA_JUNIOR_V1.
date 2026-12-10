(() => {
  'use strict';

  const root = document.getElementById('tcj-rus-root');
  if (!root) return;

  const input = root.querySelector('#tcj-rus-ingresos');
  const clearBtn = root.querySelector('#tcj-rus-clear');
  const output = root.querySelector('#tcj-rus-output');
  const cat = root.querySelector('#tcj-rus-cat');
  const amount = root.querySelector('#tcj-rus-amount');
  const detail = root.querySelector('#tcj-rus-detail');

  const fmt = (n) =>
    `S/ ${n.toLocaleString('es-PE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

  const parseAmount = (raw) => {
    const cleaned = raw.replace(/[^\d.,-]/g, '').replace(/,/g, '');
    if (cleaned === '' || cleaned === '.') return null;
    const num = Number(cleaned);
    return Number.isFinite(num) ? num : NaN;
  };

  const update = () => {
    const raw = input.value.trim();
    output.className = 'tcj-rus__output-side';

    if (raw === '') {
      cat.textContent = 'Esperando monto';
      amount.textContent = 'S/ —';
      detail.textContent = 'Escribe tus ingresos para calcular tu cuota al instante';
      return;
    }

    const val = parseAmount(raw);
    if (val === null || Number.isNaN(val) || val < 0) {
      output.classList.add('is-over');
      cat.textContent = 'Monto inválido';
      amount.textContent = '—';
      detail.textContent = 'Ingresa únicamente números iguales o mayores a 0.';
      return;
    }

    if (val <= 5000) {
      cat.textContent = 'Categoría 1 · Cuota Fija';
      amount.textContent = 'S/ 20.00';
      detail.textContent = `Ingresos de ${fmt(val)} (tramo de S/ 0 a S/ 5,000)`;
    } else if (val <= 8000) {
      output.classList.add('is-cat2');
      cat.textContent = 'Categoría 2 · Cuota Fija';
      amount.textContent = 'S/ 50.00';
      detail.textContent = `Ingresos de ${fmt(val)} (más de S/ 5,000 hasta S/ 8,000)`;
    } else {
      output.classList.add('is-over');
      cat.textContent = 'Supera límite Nuevo RUS';
      amount.textContent = 'Excede tope';
      detail.textContent = `${fmt(val)} supera los S/ 8,000 mensuales · Corresponde RER o RMT`;
    }
  };

  ['input', 'keyup', 'change'].forEach((evt) => input.addEventListener(evt, update));
  clearBtn.addEventListener('click', () => {
    input.value = '';
    update();
    input.focus();
  });

  update();
})();
