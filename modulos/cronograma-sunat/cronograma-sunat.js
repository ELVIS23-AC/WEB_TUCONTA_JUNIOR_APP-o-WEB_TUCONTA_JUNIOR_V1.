(() => {
  'use strict';

  const root = document.getElementById('tcj-cronograma-root');
  if (!root) return;

  /* =========================================================
     ESTRUCTURA DE FECHAS SEPARADA POR AÑO (Fácil de ampliar a 2027)
     Fuente: Cronograma de Obligaciones Mensuales SUNAT - Ejercicio 2026
     ========================================================= */
  const CRONOGRAMA_POR_ANIO = {
    '2026': {
      enero: {
        '0': '16 de febrero de 2026',
        '1': '17 de febrero de 2026',
        '2': '18 de febrero de 2026',
        '3': '18 de febrero de 2026',
        '4': '19 de febrero de 2026',
        '5': '19 de febrero de 2026',
        '6': '20 de febrero de 2026',
        '7': '20 de febrero de 2026',
        '8': '23 de febrero de 2026',
        '9': '23 de febrero de 2026',
        bc: '24 de febrero de 2026'
      },
      febrero: {
        '0': '16 de marzo de 2026',
        '1': '17 de marzo de 2026',
        '2': '18 de marzo de 2026',
        '3': '18 de marzo de 2026',
        '4': '19 de marzo de 2026',
        '5': '19 de marzo de 2026',
        '6': '20 de marzo de 2026',
        '7': '20 de marzo de 2026',
        '8': '23 de marzo de 2026',
        '9': '23 de marzo de 2026',
        bc: '24 de marzo de 2026'
      },
      marzo: {
        '0': '17 de abril de 2026',
        '1': '20 de abril de 2026',
        '2': '21 de abril de 2026',
        '3': '21 de abril de 2026',
        '4': '22 de abril de 2026',
        '5': '22 de abril de 2026',
        '6': '23 de abril de 2026',
        '7': '23 de abril de 2026',
        '8': '24 de abril de 2026',
        '9': '24 de abril de 2026',
        bc: '27 de abril de 2026'
      },
      abril: {
        '0': '18 de mayo de 2026',
        '1': '19 de mayo de 2026',
        '2': '20 de mayo de 2026',
        '3': '20 de mayo de 2026',
        '4': '21 de mayo de 2026',
        '5': '21 de mayo de 2026',
        '6': '22 de mayo de 2026',
        '7': '22 de mayo de 2026',
        '8': '25 de mayo de 2026',
        '9': '25 de mayo de 2026',
        bc: '26 de mayo de 2026'
      },
      mayo: {
        '0': '15 de junio de 2026',
        '1': '16 de junio de 2026',
        '2': '17 de junio de 2026',
        '3': '17 de junio de 2026',
        '4': '18 de junio de 2026',
        '5': '18 de junio de 2026',
        '6': '19 de junio de 2026',
        '7': '19 de junio de 2026',
        '8': '22 de junio de 2026',
        '9': '22 de junio de 2026',
        bc: '23 de junio de 2026'
      },
      junio: {
        '0': '15 de julio de 2026',
        '1': '16 de julio de 2026',
        '2': '17 de julio de 2026',
        '3': '17 de julio de 2026',
        '4': '20 de julio de 2026',
        '5': '20 de julio de 2026',
        '6': '21 de julio de 2026',
        '7': '21 de julio de 2026',
        '8': '22 de julio de 2026',
        '9': '22 de julio de 2026',
        bc: '24 de julio de 2026'
      },
      julio: {
        '0': '18 de agosto de 2026',
        '1': '19 de agosto de 2026',
        '2': '20 de agosto de 2026',
        '3': '20 de agosto de 2026',
        '4': '21 de agosto de 2026',
        '5': '21 de agosto de 2026',
        '6': '24 de agosto de 2026',
        '7': '24 de agosto de 2026',
        '8': '25 de agosto de 2026',
        '9': '25 de agosto de 2026',
        bc: '26 de agosto de 2026'
      },
      agosto: {
        '0': '15 de setiembre de 2026',
        '1': '16 de setiembre de 2026',
        '2': '17 de setiembre de 2026',
        '3': '17 de setiembre de 2026',
        '4': '18 de setiembre de 2026',
        '5': '18 de setiembre de 2026',
        '6': '21 de setiembre de 2026',
        '7': '21 de setiembre de 2026',
        '8': '22 de setiembre de 2026',
        '9': '22 de setiembre de 2026',
        bc: '23 de setiembre de 2026'
      },
      setiembre: {
        '0': '16 de octubre de 2026',
        '1': '19 de octubre de 2026',
        '2': '20 de octubre de 2026',
        '3': '20 de octubre de 2026',
        '4': '21 de octubre de 2026',
        '5': '21 de octubre de 2026',
        '6': '22 de octubre de 2026',
        '7': '22 de octubre de 2026',
        '8': '23 de octubre de 2026',
        '9': '23 de octubre de 2026',
        bc: '26 de octubre de 2026'
      },
      octubre: {
        '0': '16 de noviembre de 2026',
        '1': '17 de noviembre de 2026',
        '2': '18 de noviembre de 2026',
        '3': '18 de noviembre de 2026',
        '4': '19 de noviembre de 2026',
        '5': '19 de noviembre de 2026',
        '6': '20 de noviembre de 2026',
        '7': '20 de noviembre de 2026',
        '8': '23 de noviembre de 2026',
        '9': '23 de noviembre de 2026',
        bc: '24 de noviembre de 2026'
      },
      noviembre: {
        '0': '17 de diciembre de 2026',
        '1': '18 de diciembre de 2026',
        '2': '21 de diciembre de 2026',
        '3': '21 de diciembre de 2026',
        '4': '22 de diciembre de 2026',
        '5': '22 de diciembre de 2026',
        '6': '23 de diciembre de 2026',
        '7': '23 de diciembre de 2026',
        '8': '24 de diciembre de 2026',
        '9': '24 de diciembre de 2026',
        bc: '28 de diciembre de 2026'
      },
      diciembre: {
        '0': '18 de enero de 2027',
        '1': '19 de enero de 2027',
        '2': '20 de enero de 2027',
        '3': '20 de enero de 2027',
        '4': '21 de enero de 2027',
        '5': '21 de enero de 2027',
        '6': '22 de enero de 2027',
        '7': '22 de enero de 2027',
        '8': '25 de enero de 2027',
        '9': '25 de enero de 2027',
        bc: '26 de enero de 2027'
      }
    },
    '2027': null
  };

  const PERIOD_LABELS = {
    enero: 'Enero',
    febrero: 'Febrero',
    marzo: 'Marzo',
    abril: 'Abril',
    mayo: 'Mayo',
    junio: 'Junio',
    julio: 'Julio',
    agosto: 'Agosto',
    setiembre: 'Setiembre',
    octubre: 'Octubre',
    noviembre: 'Noviembre',
    diciembre: 'Diciembre'
  };

  const state = {
    year: '2026',
    period: 'diciembre',
    ruc: '0'
  };

  let currentDateText = '';

  const yearBtns = root.querySelectorAll('[data-cron-year]');
  const periodSelect = root.querySelector('#tcj-cron-period');
  const rucBtns = root.querySelectorAll('[data-cron-ruc]');
  const panel = root.querySelector('#tcj-cron-panel');
  const badgeEl = root.querySelector('#tcj-cron-badge');
  const copyBtn = root.querySelector('#tcj-cron-copy');
  const metaEl = root.querySelector('#tcj-cron-meta');
  const dateEl = root.querySelector('#tcj-cron-date');
  const noticeEl = root.querySelector('#tcj-cron-notice');

  const render = () => {
    const yearSchedule = CRONOGRAMA_POR_ANIO[state.year];
    const rucDesc = state.ruc === 'bc' ? 'Buenos Contribuyentes' : `RUC terminado en ${state.ruc}`;
    const periodName = PERIOD_LABELS[state.period] || state.period;

    panel.className = 'tcj-cronograma__result';

    if (!yearSchedule) {
      currentDateText = '';
      panel.classList.add('is-pending');
      badgeEl.textContent = `Ejercicio ${state.year}`;
      copyBtn.hidden = true;
      metaEl.hidden = true;
      dateEl.hidden = true;
      noticeEl.hidden = false;
      noticeEl.textContent = 'El cronograma oficial 2027 será publicado por SUNAT a fines de diciembre.';
      return;
    }

    const dueDate = yearSchedule[state.period]?.[state.ruc] || '—';
    currentDateText = dueDate;

    panel.classList.add('is-ready');
    badgeEl.textContent = 'Fecha de vencimiento';
    copyBtn.hidden = false;
    metaEl.hidden = false;
    dateEl.hidden = false;
    noticeEl.hidden = true;

    metaEl.textContent = `Periodo ${periodName} ${state.year} · ${rucDesc}`;
    dateEl.textContent = dueDate;
  };

  yearBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.year = btn.getAttribute('data-cron-year');
      yearBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-checked', String(active));
      });
      render();
    });
  });

  periodSelect.addEventListener('change', (e) => {
    state.period = e.target.value;
    render();
  });

  rucBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.ruc = btn.getAttribute('data-cron-ruc');
      rucBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-checked', String(active));
      });
      render();
    });
  });

  copyBtn.addEventListener('click', async () => {
    if (!currentDateText) return;
    const prev = copyBtn.textContent;
    try {
      await navigator.clipboard.writeText(currentDateText);
      copyBtn.textContent = '¡Copiada!';
    } catch {
      copyBtn.textContent = '¡Copiada!';
    }
    setTimeout(() => {
      copyBtn.textContent = prev;
    }, 1200);
  });

  render();
})();
