(() => {
  'use strict';

  const root = document.getElementById('tcj-guia-root');
  if (!root) return;

  const COMPANIES = [
    {
      id: 'eirl',
      sigla: 'E.I.R.L.',
      shortSocios: '1 accionista',
      title: 'Empresa Individual de Responsabilidad Limitada (E.I.R.L.)',
      subTitle: 'Características de la E.I.R.L.',
      badge: 'Solo 1 Accionista',
      intro: '',
      traits: [
        'Solo **un accionista**.',
        'No cuenta con una Junta General de Socios, Gerente o Directorio.',
        '**El Capital Social de la empresa no se convierte en acciones.**',
        'Utilizado en micro o pequeñas empresas.'
      ],
      legalName:
        'Es necesario que en el nombre de la empresa aparezca “Empresa Individual de Responsabilidad Limitada” o las siglas “E.I.R.L.”'
    },
    {
      id: 'srl',
      sigla: 'S.R.L.',
      shortSocios: '2 a 20 accionistas',
      title: 'Sociedad Comercial de Responsabilidad Limitada (S.R.L.)',
      subTitle: 'Características de una S.R.L.:',
      badge: '2 a 20 Accionistas',
      intro:
        'Una empresa constituida como una Sociedad de Responsabilidad Limitada es similar a la constituida como S.A.C., sin embargo, su estructura y manejo difiere. Las S.R.L. **tienden a ser empresas familiares**, en las cuales **los aportes de los socios** (capital social), **se reparten en partes iguales, acumulables e indivisibles**, no pueden denominarse acciones. Asimismo, los socios de las S.R.L. tienen una responsabilidad limitada, es decir, **no responden a las obligaciones de la empresa con su capital propio.**',
      traits: [
        'Tienen un **mínimo de 2 accionistas y un máximo de 20**.',
        'Está constituida por una **Junta General de Socios** y el **Gerente General**.',
        'El **Capital Social** de la empresa **no se convierte en acciones**.',
        'Utilizado en empresas familiares.',
        'El Capital Social debe estar pagado en al menos 25% de cada participación y depositado en las cuentas bancarias a nombre de la sociedad.',
        'Es la sociedad más económica para inscribir en la SUNARP.'
      ],
      legalName:
        'Es necesario que en el nombre de la empresa aparezca “Sociedad Comercial de Responsabilidad Limitada” o las siglas “S.R.L.”'
    },
    {
      id: 'sac',
      sigla: 'S.A.C.',
      shortSocios: '2 a 20 accionistas',
      title: 'Sociedad Anónima Cerrada (S.A.C.)',
      subTitle: 'Características de la S.A.C.:',
      badge: '2 a 20 Accionistas',
      intro: '',
      traits: [
        'Tiene un **mínimo de 2 accionistas y un máximo de 20**.',
        'Está constituida por la **Junta General de Accionistas, Gerencia** y el **Directorio** (opcional).',
        'No puede vender sus acciones en la BVL.',
        'Las **acciones tienen un derecho de adquisición preferente**, se tiene que ofertar primero a los accionistas de la empresa antes de realizar una venta a externos.',
        'Muy utilizada en pequeñas y medianas empresas.',
        'Permite un **mayor control sobre las decisiones de la empresa**.'
      ],
      legalName:
        'Es necesario que en el nombre de la empresa aparezca “Sociedad Anónima Cerrada” o las siglas “S.A.C.”'
    },
    {
      id: 'sa',
      sigla: 'S.A.',
      shortSocios: 'Mín. 2 · Sin máximo',
      title: 'Sociedad Anónima (S.A.)',
      subTitle: 'Características de la S.A.:',
      badge: 'Mín. 2 · Sin Máximo',
      intro: '',
      traits: [
        'Tienen un **mínimo de 2 accionistas y no tiene un máximo**.',
        'Se debe establecer una **Junta General de Accionistas, Gerencia General** y un **Directorio**.',
        'El Directorio y la Gerencia trabajan en conjunto para administrar la empresa.',
        'Puede **cotizar en la BVL**.',
        'Es **regulada por la Superintendencia del Mercado de Valores** (SMV).',
        'Gran **rigidez de gobernanza** por la necesidad en la transparencia y claridad de sus Estados Financieros.'
      ],
      legalName:
        'Es necesario que en el nombre de la empresa aparezca “Sociedad Anónima” o las siglas “S.A.”'
    },
    {
      id: 'saa',
      sigla: 'S.A.A.',
      shortSocios: 'Mín. 750 accionistas',
      title: 'Sociedad Anónima Abierta (S.A.A.)',
      subTitle: 'Características de la S.A.A.:',
      badge: 'Mín. 750 Accionistas',
      intro: '',
      traits: [
        'Tienen un **mínimo de 750 accionistas**.',
        'Se debe establecer una **Junta General de Accionistas, Gerencia General** y un **Directorio**.',
        'Se obtiene financiamiento a través de la **venta de acciones en la Bolsa de Valores Lima (BVL) y la emisión de bonos**.',
        'Es regulada por la Superintendencia del Mercado de Valores (SMV).',
        'Gran importancia en la transparencia de sus Estados Financieros.',
        'Más del 35% del capital pertenece a 175 accionistas o más.'
      ],
      legalName:
        'Es necesario que en el nombre de la empresa aparezca “Sociedad Anónima Abierta” o las siglas “S.A.A.”'
    }
  ];

  const REGIMES = [
    {
      id: 'nrus',
      sigla: 'NRUS',
      shortName: 'Nuevo RUS',
      fullName: 'Nuevo Régimen Único Simplificado (NRUS)',
      subtitle: 'Pequeños negocios con ingresos o compras mensuales hasta S/ 8,000',
      badge: 'Cero Libros Contables',
      tiers: [
        {
          tag: 'Categorías 1 y 2',
          limit: 'Hasta S/ 8,000 mensuales (S/ 96,000 anuales)',
          emptyNote:
            'No hay obligación de llevar libros ni registros contables. Solo debes conservar en orden cronológico los comprobantes de pago emitidos y aquellos que sustenten tus compras.'
        }
      ]
    },
    {
      id: 'rer',
      sigla: 'RER',
      shortName: 'Régimen Especial',
      fullName: 'Régimen Especial de Renta (RER)',
      subtitle: 'Actividades de comercio, industria o servicios hasta S/ 525,000 anuales',
      badge: '2 Registros Obligatorios',
      tiers: [
        {
          tag: 'Tramo Único RER',
          limit: 'Ingresos o compras netas anuales hasta S/ 525,000',
          books: ['Registro de Ventas', 'Registro de Compras']
        }
      ]
    },
    {
      id: 'rmt',
      sigla: 'RMT',
      shortName: 'Régimen MYPE',
      fullName: 'Régimen MYPE Tributario (RMT)',
      subtitle: 'Libros según nivel de ingresos anuales (Art. 11 del D.L. N° 1269)',
      badge: '3 Tramos según UIT',
      tiers: [
        {
          tag: 'Tramo 1',
          limit: 'Ingresos Netos hasta 300 UIT',
          books: ['Registro de Ventas', 'Registro de Compras', 'Libro Diario de Formato Simplificado']
        },
        {
          tag: 'Tramo 2',
          limit: 'Desde 300 UIT hasta 500 UIT de Ingresos Brutos',
          books: ['Registro de Ventas', 'Registro de Compras', 'Libro Diario', 'Libro Mayor']
        },
        {
          tag: 'Tramo 3',
          limit: 'Ingresos Brutos mayores a 500 UIT y que no superen 1,700 UIT',
          books: [
            'Registro de Ventas',
            'Registro de Compras',
            'Libro Diario',
            'Libro Mayor',
            'Libro de Inventarios y Balances'
          ]
        }
      ]
    },
    {
      id: 'rg',
      sigla: 'RG',
      shortName: 'Régimen General',
      fullName: 'Régimen General de Renta (RG)',
      subtitle: 'Libros contables obligatorios según volumen de ingresos brutos anuales',
      badge: 'Hasta Contabilidad Completa',
      tiers: [
        {
          tag: 'Tramo 1',
          limit: 'Ingresos Brutos hasta 300 UIT',
          books: ['Registro de Ventas', 'Registro de Compras', 'Libro Diario de Formato Simplificado']
        },
        {
          tag: 'Tramo 2',
          limit: 'Ingresos Brutos desde 300 UIT hasta 500 UIT',
          books: ['Registro de Ventas', 'Registro de Compras', 'Libro Diario', 'Libro Mayor']
        },
        {
          tag: 'Tramo 3',
          limit: 'Ingresos Brutos mayores a 500 UIT y que no superen 1,700 UIT',
          books: [
            'Registro de Ventas',
            'Registro de Compras',
            'Libro Diario',
            'Libro Mayor',
            'Libro de Inventarios y Balances'
          ]
        },
        {
          tag: 'Contabilidad Completa',
          limit: 'Ingresos Brutos anuales mayores a 1,700 UIT',
          books: [
            'Registro de Ventas',
            'Registro de Compras',
            'Libro Diario',
            'Libro Mayor',
            'Libro de Inventarios y Balances',
            'Libro Caja y Bancos'
          ]
        }
      ]
    }
  ];

  const state = {
    companyIdx: 0,
    regimeId: 'rmt'
  };

  /* Renderizador seguro de negritas (**texto**) sin usar innerHTML */
  const appendFormattedText = (container, text) => {
    text.split(/(\*\*.*?\*\*)/g).forEach((part) => {
      if (!part) return;
      if (part.startsWith('**') && part.endsWith('**')) {
        const strong = document.createElement('strong');
        strong.textContent = part.slice(2, -2);
        container.appendChild(strong);
      } else {
        container.appendChild(document.createTextNode(part));
      }
    });
  };

  /* Sub-navegación entre Test de Régimen, Formas Societarias y Libros Contables */
  const menuBtns = root.querySelectorAll('.tcj-guia__menu-item');
  const panels = {
    test: root.querySelector('#tcj-guia-test'),
    empresas: root.querySelector('#tcj-guia-empresas'),
    libros: root.querySelector('#tcj-guia-libros')
  };

  menuBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-guia-view');
      menuBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-selected', active);
        b.setAttribute('aria-selected', String(active));
      });
      Object.entries(panels).forEach(([k, el]) => {
        if (el) el.hidden = k !== target;
      });
    });
  });

  /* Test Interactivo de Régimen Tributario (3 Pasos) */
  const REGIME_RESULTS = {
    nrus: {
      title: 'Nuevo RUS (NRUS)',
      desc: 'Cuota fija mensual de S/ 20 (hasta S/ 5,000) o S/ 50 (hasta S/ 8,000). Sin IGV ni emisión de facturas.'
    },
    rer: {
      title: 'Régimen Especial de Renta (RER)',
      desc: 'Cuota mensual de 1.5% de renta + 18% de IGV. Sin declaración jurada anual.'
    },
    rmt: {
      title: 'Régimen MYPE Tributario (RMT)',
      desc: 'Pago a cuenta mensual de 1% (hasta 300 UIT) o 1.5%/coeficiente + 18% de IGV. Renta anual de 10% hasta 15 UIT y 29.5% sobre el exceso.'
    },
    rg: {
      title: 'Régimen General (RG)',
      desc: 'Sin límite de ingresos. Pago a cuenta mensual de 1.5% o coeficiente + 18% de IGV. Renta anual de 29.5% sobre la utilidad neta.'
    }
  };

  const testState = { q1: null, q2: null, q3: null, excluded: false };
  let currentRecommendedTitle = '';

  const testOptBtns = root.querySelectorAll('[data-test-q]');
  const testExclWrap = root.querySelector('#tcj-test-excl-wrap');
  const testExclBtns = root.querySelectorAll('[data-test-excl]');
  const testResultBox = root.querySelector('#tcj-test-result');
  const testEmptyBox = root.querySelector('#tcj-test-empty');
  const testProgressBadge = root.querySelector('#tcj-test-progress');
  const testDoneBox = root.querySelector('#tcj-test-done');
  const testRegName = root.querySelector('#tcj-test-reg-name');
  const testRegDesc = root.querySelector('#tcj-test-reg-desc');
  const testResetBtn = root.querySelector('#tcj-test-reset');
  const testConsultBtn = root.querySelector('#tcj-test-consult');

  const computeRecommendedRegime = () => {
    const { q1, q2, q3, excluded } = testState;
    if (q2 === 'nolimit') return REGIME_RESULTS.rg;
    if (q2 === 'a1700uit') return REGIME_RESULTS.rmt;
    if (q3 === 'boleta') {
      if (q1 === 'pn' && (q2 === 'm5k' || q2 === 'm8k')) {
        return REGIME_RESULTS.nrus;
      }
      return REGIME_RESULTS.rer;
    }
    if (excluded) return REGIME_RESULTS.rmt;
    return REGIME_RESULTS.rer;
  };

  const updateTestUI = () => {
    const needsSubchoice =
      testState.q3 === 'factura' &&
      (testState.q2 === 'm5k' || testState.q2 === 'm8k' || testState.q2 === 'a525k' || testState.q2 === null);
    if (testExclWrap) {
      testExclWrap.hidden = !needsSubchoice;
    }

    const answeredCount = [testState.q1, testState.q2, testState.q3].filter(Boolean).length;
    if (answeredCount < 3) {
      currentRecommendedTitle = '';
      testResultBox.classList.remove('is-ready');
      testEmptyBox.hidden = false;
      testDoneBox.hidden = true;
      testProgressBadge.textContent = `${answeredCount} de 3 pasos`;
      return;
    }

    const rec = computeRecommendedRegime();
    currentRecommendedTitle = rec.title;
    testResultBox.classList.add('is-ready');
    testEmptyBox.hidden = true;
    testDoneBox.hidden = false;
    testRegName.textContent = rec.title;
    testRegDesc.textContent = rec.desc;
  };

  testOptBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const qKey = btn.getAttribute('data-test-q');
      const val = btn.getAttribute('data-test-val');
      testState[qKey] = val;

      root.querySelectorAll(`[data-test-q="${qKey}"]`).forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-checked', String(active));
      });
      updateTestUI();
    });
  });

  testExclBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      testState.excluded = btn.getAttribute('data-test-excl') === 'si';
      testExclBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-checked', String(active));
      });
      updateTestUI();
    });
  });

  if (testResetBtn) {
    testResetBtn.addEventListener('click', () => {
      testState.q1 = null;
      testState.q2 = null;
      testState.q3 = null;
      testState.excluded = false;
      testOptBtns.forEach((b) => {
        b.classList.remove('is-active');
        b.setAttribute('aria-checked', 'false');
      });
      testExclBtns.forEach((b) => {
        const isDefault = b.getAttribute('data-test-excl') === 'no';
        b.classList.toggle('is-active', isDefault);
        b.setAttribute('aria-checked', String(isDefault));
      });
      updateTestUI();
    });
  }

  if (testConsultBtn) {
    testConsultBtn.addEventListener('click', () => {
      if (!currentRecommendedTitle) return;
      const localContact = document.getElementById('serv-contact-card') || document.getElementById('tcj-contacto-card');
      if (localContact && typeof window.tcjOpenConsultation === 'function') {
        window.tcjOpenConsultation(currentRecommendedTitle);
      } else {
        window.location.href = `../../index.html?consulta=${encodeURIComponent(currentRecommendedTitle)}#contacto`;
      }
    });
  }

  /* Render 5 Tipos de Empresas */
  const empTabs = root.querySelector('#tcj-emp-tabs');
  const empStage = root.querySelector('#tcj-emp-stage');

  const renderEmpTabs = () => {
    empTabs.textContent = '';
    COMPANIES.forEach((c, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `tcj-emp-btn${state.companyIdx === idx ? ' is-active' : ''}`;
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', String(state.companyIdx === idx));

      const st = document.createElement('strong');
      st.textContent = c.sigla;
      const sp = document.createElement('span');
      sp.textContent = c.shortSocios;
      btn.append(st, sp);

      btn.addEventListener('click', () => {
        state.companyIdx = idx;
        renderEmpTabs();
        renderEmpDossier();
      });
      empTabs.appendChild(btn);
    });
  };

  const renderEmpDossier = () => {
    empStage.textContent = '';
    const comp = COMPANIES[state.companyIdx];
    if (!comp) return;

    const dossier = document.createElement('article');
    dossier.className = 'tcj-emp-dossier';

    const banner = document.createElement('header');
    banner.className = 'tcj-emp-banner';

    const left = document.createElement('div');
    const kicker = document.createElement('span');
    kicker.className = 'tcj-emp-banner__kicker';
    kicker.textContent = `Forma Societaria · ${state.companyIdx + 1} de ${COMPANIES.length}`;
    const title = document.createElement('h2');
    title.className = 'tcj-emp-banner__title';
    title.textContent = comp.title;
    left.append(kicker, title);

    const badge = document.createElement('span');
    badge.className = 'tcj-emp-banner__badge';
    badge.textContent = comp.badge;
    banner.append(left, badge);
    dossier.appendChild(banner);

    if (comp.intro) {
      const overview = document.createElement('div');
      overview.className = 'tcj-emp-overview';
      const p = document.createElement('p');
      appendFormattedText(p, comp.intro);
      overview.appendChild(p);
      dossier.appendChild(overview);
    }

    const subbar = document.createElement('div');
    subbar.className = 'tcj-emp-subbar';
    const subTitle = document.createElement('span');
    subTitle.className = 'tcj-emp-subbar__title';
    subTitle.textContent = comp.subTitle;

    const navArrows = document.createElement('div');
    navArrows.className = 'tcj-emp-nav-arrows';
    const prevBtn = document.createElement('button');
    prevBtn.type = 'button';
    prevBtn.className = 'tcj-emp-arrow';
    prevBtn.textContent = '← Anterior';
    prevBtn.addEventListener('click', () => {
      state.companyIdx = (state.companyIdx - 1 + COMPANIES.length) % COMPANIES.length;
      renderEmpTabs();
      renderEmpDossier();
    });

    const nextBtn = document.createElement('button');
    nextBtn.type = 'button';
    nextBtn.className = 'tcj-emp-arrow';
    nextBtn.textContent = 'Siguiente →';
    nextBtn.addEventListener('click', () => {
      state.companyIdx = (state.companyIdx + 1) % COMPANIES.length;
      renderEmpTabs();
      renderEmpDossier();
    });

    navArrows.append(prevBtn, nextBtn);
    subbar.append(subTitle, navArrows);
    dossier.appendChild(subbar);

    const ul = document.createElement('ul');
    ul.className = 'tcj-emp-traits';

    comp.traits.forEach((trait, i) => {
      const li = document.createElement('li');
      li.className = 'tcj-emp-trait';
      const dot = document.createElement('span');
      dot.className = 'tcj-emp-trait__dot';
      dot.textContent = String(i + 1).padStart(2, '0');
      const txt = document.createElement('span');
      appendFormattedText(txt, trait);
      li.append(dot, txt);
      ul.appendChild(li);
    });

    if (comp.legalName) {
      const legalLi = document.createElement('li');
      legalLi.className = 'tcj-emp-trait tcj-emp-trait--legal';
      const dot = document.createElement('span');
      dot.className = 'tcj-emp-trait__dot';
      dot.textContent = 'Denominación';
      const txt = document.createElement('span');
      appendFormattedText(txt, comp.legalName);
      legalLi.append(dot, txt);
      ul.appendChild(legalLi);
    }

    dossier.appendChild(ul);
    empStage.appendChild(dossier);
  };

  /* Render Libros Contables por Régimen */
  const regTabs = root.querySelector('#tcj-lib-regimes');
  const libContent = root.querySelector('#tcj-lib-content');

  const renderRegimeTabs = () => {
    regTabs.textContent = '';
    REGIMES.forEach((reg) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `tcj-reg-btn${state.regimeId === reg.id ? ' is-active' : ''}`;
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', String(state.regimeId === reg.id));

      const s = document.createElement('span');
      s.className = 'tcj-reg-btn__sigla';
      s.textContent = reg.sigla;

      const n = document.createElement('span');
      n.className = 'tcj-reg-btn__name';
      n.textContent = reg.shortName;

      btn.append(s, n);
      btn.addEventListener('click', () => {
        state.regimeId = reg.id;
        renderRegimeTabs();
        renderRegimeContent();
      });
      regTabs.appendChild(btn);
    });
  };

  const renderRegimeContent = () => {
    libContent.textContent = '';
    const reg = REGIMES.find((r) => r.id === state.regimeId);
    if (!reg) return;

    const card = document.createElement('article');
    card.className = 'tcj-lib-card';

    const banner = document.createElement('header');
    banner.className = 'tcj-lib-card__banner';

    const left = document.createElement('div');
    const title = document.createElement('h2');
    title.className = 'tcj-lib-card__title';
    title.textContent = reg.fullName;
    const sub = document.createElement('p');
    sub.className = 'tcj-lib-card__sub';
    sub.textContent = reg.subtitle;
    left.append(title, sub);

    const badge = document.createElement('span');
    badge.className = 'tcj-lib-card__badge';
    badge.textContent = reg.badge;

    banner.append(left, badge);

    const colsHead = document.createElement('div');
    colsHead.className = 'tcj-lib-cols-head';
    const hLeft = document.createElement('span');
    hLeft.textContent = 'Tramo / Límite de Ingresos';
    const hRight = document.createElement('span');
    hRight.textContent = 'Libros y Registros Obligatorios';
    colsHead.append(hLeft, hRight);

    const tiersWrap = document.createElement('div');
    tiersWrap.className = 'tcj-lib-tiers';

    reg.tiers.forEach((tier) => {
      const row = document.createElement('div');
      row.className = 'tcj-lib-row';

      const colLeft = document.createElement('div');
      colLeft.className = 'tcj-lib-col-left';
      const tag = document.createElement('span');
      tag.className = 'tcj-lib-row__limit-tag';
      tag.textContent = tier.tag;
      const lim = document.createElement('h3');
      lim.className = 'tcj-lib-row__limit';
      lim.textContent = tier.limit;
      colLeft.append(tag, lim);

      const colRight = document.createElement('div');
      colRight.className = 'tcj-lib-col-right';
      if (tier.emptyNote) {
        const note = document.createElement('p');
        note.className = 'tcj-lib-note';
        note.textContent = tier.emptyNote;
        colRight.appendChild(note);
      } else {
        const ul = document.createElement('ul');
        ul.className = 'tcj-lib-books';
        tier.books.forEach((b) => {
          const li = document.createElement('li');
          li.className = 'tcj-lib-book';
          li.textContent = b;
          ul.appendChild(li);
        });
        colRight.appendChild(ul);
      }

      row.append(colLeft, colRight);
      tiersWrap.appendChild(row);
    });

    card.append(banner, colsHead, tiersWrap);
    libContent.appendChild(card);
  };

  renderEmpTabs();
  renderEmpDossier();
  renderRegimeTabs();
  renderRegimeContent();
})();
