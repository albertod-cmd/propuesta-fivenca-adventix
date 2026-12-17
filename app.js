/* ==========================================================================
   ADVENTIX × FIVENCA — INTERACTIVE PRESENTATION ENGINE (app.js)
   Handles: Scroll Progress, Sticky Nav Highlight, IntersectionObserver Reveals,
            Animated Counters, Hero Mouse Parallax, 6-Stage Workflow Stepper,
            5 Live UI Prototype Interactions, and Optimization Filters.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  /* ------------------------------------------------------------------------
     1. SCROLL PROGRESS BAR & STICKY NAVBAR STATE + ACTIVE SECTION SPY
     ------------------------------------------------------------------------ */
  const progressBar = document.getElementById('scroll-progress');
  const mainNav = document.getElementById('main-nav');
  const navLinks = document.querySelectorAll('.nav-link');
  const trackedSections = ['introduccion', 'propuesta', 'optimizaciones', 'conclusion']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  const onScroll = () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;

    if (progressBar) {
      progressBar.style.width = `${pct}%`;
    }

    if (mainNav) {
      mainNav.classList.toggle('scrolled', scrollTop > 24);
    }

    // Active section highlight
    let currentId = '';
    const triggerPoint = scrollTop + 180;
    for (const sec of trackedSections) {
      if (sec.offsetTop <= triggerPoint) {
        currentId = sec.id;
      }
    }
    navLinks.forEach((link) => {
      link.classList.toggle('active', link.dataset.section === currentId);
    });
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ------------------------------------------------------------------------
     2. SCROLL REVEAL ANIMATIONS (IntersectionObserver)
     ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* ------------------------------------------------------------------------
     3. ANIMATED KPI COUNTERS ON SCROLL
     ------------------------------------------------------------------------ */
  const counters = document.querySelectorAll('.counter');
  const animateCounter = (el) => {
    const target = parseInt(el.dataset.target || '0', 10);
    const duration = 1400;
    const start = performance.now();

    const step = (now) => {
      const elapsed = now - start;
      const progress = Math.min(1, elapsed / duration);
      // easeOutQuart
      const eased = 1 - Math.pow(1 - progress, 4);
      el.textContent = Math.round(eased * target).toString();
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = target.toString();
      }
    };
    requestAnimationFrame(step);
  };

  if ('IntersectionObserver' in window) {
    const counterObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );
    counters.forEach((c) => counterObserver.observe(c));
  } else {
    counters.forEach((c) => {
      c.textContent = c.dataset.target || '0';
    });
  }

  /* ------------------------------------------------------------------------
     4. HERO MOUSE PARALLAX FOR FLOATING OBJECTS
     ------------------------------------------------------------------------ */
  const heroSection = document.getElementById('inicio');
  const parallaxLayers = document.querySelectorAll('.parallax-layer');

  if (heroSection && parallaxLayers.length > 0 && window.matchMedia('(pointer: fine)').matches) {
    heroSection.addEventListener('mousemove', (e) => {
      const rect = heroSection.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / rect.width - 0.5;
      const relY = (e.clientY - rect.top) / rect.height - 0.5;

      parallaxLayers.forEach((layer) => {
        const depth = parseFloat(layer.dataset.depth || '15');
        const moveX = relX * depth;
        const moveY = relY * depth;
        layer.style.translate = `${moveX}px ${moveY}px`;
      });
    });

    heroSection.addEventListener('mouseleave', () => {
      parallaxLayers.forEach((layer) => {
        layer.style.translate = '0px 0px';
      });
    });
  }

  /* ------------------------------------------------------------------------
     5. INTERACTIVE 6-STAGE WORKFLOW EXPLORER (+ AUTOPLAY)
     ------------------------------------------------------------------------ */
  const workflowData = [
    {
      badge: 'Fase 01 · Hitos 1 al 3 (~29 días → Ágil)',
      title: 'Captación Preliminar, Portal del Emisor y Filtro de Cumplimiento',
      desc: 'Tras la reunión exploratoria, la IA estructura la minuta y habilita el Portal del Cliente. El Oficial de Cumplimiento recibe automáticamente el árbol accionario (Cap Table >10%) para aprobar el perfil legal antes de invertir horas de análisis financiero.',
      input: 'Transcripción de reunión, NDA firmado digitalmente, recaudos preliminares y cédulas/RIF del Cap Table.',
      app: 'Genera Minuta y tareas, activa checklist personalizado de 44 recaudos por tipo de instrumento y notifica a Cumplimiento.',
      output: 'Visto bueno de Cumplimiento trazable, Declaración de Beneficiarios Finales adelantada y cero correos perdidos.'
    },
    {
      badge: 'Fase 02 · Análisis Crediticio y Propuesta Comercial',
      title: 'Extracción IA de EEFF en API, Semáforo de Crédito y Contratación',
      desc: 'El analista carga los EEFF auditados en PDF y el flujo de caja proyectado. El motor financiero calcula automáticamente los indicadores bajo normas constantes API y ensambla la Propuesta Comercial y el Contrato de Estructuración.',
      input: 'EEFF auditados (3 períodos + corte ≤3 meses), Cuestionario Funcional, Declaración de Deuda y Ficha Bancaria.',
      app: 'Valida Absorción ≤ 40% y Debt-to-Income < 25%, calcula Costo Efectivo (5 productos) y abre doble revisión Legal + FinCorp.',
      output: 'Informe de crédito con Semáforo, Propuesta PPT lista para Comité de Gestión y Contrato firmado sin retrabajo.'
    },
    {
      badge: 'Fase 03 · Hitos 4 y 5 (~64 días en paralelo → Comprimido)',
      title: 'Calificadoras de Riesgo y Armado Inteligente de Carpeta SAOP (SUNAVAL)',
      desc: 'Confirmado el anticipo de honorarios, se gestionan 2 calificadoras (Bs/BVC) o 1 sola (USD/Titularización) filtrando la data hacia nota A1, mientras la IA redacta borradores del Prospecto y ensambla los 29 recaudos del portal SAOP.',
      input: 'Plantilla EEFF comparativos SUNAVAL, borradores de Actas de Asamblea/Junta Directiva y dictámenes preliminares.',
      app: 'Redacta variaciones financieras del Prospecto (+270 párrafos) y audita errores en el Acta emitida por SAOP y calificadoras.',
      output: 'Expediente de 29 recaudos consistente al 100%, Prospecto hipervinculado y dictámenes finales sin errores.'
    },
    {
      badge: 'Fase 04 · Hitos 6 al 19 (~42 días → Blindado)',
      title: 'Providencia SUNAVAL, Sondeo de Mesa, Candado SITRAD y Código ISIN',
      desc: 'En paralelo al pago de autoliquidación SUNAVAL (2% + timbre fiscal), el Comité de Distribución fija condiciones con fideicomisos. Cinco días hábiles antes de salir, la app genera toda la papelería definitiva y valida custodia y bolsa.',
      input: 'Gestión de Cobro SUNAVAL (Forma 002-2022), apetito de mercado, N° de Providencia y contratos notariados.',
      app: 'Genera HT, Macrotítulo, Aviso de Prensa, Planilla ISIN y Tabla de Precios; bloquea carga a SITRAD si falta firma o ISIN.',
      output: 'Emisión creada sin errores irreversibles en SITRAD (CVV) o BPVB, Aviso de Prensa publicado y Operaciones lista.'
    },
    {
      badge: 'Fase 05 · Hitos 20 y 21 + Líneas Privada y Agrícola',
      title: 'Día de Colocación (30 días), Préstamos Privados FAM y Bolpriaven',
      desc: 'Monitorea en vivo la colocación total y cobro de comisiones (habilitando el aviso post-3:00 pm tras cierre BVC), gestiona prórrogas o recogidas de serie, y opera los flujos dedicados de Préstamos Privados y Bonos de Prenda Agrícolas.',
      input: 'Confirmaciones de compra de Operaciones, NDAs de inversionistas FAM o Bonos de Prenda del Almacén General.',
      app: 'Emite Certificados de Acreencia vía DocuSign (FAM) y concilia 2 vs. 8 decimales y póliza Todo Riesgo en SINEBA/Bolpriaven.',
      output: 'Serie colocada con trazabilidad completa o remanente recogido con Hoja de Términos y Macrotítulo actualizados.'
    },
    {
      badge: 'Fase 06 · Seguimiento Continuo Post-Emisión',
      title: 'Alertas de Cupones (4-2-1 Semanas), Margin Call y Comités Lunes/Martes',
      desc: 'Vigila automáticamente cada vencimiento de intereses y capital, la cobertura de inventarios físicos en garantía cada 15 días y alimenta los paneles ejecutivos semanales de Renta Fija y Macroeconomía.',
      input: 'Variación diaria del TDC BCV (últimos 7 días), reportes quincenales de Almacén y boletines BVC / Bolpriaven.',
      app: 'Envía avisos 4, 2 y 1 semanas antes exigiendo fondos 48h previas en CVV; alerta pago día 172 y Margin Call agrícola.',
      output: 'Repago puntual a inversionistas, garantías resguardadas y presentaciones de lunes y martes listas al instante.'
    }
  ];

  const stepBtns = document.querySelectorAll('#workflow-steps .step-btn');
  const wfProgressBar = document.getElementById('workflow-progress-bar');
  const wfDetail = document.getElementById('workflow-detail');
  const wfBadge = document.getElementById('wf-badge');
  const wfTitle = document.getElementById('wf-title');
  const wfDesc = document.getElementById('wf-desc');
  const wfIn = document.getElementById('wf-in');
  const wfApp = document.getElementById('wf-app');
  const wfOut = document.getElementById('wf-out');
  const autoplayBtn = document.getElementById('workflow-autoplay-btn');
  const autoplayDot = document.getElementById('autoplay-dot');
  const autoplayLabel = document.getElementById('autoplay-label');

  let currentStep = 0;
  let autoplayActive = true;
  let autoplayTimer = null;

  const setWorkflowStep = (idx) => {
    currentStep = idx;
    const item = workflowData[idx];
    if (!item) return;

    stepBtns.forEach((btn, i) => {
      btn.classList.toggle('active', i === idx);
    });

    if (wfProgressBar) {
      wfProgressBar.style.width = `${((idx + 1) / workflowData.length) * 100}%`;
    }

    if (wfDetail) {
      wfDetail.style.opacity = '0.45';
      setTimeout(() => {
        if (wfBadge) wfBadge.textContent = item.badge;
        if (wfTitle) wfTitle.textContent = item.title;
        if (wfDesc) wfDesc.textContent = item.desc;
        if (wfIn) wfIn.textContent = item.input;
        if (wfApp) wfApp.textContent = item.app;
        if (wfOut) wfOut.textContent = item.output;
        wfDetail.style.opacity = '1';
      }, 130);
    }
  };

  const startAutoplay = () => {
    clearInterval(autoplayTimer);
    autoplayTimer = setInterval(() => {
      if (autoplayActive) {
        setWorkflowStep((currentStep + 1) % workflowData.length);
      }
    }, 5200);
  };

  stepBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.dataset.step || '0', 10);
      autoplayActive = false;
      if (autoplayDot) autoplayDot.className = 'w-2 h-2 rounded-full bg-slate-400';
      if (autoplayLabel) autoplayLabel.textContent = 'Recorrido automático: Pausado';
      setWorkflowStep(idx);
    });
  });

  if (autoplayBtn) {
    autoplayBtn.addEventListener('click', () => {
      autoplayActive = !autoplayActive;
      if (autoplayDot) {
        autoplayDot.className = autoplayActive
          ? 'w-2 h-2 rounded-full bg-[#35F2C3]'
          : 'w-2 h-2 rounded-full bg-slate-400';
      }
      if (autoplayLabel) {
        autoplayLabel.textContent = autoplayActive
          ? 'Recorrido automático: Activo'
          : 'Recorrido automático: Pausado';
      }
    });
  }

  startAutoplay();

  /* ------------------------------------------------------------------------
     6. PROTOTYPE 1 INTERACTION: PIPELINE FILTER BY OPERATIONAL LINE
     ------------------------------------------------------------------------ */
  const pipelineBtns = document.querySelectorAll('#pipeline-filters button');
  const pipelineItems = document.querySelectorAll('#pipeline-list [data-item-line]');

  pipelineBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const line = btn.dataset.line || 'all';
      pipelineBtns.forEach((b) => b.classList.toggle('active', b === btn));
      pipelineItems.forEach((item) => {
        const match = line === 'all' || item.dataset.itemLine === line;
        item.style.display = match ? 'block' : 'none';
      });
    });
  });

  /* ------------------------------------------------------------------------
     7. PROTOTYPE 2 INTERACTION: SIMULATE CLIENT RECAUDO UPLOAD (<90 DAYS)
     ------------------------------------------------------------------------ */
  const uploadBtn = document.getElementById('simulate-upload-btn');
  const recaudoRow = document.getElementById('recaudo-interactive-row');
  const recaudoSub = document.getElementById('recaudo-interactive-sub');
  const recaudoBadge = document.getElementById('recaudos-counter-badge');
  const recaudoBar = document.getElementById('recaudos-bar');
  let uploadedSimulated = false;

  if (uploadBtn) {
    uploadBtn.addEventListener('click', () => {
      uploadedSimulated = !uploadedSimulated;
      if (uploadedSimulated) {
        recaudoRow.className = 'p-3.5 rounded-xl bg-emerald-50 border border-emerald-300 flex flex-wrap items-center justify-between gap-3 transition-all';
        recaudoSub.className = 'text-[11px] text-emerald-800 font-semibold';
        recaudoSub.textContent = '✓ Vigencia verificada (42 días < 90 días máx.) · Partidas API sincronizadas con Prospecto';
        uploadBtn.textContent = 'Validado ✓ (Revertir demo)';
        uploadBtn.className = 'px-3.5 py-1.5 rounded-lg bg-emerald-700 text-white font-bold text-xs cursor-pointer shrink-0';
        if (recaudoBadge) recaudoBadge.textContent = '39 / 44 Recaudos (89%)';
        if (recaudoBar) recaudoBar.style.width = '89%';
      } else {
        recaudoRow.className = 'p-3.5 rounded-xl bg-amber-50/70 border border-amber-300 flex flex-wrap items-center justify-between gap-3 transition-all';
        recaudoSub.className = 'text-[11px] text-amber-800';
        recaudoSub.textContent = 'Regla regulatoria: Vigencia máxima ≤ 3 meses a la fecha de presentación';
        uploadBtn.textContent = 'Simular Carga y Validar Fecha';
        uploadBtn.className = 'px-3.5 py-1.5 rounded-lg bg-[#001832] text-[#00D1FD] font-bold text-xs hover:opacity-90 transition-all cursor-pointer shrink-0';
        if (recaudoBadge) recaudoBadge.textContent = '38 / 44 Recaudos (86%)';
        if (recaudoBar) recaudoBar.style.width = '86%';
      }
    });
  }

  /* ------------------------------------------------------------------------
     8. PROTOTYPE 3 INTERACTION: CREDIT AI TABS (SEMÁFORO / COSTOS / PROSPECTO)
     ------------------------------------------------------------------------ */
  const creditTabBtns = document.querySelectorAll('#credit-tabs button');
  const creditPanels = {
    semaforo: document.getElementById('ctab-semaforo'),
    costos: document.getElementById('ctab-costos'),
    variaciones: document.getElementById('ctab-variaciones')
  };

  creditTabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.ctab || 'semaforo';
      creditTabBtns.forEach((b) => b.classList.toggle('active', b === btn));
      Object.entries(creditPanels).forEach(([key, panel]) => {
        if (panel) panel.classList.toggle('hidden', key !== target);
      });
    });
  });

  /* ------------------------------------------------------------------------
     9. PROTOTYPE 4 INTERACTION: CURRENCY CLAUSE & PRE-SITRAD LOCK SIMULATION
     ------------------------------------------------------------------------ */
  const currClauses = {
    indexada: {
      req: 'Requiere: 2 Calificadoras',
      clause: '"Hasta por la cantidad de USD 100.000,00, negociables y liquidables en bolívares determinados al tipo de cambio publicado por el Banco Central de Venezuela a la fecha de su operación."'
    },
    usd: {
      req: 'Requiere: 1 Sola Calificadora',
      clause: '"Hasta por el monto de Cien Mil Dólares de los Estados Unidos de América (USD 100.000,00) determinados y liquidables directamente en dicha moneda extranjera."'
    },
    bs: {
      req: 'Requiere: 2 Calificadoras',
      clause: '"El equivalente en Bolívares a la cantidad de US$ 100.000,00 determinado al tipo de cambio de referencia publicado por el BCV a la fecha más cercana al Aviso de Prensa aprobado por SUNAVAL."'
    }
  };

  const currBtns = document.querySelectorAll('#currency-selector button');
  const clausePreview = document.getElementById('currency-clause-preview');
  const califReq = document.getElementById('calificadoras-req');

  currBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.curr || 'indexada';
      currBtns.forEach((b) => b.classList.toggle('active', b === btn));
      if (currClauses[key]) {
        if (clausePreview) clausePreview.textContent = currClauses[key].clause;
        if (califReq) califReq.textContent = currClauses[key].req;
      }
    });
  });

  const auditBtn = document.getElementById('run-doc-audit-btn');
  const docStatuses = document.querySelectorAll('#doc-gen-grid .doc-status');
  const sitradMsg = document.getElementById('sitrad-audit-msg');
  const sitradSub = document.getElementById('sitrad-audit-sub');

  if (auditBtn) {
    auditBtn.addEventListener('click', () => {
      auditBtn.disabled = true;
      auditBtn.textContent = 'Auditando documentos...';

      docStatuses.forEach((st, idx) => {
        st.textContent = 'Generando...';
        st.className = 'doc-status text-[11px] font-bold text-amber-600';
        setTimeout(() => {
          st.textContent = '✓ Firmado + ISIN OK';
          st.className = 'doc-status text-[11px] font-bold text-emerald-700';
        }, 260 * (idx + 1));
      });

      setTimeout(() => {
        if (sitradMsg) {
          sitradMsg.textContent = '✓ Candado Pre-SITRAD Aprobado · Paquete Liberado sin Errores';
          sitradMsg.className = 'font-bold text-emerald-800';
        }
        if (sitradSub) {
          sitradSub.textContent = 'IA corrigió 2 palabras pegadas en Acta SAOP y validó Código ISIN en Macrotítulo.';
        }
        auditBtn.textContent = 'Ensamblaje Verificado ✓';
        auditBtn.disabled = false;
      }, 1250);
    });
  }

  /* ------------------------------------------------------------------------
     10. PROTOTYPE 5 INTERACTION: BOLPRIAVEN MARGIN CALL SIMULATOR
     ------------------------------------------------------------------------ */
  const marginBtn = document.getElementById('simulate-margin-btn');
  const marginBox = document.getElementById('margin-call-box');
  const marginRatio = document.getElementById('margin-ratio-label');
  const marginPill = document.getElementById('margin-status-pill');
  let marginAlertActive = false;

  if (marginBtn) {
    marginBtn.addEventListener('click', () => {
      marginAlertActive = !marginAlertActive;
      if (marginAlertActive) {
        marginBox.className = 'p-4 rounded-2xl bg-rose-50 border border-rose-300 space-y-3 transition-colors';
        marginRatio.className = 'font-bold text-rose-800';
        marginRatio.textContent = '⚠ Cobertura cayó a 1.18 : 1 (< 1.50 : 1) → Notificación Margin Call enviada al cliente';
        marginPill.className = 'px-2.5 py-0.5 rounded-full bg-rose-200 text-rose-900 font-bold text-[11px]';
        marginPill.textContent = 'Margin Call Activo';
        marginBtn.textContent = 'Restaurar Precio Normal';
      } else {
        marginBox.className = 'p-4 rounded-2xl bg-white border border-slate-200 space-y-3 transition-colors';
        marginRatio.className = 'font-bold text-emerald-700';
        marginRatio.textContent = 'Relación de Garantía Actual: 1.52 : 1 (Mínimo exigido 1.50 : 1)';
        marginPill.className = 'px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold text-[11px]';
        marginPill.textContent = 'Cobertura Sana';
        marginBtn.textContent = 'Simular Caída Precio Rubro (-22%)';
      }
    });
  }

  /* ------------------------------------------------------------------------
     11. SECTION 03 OPTIMIZATION CATEGORY FILTER
     ------------------------------------------------------------------------ */
  const optTabs = document.querySelectorAll('#opt-filter-tabs button');
  const optCards = document.querySelectorAll('#optimizations-grid .opt-card');

  optTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const cat = tab.dataset.opt || 'all';
      optTabs.forEach((t) => t.classList.toggle('active', t === tab));
      optCards.forEach((card) => {
        const show = cat === 'all' || card.dataset.optCat === cat;
        card.style.display = show ? 'flex' : 'none';
      });
    });
  });
});
