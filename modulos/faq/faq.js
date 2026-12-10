(() => {
  'use strict';

  const root = document.getElementById('tcj-faq-root');
  if (!root) return;

  const FAQ_DATA = [
    {
      id: 'faq-nrus-quienes',
      category: 'Nuevo RUS',
      question: '¿Quiénes pueden acogerse al Nuevo RUS y qué comprobantes emiten?',
      answer:
        'Está dirigido a personas naturales con negocio pequeño (bodegas, peluquerías, ferreterías, bazares) cuyos ingresos o compras mensuales no superen S/ 8,000. Solo emiten boletas de venta y tickets sin derecho a crédito fiscal.',
      noteType: 'tip',
      note: 'Tip: En el Nuevo RUS no estás obligado a llevar libros contables ni a presentar Declaración Jurada Anual.'
    },
    {
      id: 'faq-nrus-categorias',
      category: 'Nuevo RUS',
      question: '¿Cuánto se paga mensualmente en el Nuevo RUS?',
      answer:
        'Existen dos categorías según tus ingresos o compras mensuales: Categoría 1 (hasta S/ 5,000) paga una cuota fija de S/ 20; Categoría 2 (más de S/ 5,000 hasta S/ 8,000) paga S/ 50 mensuales.',
      noteType: 'alert',
      note: 'Alerta: Si superas el límite mensual de S/ 8,000 o el anual de S/ 96,000, deberás cambiar de régimen tributario.'
    },
    {
      id: 'faq-primera-calculo',
      category: '1era Categoría',
      question: '¿Cómo se calcula el impuesto de Renta de Primera Categoría por alquileres?',
      answer:
        'Se aplica una tasa efectiva del 5% sobre el monto mensual pactado del alquiler (renta bruta). Equivale a deducir el 20% del ingreso bruto y aplicar el 6.25% sobre la renta neta.',
      noteType: 'tip',
      note: 'Tip: El pago se declara y paga mensualmente usando el Formulario Virtual 1683 con tu Clave SOL.'
    },
    {
      id: 'faq-primera-impago',
      category: '1era Categoría',
      question: '¿Debo pagar Renta de Primera Categoría si mi inquilino no me pagó ese mes?',
      answer:
        'Sí. Las rentas de primera categoría se rigen por el criterio de lo devengado: la obligación nace cuando vence el periodo de alquiler pactado en el contrato, independientemente de si ya cobraste o no.',
      noteType: 'alert',
      note: 'Alerta: Declarar fuera del cronograma mensual de SUNAT genera intereses moratorios y posibles multas.'
    },
    {
      id: 'faq-igv-tasa',
      category: 'IGV y Comprobantes',
      question: '¿Cómo funciona el IGV del 18% y cómo hallar la base imponible desde el total?',
      answer:
        'En el Perú el IGV total es 18% (16% de IGV + 2% de Impuesto de Promoción Municipal). Si conoces el precio total con IGV incluido, divide el Total entre 1.18 para obtener la Base Imponible; la diferencia corresponde al IGV.',
      noteType: 'tip',
      note: 'Tip: Puedes usar nuestra Calculadora Inversa de IGV para obtener ambos montos al instante sin errores de redondeo.'
    },
    {
      id: 'faq-credito-fiscal',
      category: 'IGV y Comprobantes',
      question: '¿Qué requisitos debe cumplir una compra para usar el Crédito Fiscal del IGV?',
      answer:
        'La compra debe estar sustentada en factura electrónica, ser permitida como gasto o costo para el giro del negocio, mostrar el IGV discriminado por separado y estar anotada oportunamente en el Registro de Compras (SIRE).',
      noteType: 'alert',
      note: 'Alerta: Las boletas de venta y comprobantes del Nuevo RUS no otorgan derecho a crédito fiscal.'
    },
    {
      id: 'faq-cronograma',
      category: 'General',
      question: '¿Cómo sé qué día me toca declarar mis impuestos ante la SUNAT?',
      answer:
        'La fecha de vencimiento mensual depende del último dígito de tu número de RUC según el cronograma anual publicado por la SUNAT. La declaración de un mes vence durante la segunda o tercera semana del mes siguiente.',
      noteType: 'tip',
      note: 'Tip: Si eres Buen Contribuyente, cuentas con una fecha de vencimiento especial posterior al cronograma regular.'
    }
  ];

  const state = {
    category: 'Todas',
    query: '',
    openIds: new Set([FAQ_DATA[0].id])
  };

  const els = {
    search: root.querySelector('#tcj-faq-search'),
    categories: root.querySelector('#tcj-faq-categories'),
    toggleAll: root.querySelector('#tcj-faq-toggle-all'),
    list: root.querySelector('#tcj-faq-list'),
    empty: root.querySelector('#tcj-faq-empty'),
    reset: root.querySelector('#tcj-faq-reset')
  };

  const normalize = (str) =>
    str
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');

  const getCategories = () => ['Todas', ...new Set(FAQ_DATA.map((item) => item.category))];

  const getFilteredItems = () => {
    const q = normalize(state.query.trim());
    return FAQ_DATA.filter((item) => {
      const matchCategory = state.category === 'Todas' || item.category === state.category;
      if (!matchCategory) return false;
      if (!q) return true;
      const searchable = normalize(`${item.question} ${item.answer} ${item.category} ${item.note || ''}`);
      return searchable.includes(q);
    });
  };

  const renderCategories = () => {
    els.categories.textContent = '';
    getCategories().forEach((cat) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `tcj-faq__cat-btn${state.category === cat ? ' is-active' : ''}`;
      btn.textContent = cat;
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', String(state.category === cat));
      btn.addEventListener('click', () => {
        state.category = cat;
        renderCategories();
        renderList();
      });
      els.categories.appendChild(btn);
    });
  };

  const updateToggleAllLabel = (filtered) => {
    if (filtered.length === 0) {
      els.toggleAll.hidden = true;
      return;
    }
    els.toggleAll.hidden = false;
    const allOpen = filtered.every((item) => state.openIds.has(item.id));
    els.toggleAll.textContent = allOpen ? 'Contraer todas' : 'Expandir todas';
  };

  const renderList = () => {
    const filtered = getFilteredItems();
    els.list.textContent = '';
    updateToggleAllLabel(filtered);

    if (filtered.length === 0) {
      els.empty.hidden = false;
      return;
    }
    els.empty.hidden = true;

    filtered.forEach((item) => {
      const isOpen = state.openIds.has(item.id);

      const article = document.createElement('article');
      article.className = `tcj-faq__item${isOpen ? ' is-open' : ''}`;

      const trigger = document.createElement('button');
      trigger.type = 'button';
      trigger.className = 'tcj-faq__trigger';
      trigger.id = `${item.id}-btn`;
      trigger.setAttribute('aria-expanded', String(isOpen));
      trigger.setAttribute('aria-controls', `${item.id}-panel`);

      const meta = document.createElement('span');
      meta.className = 'tcj-faq__trigger-meta';

      const badge = document.createElement('span');
      badge.className = 'tcj-faq__badge';
      badge.textContent = item.category;

      const question = document.createElement('span');
      question.className = 'tcj-faq__question';
      question.textContent = item.question;

      const icon = document.createElement('span');
      icon.className = 'tcj-faq__icon';
      icon.setAttribute('aria-hidden', 'true');
      icon.textContent = '+';

      meta.append(badge, question);
      trigger.append(meta, icon);

      const panel = document.createElement('div');
      panel.className = 'tcj-faq__panel';
      panel.id = `${item.id}-panel`;
      panel.setAttribute('role', 'region');
      panel.setAttribute('aria-labelledby', trigger.id);

      const panelInner = document.createElement('div');
      panelInner.className = 'tcj-faq__panel-inner';

      const answerBox = document.createElement('div');
      answerBox.className = 'tcj-faq__answer';

      const p = document.createElement('p');
      p.textContent = item.answer;
      answerBox.appendChild(p);

      if (item.note) {
        const noteEl = document.createElement('div');
        noteEl.className = `tcj-faq__note tcj-faq__note--${item.noteType === 'alert' ? 'alert' : 'tip'}`;
        noteEl.textContent = item.note;
        answerBox.appendChild(noteEl);
      }

      panelInner.appendChild(answerBox);
      panel.appendChild(panelInner);

      trigger.addEventListener('click', () => {
        const currentlyOpen = state.openIds.has(item.id);
        if (currentlyOpen) {
          state.openIds.delete(item.id);
        } else {
          state.openIds.add(item.id);
        }
        article.classList.toggle('is-open', !currentlyOpen);
        trigger.setAttribute('aria-expanded', String(!currentlyOpen));
        updateToggleAllLabel(getFilteredItems());
      });

      article.append(trigger, panel);
      els.list.appendChild(article);
    });
  };

  els.search.addEventListener('input', (e) => {
    state.query = e.target.value;
    renderList();
  });

  els.toggleAll.addEventListener('click', () => {
    const filtered = getFilteredItems();
    const allOpen = filtered.every((item) => state.openIds.has(item.id));
    filtered.forEach((item) => {
      if (allOpen) {
        state.openIds.delete(item.id);
      } else {
        state.openIds.add(item.id);
      }
    });
    renderList();
  });

  els.reset.addEventListener('click', () => {
    state.category = 'Todas';
    state.query = '';
    els.search.value = '';
    renderCategories();
    renderList();
  });

  renderCategories();
  renderList();
})();
