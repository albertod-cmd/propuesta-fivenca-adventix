/* ==========================================================================
   ADVENTIX × FIVENCA — WORKSPACE & CATALOG CONTROLLER (app.js)
   Pure click-state controller for the 5-screen FinCorp OS app-frame and the
   12-item optimization catalog. All page motion, shaders, hero entrance,
   scroll moments and diagram pulses are driven natively by kit/*.js.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  /* ------------------------------------------------------------------------
     1. FINCORP OS APP-FRAME: 5-MODULE SWITCHER + VALUE INSPECTOR RAIL
     ------------------------------------------------------------------------ */
  const valueMeta = [
    {
      kicker: 'VALOR AGREGADO · MÓDULO 01',
      title: 'Control ejecutivo inmediato sin reconstruir estatus por correo',
      desc: 'Unifica en una sola vista las emisiones públicas, colocaciones privadas FAM y reportos agrícolas, identificando de inmediato quién detiene el siguiente hito y alimentando el Comité de Ventas de los lunes.',
      actors: 'FinCorp, Legal, Cumplimiento, Operaciones y Mesa',
      impact: 'Elimina retrasos por feriados, cierres de mes y pasos bloqueados'
    },
    {
      kicker: 'VALOR AGREGADO · MÓDULO 02',
      title: 'Recolección progresiva de 44 recaudos sin fricción con el cliente',
      desc: 'El emisor entrega recaudos a medida que los completa. El portal adapta requisitos según instrumento (sin auditoría externa al originador en Titularizaciones) y envía el Cap Table directo a Cumplimiento.',
      actors: 'Cliente Emisor, Accionistas (>10%), Cumplimiento y FinCorp',
      impact: 'Acelera Beneficiarios Finales y valida vigencia < 90 días'
    },
    {
      kicker: 'VALOR AGREGADO · MÓDULO 03',
      title: 'De estados financieros en PDF al Semáforo y Propuesta en minutos',
      desc: 'Extrae balances auditados en términos constantes API, valida absorción ≤ 40% y deuda/ingreso < 25%, simula costos de los 5 productos y redacta variaciones financieras para el Prospecto.',
      actors: 'Analistas FinCorp, Comité de Gestión y Calificadoras (meta A1)',
      impact: 'Ahorra días de vaciado contable y previene cobros sorpresa'
    },
    {
      kicker: 'VALOR AGREGADO · MÓDULO 04',
      title: 'Cero doble tipeo en ~15 archivos y protección total ante SITRAD',
      desc: 'Adapta cláusulas según moneda (Bs., indexada BCV o USD) y bolsa (BVC o BPVB), audita errores del portal SAOP y bloquea el envío a SITRAD hasta verificar sellos húmedos y Código ISIN.',
      actors: 'FinCorp, Legal, Notaría, SUNAVAL, CVV y BVC / BPVB',
      impact: 'Evita errores irreversibles en custodia y observaciones en SAOP'
    },
    {
      kicker: 'VALOR AGREGADO · MÓDULO 05',
      title: 'Vigilancia automática de cupones CVV, garantías y comités',
      desc: 'Dispara avisos 4, 2 y 1 semanas antes con proyección cambiaria BCV para fondear en CVV 48h antes; concilia 2 vs. 8 decimales y día 172 en Bolpriaven; y prepara paneles de lunes y martes.',
      actors: 'Emisor, CVV, Almacén General, Bolpriaven y Directiva Fivenca',
      impact: 'Repago puntual a inversionistas y cobertura patrimonial activa'
    }
  ];

  const modBtns = document.querySelectorAll('.os-mod-btn');
  const panes = document.querySelectorAll('.os-pane');
  const sideLinks = document.querySelectorAll('.os-side-link');
  const valKicker = document.getElementById('os-val-kicker');
  const valTitle = document.getElementById('os-val-title');
  const valDesc = document.getElementById('os-val-desc');
  const valActors = document.getElementById('os-val-actors');
  const valImpact = document.getElementById('os-val-impact');

  const selectModule = (idx) => {
    modBtns.forEach((b, i) => {
      const on = i === idx;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    panes.forEach((p, i) => {
      p.hidden = i !== idx;
    });
    sideLinks.forEach((sl, i) => {
      if (i === idx) {
        sl.style.background = '#001832';
        sl.style.color = '#FFFFFF';
        sl.style.fontWeight = '500';
      } else {
        sl.style.background = 'transparent';
        sl.style.color = '#42586E';
        sl.style.fontWeight = '400';
      }
    });
    const m = valueMeta[idx];
    if (m) {
      if (valKicker) valKicker.textContent = m.kicker;
      if (valTitle) valTitle.textContent = m.title;
      if (valDesc) valDesc.textContent = m.desc;
      if (valActors) valActors.textContent = m.actors;
      if (valImpact) valImpact.textContent = m.impact;
    }
  };

  modBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      selectModule(parseInt(btn.dataset.osMod || '0', 10));
    });
  });

  sideLinks.forEach((sl, idx) => {
    sl.style.cursor = 'pointer';
    sl.addEventListener('click', () => selectModule(idx));
  });

  /* ------------------------------------------------------------------------
     2. MODULE 01: PIPELINE FILTER BY BUSINESS LINE
     ------------------------------------------------------------------------ */
  const pipeBtns = document.querySelectorAll('#os-pipeline-filter button');
  const pipeRows = document.querySelectorAll('#os-pipeline-rows tbody tr');

  pipeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const line = btn.dataset.line || 'all';
      pipeBtns.forEach((b) => b.classList.toggle('is-on', b === btn));
      pipeRows.forEach((row) => {
        row.hidden = !(line === 'all' || row.dataset.rowLine === line);
      });
    });
  });

  /* ------------------------------------------------------------------------
     3. MODULE 02: CLIENT PORTAL (<90-DAY CUT VALIDATION DEMO)
     ------------------------------------------------------------------------ */
  const recBtn = document.getElementById('os-rec-btn');
  const recBox = document.getElementById('os-rec-interactive');
  const recNote = document.getElementById('os-rec-note');
  const recBadge = document.getElementById('os-rec-badge');
  const recBar = document.getElementById('os-rec-bar');
  let recDone = false;

  if (recBtn) {
    recBtn.addEventListener('click', () => {
      recDone = !recDone;
      if (recDone) {
        recBox.style.background = '#EEF9F5';
        recBox.style.borderColor = '#A8DFCE';
        recNote.style.color = '#005A43';
        recNote.textContent = 'Vigencia confirmada (41 días ≤ 90 días máx.) · Partidas sincronizadas con Prospecto';
        recBtn.textContent = 'Validado ✓ (Revertir)';
        if (recBadge) recBadge.textContent = '39 / 44 validados (89%)';
        if (recBar) recBar.style.width = '89%';
      } else {
        recBox.style.background = '#FBF7EE';
        recBox.style.borderColor = '#E5D4AD';
        recNote.style.color = '#7A5600';
        recNote.textContent = 'Regla regulatoria: antigüedad máxima ≤ 3 meses respecto a la presentación';
        recBtn.textContent = 'Validar vigencia de corte';
        if (recBadge) recBadge.textContent = '38 / 44 validados (86%)';
        if (recBar) recBar.style.width = '86%';
      }
    });
  }

  /* ------------------------------------------------------------------------
     4. MODULE 03: CREDIT AI SUB-TABS
     ------------------------------------------------------------------------ */
  const cSubBtns = document.querySelectorAll('#os-credit-subtabs button');
  const cPanes = document.querySelectorAll('[data-cpane]');

  cSubBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.cview || 'semaforo';
      cSubBtns.forEach((b) => b.classList.toggle('is-on', b === btn));
      cPanes.forEach((p) => {
        p.hidden = p.dataset.cpane !== target;
      });
    });
  });

  /* ------------------------------------------------------------------------
     5. MODULE 04: CURRENCY CLAUSE & PRE-SITRAD AUDIT
     ------------------------------------------------------------------------ */
  const clauses = {
    indexada: {
      calif: 'Exige: 2 calificadoras',
      text: '«Hasta por la cantidad de USD 100.000,00, negociables y liquidables en bolívares determinados al tipo de cambio publicado por el Banco Central de Venezuela a la fecha de su operación.»'
    },
    usd: {
      calif: 'Exige: 1 sola calificadora',
      text: '«Hasta por el monto de Cien Mil Dólares de los Estados Unidos de América (USD 100.000,00) determinados y liquidables directamente en moneda extranjera.»'
    },
    bs: {
      calif: 'Exige: 2 calificadoras',
      text: '«El equivalente en Bolívares a la cantidad de US$ 100.000,00 determinado al tipo de cambio de referencia publicado por el BCV a la fecha más cercana al Aviso de Prensa aprobado por SUNAVAL.»'
    }
  };

  const currBtns = document.querySelectorAll('#os-curr-tabs button');
  const currText = document.getElementById('os-curr-text');
  const currCalif = document.getElementById('os-curr-calif');

  currBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const k = btn.dataset.curr || 'indexada';
      currBtns.forEach((b) => b.classList.toggle('is-on', b === btn));
      if (clauses[k]) {
        if (currText) currText.textContent = clauses[k].text;
        if (currCalif) currCalif.textContent = clauses[k].calif;
      }
    });
  });

  const sitradBtn = document.getElementById('os-sitrad-btn');
  const sitradTitle = document.getElementById('os-sitrad-title');
  const sitradSub = document.getElementById('os-sitrad-sub');
  const docSts = document.querySelectorAll('.os-doc-st');
  let sitradChecked = false;

  if (sitradBtn) {
    sitradBtn.addEventListener('click', () => {
      sitradChecked = !sitradChecked;
      if (sitradChecked) {
        docSts.forEach((el) => {
          el.textContent = 'Firma + ISIN OK';
          el.style.color = '#006950';
        });
        if (sitradTitle) {
          sitradTitle.textContent = 'Candado Pre-SITRAD superado · Paquete habilitado para CVV';
          sitradTitle.style.color = '#005A43';
        }
        if (sitradSub) {
          sitradSub.textContent = 'Sellos húmedos verificados, Código ISIN insertado en Macrotítulo y Acta SAOP sin errores.';
        }
        sitradBtn.textContent = 'Verificado ✓ (Reiniciar)';
      } else {
        docSts.forEach((el) => {
          el.textContent = 'Sincronizado';
          el.style.color = '#52657A';
        });
        if (sitradTitle) {
          sitradTitle.textContent = 'Verificación obligatoria antes de subir a SITRAD (CVV)';
          sitradTitle.style.color = '#001832';
        }
        if (sitradSub) {
          sitradSub.textContent = 'Comprueba sellos húmedos, Código ISIN y ausencia de errores del Acta SAOP.';
        }
        sitradBtn.textContent = 'Ejecutar auditoría Pre-SITRAD';
      }
    });
  }

  /* ------------------------------------------------------------------------
     6. MODULE 05: BOLPRIAVEN MARGIN CALL SIMULATOR
     ------------------------------------------------------------------------ */
  const marginBtn = document.getElementById('os-margin-btn');
  const agroCard = document.getElementById('os-agro-card');
  const marginText = document.getElementById('os-margin-text');
  const marginChip = document.getElementById('os-margin-chip');
  let marginDropped = false;

  if (marginBtn) {
    marginBtn.addEventListener('click', () => {
      marginDropped = !marginDropped;
      if (marginDropped) {
        agroCard.style.background = '#FDF4F2';
        agroCard.style.borderColor = '#E7B9AE';
        marginText.style.color = '#8E2A17';
        marginText.textContent = 'Cobertura cayó a 1,18 : 1 (< 1,50 : 1) · Requerimiento de inventario enviado al cliente';
        marginChip.className = 'os-chip os-chip--warn';
        marginChip.textContent = 'Margin Call activo';
        marginBtn.textContent = 'Restaurar precio base';
      } else {
        agroCard.style.background = '#FFFFFF';
        agroCard.style.borderColor = 'rgba(0, 24, 50, 0.12)';
        marginText.style.color = '#006950';
        marginText.textContent = 'Cobertura actual: 1,52 : 1 (Mínimo contractual 1,50 : 1)';
        marginChip.className = 'os-chip os-chip--mint';
        marginChip.textContent = 'Garantía conforme';
        marginBtn.textContent = 'Simular caída de precio (-22%)';
      }
    });
  }

  /* ------------------------------------------------------------------------
     7. SECCIÓN 03: 12-ITEM OPTIMIZATION CATALOG FILTER
     ------------------------------------------------------------------------ */
  const optBtns = document.querySelectorAll('#opt-filters .opt-filter-btn');
  const optItems = document.querySelectorAll('#opt-grid .opt-item');

  optBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.opt || 'all';
      optBtns.forEach((b) => b.classList.toggle('is-on', b === btn));
      optItems.forEach((item) => {
        item.hidden = !(cat === 'all' || item.dataset.optCat === cat);
      });
    });
  });
});
