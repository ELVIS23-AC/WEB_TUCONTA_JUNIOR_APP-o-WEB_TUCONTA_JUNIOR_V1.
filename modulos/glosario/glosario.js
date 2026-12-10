(() => {
  'use strict';

  const root = document.getElementById('tcj-glosario-root');
  if (!root) return;

  const TERMS = [
    {
      acronym: 'UIT',
      name: 'Unidad Impositiva Tributaria',
      category: 'Conceptos Clave',
      tone: 'yellow',
      definition:
        'Valor de referencia en soles fijado anualmente por el MEF que sirve para calcular impuestos, topes de regímenes tributarios, deducciones y multas de SUNAT.',
      example: 'El límite anual del Régimen MYPE Tributario equivale a 1,700 UIT de ingresos netos.'
    },
    {
      acronym: 'RMT',
      name: 'Régimen MYPE Tributario',
      category: 'Regímenes',
      tone: 'blue',
      definition:
        'Régimen diseñado para micro y pequeñas empresas cuyos ingresos netos anuales no superan 1,700 UIT. Permite emitir todo tipo de comprobantes y tributar según la utilidad real.',
      example: 'Una pyme con utilidades anuales hasta 15 UIT aplica una tasa reducida del 10% de Impuesto a la Renta.'
    },
    {
      acronym: 'SIRE',
      name: 'Sistema Integrado de Registros Electrónicos',
      category: 'Sistemas SUNAT',
      tone: 'blue',
      definition:
        'Plataforma digital de SUNAT que genera propuestas automáticas del Registro de Ventas (RVIE) y Registro de Compras (RCE) a partir de los comprobantes electrónicos emitidos y recibidos.',
      example: 'Cada mes revisas, comparas o aceptas la propuesta del SIRE desde SUNAT Operaciones en Línea.'
    },
    {
      acronym: 'IGV',
      name: 'Impuesto General a las Ventas',
      category: 'Impuestos',
      tone: 'red',
      definition:
        'Impuesto indirecto del 18% (16% IGV + 2% IPM) que grava la venta de bienes muebles, prestación de servicios, contratos de construcción e importaciones en el país.',
      example: 'Por un servicio con Base Imponible de S/ 1,000, el IGV es S/ 180 y el Total a cobrar es S/ 1,180.'
    },
    {
      acronym: 'NRUS',
      name: 'Nuevo Régimen Único Simplificado',
      category: 'Regímenes',
      tone: 'blue',
      definition:
        'Régimen simplificado para pequeños negocios de personas naturales que sustituye el IGV y el Impuesto a la Renta por una cuota fija mensual de S/ 20 o S/ 50.',
      example: 'Una bodega que vende S/ 4,200 al mes paga únicamente S/ 20 en la Categoría 1.'
    },
    {
      acronym: 'RER',
      name: 'Régimen Especial de Renta',
      category: 'Regímenes',
      tone: 'blue',
      definition:
        'Régimen orientado a pequeñas empresas de comercio, industria o servicios con ingresos o compras anuales de hasta S/ 525,000. Paga 1.5% mensual de Renta más 18% de IGV.',
      example: 'No requiere presentar Declaración Jurada Anual de Impuesto a la Renta.'
    },
    {
      acronym: 'RUC',
      name: 'Registro Único de Contribuyentes',
      category: 'Conceptos Clave',
      tone: 'yellow',
      definition:
        'Código numérico de 11 dígitos que identifica de forma única a toda persona natural o jurídica ante la SUNAT para emitir comprobantes y cumplir obligaciones tributarias.',
      example: 'Empieza con 10 para personas naturales y con 20 para personas jurídicas (empresas).'
    },
    {
      acronym: 'Clave SOL',
      name: 'SUNAT Operaciones en Línea',
      category: 'Sistemas SUNAT',
      tone: 'blue',
      definition:
        'Credencial digital (usuario y contraseña) otorgada por SUNAT para realizar trámites virtuales, emitir comprobantes electrónicos, revisar el SIRE y presentar declaraciones.',
      example: 'Permite declarar y pagar el Formulario Virtual 1683 de Renta de 1era Categoría desde casa.'
    },
    {
      acronym: 'Crédito Fiscal',
      name: 'IGV a favor por compras del negocio',
      category: 'Impuestos',
      tone: 'red',
      definition:
        'Monto de IGV pagado en tus facturas de compra vinculadas al negocio que puedes descontar del IGV cobrado en tus ventas del mismo periodo.',
      example: 'Si cobraste S/ 540 de IGV en ventas y pagaste S/ 360 en compras con factura, solo abonas S/ 180.'
    },
    {
      acronym: 'SPOT',
      name: 'Sistema de Detracciones',
      category: 'Impuestos',
      tone: 'red',
      definition:
        'Mecanismo por el cual el comprador descuenta un porcentaje del precio de ciertos bienes o servicios y lo deposita en la cuenta de detracciones del proveedor en el Banco de la Nación.',
      example: 'Ese saldo acumulado solo puede usarse para pagar impuestos, multas o contribuciones ante SUNAT.'
    },
    {
      acronym: '1era Cat.',
      name: 'Renta de Primera Categoría',
      category: 'Impuestos',
      tone: 'red',
      definition:
        'Impuesto que grava los ingresos obtenidos por el arrendamiento o subarrendamiento de bienes inmuebles (casas, departamentos, locales) o muebles (vehículos, maquinaria).',
      example: 'Se calcula aplicando el 5% directo sobre el alquiler mensual pactado.'
    },
    {
      acronym: 'CPE',
      name: 'Comprobante de Pago Electrónico',
      category: 'Sistemas SUNAT',
      tone: 'yellow',
      definition:
        'Documento digital con validez legal y tributaria (factura electrónica, boleta electrónica, nota de crédito o recibo por honorarios) que acredita una operación económica.',
      example: 'El archivo XML firmado digitalmente es el comprobante oficial; el PDF es su representación impresa.'
    }
  ].sort((a, b) => a.acronym.localeCompare(b.acronym, 'es'));

  const state = {
    query: '',
    category: 'Todas',
    letter: 'Todas'
  };

  const els = {
    search: root.querySelector('#tcj-glosario-search'),
    count: root.querySelector('#tcj-glosario-count'),
    categories: root.querySelector('#tcj-glosario-categories'),
    letters: root.querySelector('#tcj-glosario-letters'),
    grid: root.querySelector('#tcj-glosario-grid'),
    empty: root.querySelector('#tcj-glosario-empty'),
    reset: root.querySelector('#tcj-glosario-reset')
  };

  const normalize = (str) =>
    str
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');

  const getInitial = (acronym) => {
    const ch = normalize(acronym.trim()).charAt(0).toUpperCase();
    return /^[A-Z]$/.test(ch) ? ch : '#';
  };

  const getCategories = () => ['Todas', ...new Set(TERMS.map((t) => t.category))];

  const getLetters = () => ['Todas', ...new Set(TERMS.map((t) => getInitial(t.acronym)))];

  const getFiltered = () => {
    const q = normalize(state.query.trim());
    return TERMS.filter((t) => {
      if (state.category !== 'Todas' && t.category !== state.category) return false;
      if (state.letter !== 'Todas' && getInitial(t.acronym) !== state.letter) return false;
      if (!q) return true;
      const haystack = normalize(`${t.acronym} ${t.name} ${t.definition} ${t.example} ${t.category}`);
      return haystack.includes(q);
    });
  };

  const renderCategories = () => {
    els.categories.textContent = '';
    getCategories().forEach((cat) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `tcj-glosario__cat-btn${state.category === cat ? ' is-active' : ''}`;
      btn.textContent = cat;
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', String(state.category === cat));
      btn.addEventListener('click', () => {
        state.category = cat;
        renderCategories();
        renderGrid();
      });
      els.categories.appendChild(btn);
    });
  };

  const renderLetters = () => {
    els.letters.textContent = '';
    getLetters().forEach((letter) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `tcj-glosario__letter-btn${state.letter === letter ? ' is-active' : ''}`;
      btn.textContent = letter;
      btn.addEventListener('click', () => {
        state.letter = letter;
        renderLetters();
        renderGrid();
      });
      els.letters.appendChild(btn);
    });
  };

  const renderGrid = () => {
    const filtered = getFiltered();
    els.count.textContent = `${filtered.length} ${filtered.length === 1 ? 'término' : 'términos'}`;
    els.grid.textContent = '';

    if (filtered.length === 0) {
      els.empty.hidden = false;
      return;
    }
    els.empty.hidden = true;

    filtered.forEach((term) => {
      const card = document.createElement('article');
      card.className = 'tcj-glosario__card';

      const top = document.createElement('div');
      top.className = 'tcj-glosario__card-top';

      const acronym = document.createElement('span');
      acronym.className = 'tcj-glosario__acronym';
      acronym.textContent = term.acronym;

      const tag = document.createElement('span');
      tag.className = `tcj-glosario__tag tcj-glosario__tag--${term.tone}`;
      tag.textContent = term.category;

      top.append(acronym, tag);

      const title = document.createElement('h2');
      title.className = 'tcj-glosario__term-name';
      title.textContent = term.name;

      const def = document.createElement('p');
      def.className = 'tcj-glosario__def';
      def.textContent = term.definition;

      const example = document.createElement('div');
      example.className = 'tcj-glosario__example';
      const strong = document.createElement('strong');
      strong.textContent = 'Ejemplo: ';
      example.append(strong, document.createTextNode(term.example));

      card.append(top, title, def, example);
      els.grid.appendChild(card);
    });
  };

  els.search.addEventListener('input', (e) => {
    state.query = e.target.value;
    renderGrid();
  });

  els.reset.addEventListener('click', () => {
    state.query = '';
    state.category = 'Todas';
    state.letter = 'Todas';
    els.search.value = '';
    renderCategories();
    renderLetters();
    renderGrid();
  });

  renderCategories();
  renderLetters();
  renderGrid();
})();
