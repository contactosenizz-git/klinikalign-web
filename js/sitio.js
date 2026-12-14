/* KLINIKALIGN · Un solo archivo para las diez páginas (landing, primera cita, equipo, preguntas y los seis tratamientos).
   Cada bloque revisa si su sección existe en la página; si no está, no hace nada.
   Concepto de movimiento: "todo llega un poco torcido y se alinea", como un alineador que encaja.
   Orden: 1) lo que funciona siempre (WhatsApp, menú y submenú, horario, preguntas, opiniones, paso entre páginas),
          2) sin librerías o con "Reducir movimiento" se queda ahí,
          3) animaciones (firma de la portada y un gesto por sección). */
(() => {
  'use strict';

  /* 0. Ayudantes, banderas y tokens de movimiento */
  const d = document;
  const html = d.documentElement;
  const $ = (s, c = d) => c.querySelector(s);
  const $$ = (s, c = d) => [...c.querySelectorAll(s)];
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const FINE = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const hasGSAP = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';
  const safe = (fn) => { try { return fn(); } catch (e) { console.warn('[klinikalign]', e); return undefined; } };

  // Fresca y precisa: entra ágil, se asienta con un rebote mínimo ("clic" de alineador).
  const M = { ease: 'power4.out', easeIO: 'power3.inOut', pop: 'back.out(1.5)', dur: 0.95, stagger: 0.06, dist: 28, lerp: 0.11 };

  // Cada pieza llega torcida como un diente antes de alinearse: [desplazamiento en em, giro en grados].
  const TORCIDO = [[-0.12, -9], [0.09, 7], [-0.05, -4], [0.13, 10], [-0.1, -7], [0.06, 5], [-0.13, -11], [0.1, 8], [-0.04, -3], [0.11, 9]];
  const tor = (i) => TORCIDO[i % TORCIDO.length];
  const fs = (el) => parseFloat(getComputedStyle(el).fontSize) || 16;

  // La sonrisa se dibuja de izquierda a derecha. Los trazos miden 1000 (pathLength): GSAP redondea
  // los px a enteros y con 1000 pasos el dibujo avanza suave. 1010 la deja oculta sin ningún punto.
  const OCULTO = 1010;
  const dibujar = (t, dur) => gsap.fromTo(t, { strokeDashoffset: OCULTO }, { strokeDashoffset: 0, duration: dur, ease: 'sine.inOut' });
  const torcer = () => ({ y: (i, el) => tor(i)[0] * fs(el), rotation: (i) => tor(i)[1] });

  const partirLetras = (el) => {
    if (!el) return [];
    if (el.dataset.partido) return $$('.letra', el);
    el.dataset.partido = '1';
    if (window.SplitText) return SplitText.create(el, { type: 'chars', tag: 'span', charsClass: 'letra' }).chars;
    const txt = el.textContent;
    el.textContent = '';
    return [...txt].map((c) => { const s = d.createElement('span'); s.className = 'letra'; s.textContent = c; el.appendChild(s); return s; });
  };

  /* ================= 1. LO QUE FUNCIONA SIEMPRE ================= */

  /* 1.1 WhatsApp: cada botón abre el chat con su propio mensaje (el href de respaldo lleva solo el número) */
  const WA = '573117426248'; // +57 311 7426248, confirmado por la clínica
  safe(() => $$('[data-wa]').forEach((a) => { a.href = `https://wa.me/${WA}?text=${encodeURIComponent(a.dataset.wa)}`; }));

  /* 1.2 Menú móvil */
  safe(() => {
    const nav = $('.nav');
    const b = $('[data-menu]');
    if (!nav || !b) return;
    const cerrar = () => {
      nav.classList.remove('is-open');
      b.setAttribute('aria-expanded', 'false');
      b.setAttribute('aria-label', 'Abrir menú');
      $$('[data-sub]', nav).forEach((s) => { s.classList.remove('is-open'); $('[data-sub-btn]', s).setAttribute('aria-expanded', 'false'); });
    };
    b.addEventListener('click', () => {
      const abierto = nav.classList.toggle('is-open');
      b.setAttribute('aria-expanded', String(abierto));
      b.setAttribute('aria-label', abierto ? 'Cerrar menú' : 'Abrir menú');
    });
    $$('.nav__links a').forEach((a) => a.addEventListener('click', cerrar));
    d.addEventListener('keydown', (e) => { if (e.key === 'Escape') cerrar(); });
    d.addEventListener('click', (e) => { if (nav.classList.contains('is-open') && !nav.contains(e.target)) cerrar(); });
  });

  /* 1.2b Submenú de tratamientos (patrón de botón que muestra y oculta una lista de enlaces).
          Escritorio: se abre al pasar el mouse o con clic; se cierra al salir, con Esc o al tocar fuera.
          Celular: el botón abre y cierra la lista dentro del menú. */
  safe(() => {
    const escritorio = matchMedia('(min-width: 1000px)');
    $$('[data-sub]').forEach((sub) => {
      const btn = $('[data-sub-btn]', sub);
      if (!btn) return;
      let t;
      let porMouse = false;
      const abrir = (v) => {
        clearTimeout(t);
        sub.classList.toggle('is-open', v);
        btn.setAttribute('aria-expanded', String(v));
        if (!v) porMouse = false;
      };
      btn.addEventListener('click', () => {
        // Si se abrió con el mouse, el clic lo deja abierto (no lo cierra de golpe)
        if (porMouse) { porMouse = false; abrir(true); return; }
        abrir(!sub.classList.contains('is-open'));
      });
      if (FINE) {
        sub.addEventListener('pointerenter', (e) => {
          if (e.pointerType !== 'mouse' || !escritorio.matches) return;
          if (!sub.classList.contains('is-open')) { abrir(true); porMouse = true; } else clearTimeout(t);
        });
        sub.addEventListener('pointerleave', (e) => {
          if (e.pointerType !== 'mouse' || !escritorio.matches || !porMouse) return;
          clearTimeout(t);
          t = setTimeout(() => abrir(false), 220);
        });
      }
      sub.addEventListener('keydown', (e) => {
        if (e.key !== 'Escape' || !sub.classList.contains('is-open')) return;
        e.stopPropagation();
        abrir(false);
        btn.focus();
      });
      sub.addEventListener('focusout', (e) => { if (escritorio.matches && !sub.contains(e.relatedTarget)) abrir(false); });
      d.addEventListener('click', (e) => { if (escritorio.matches && !sub.contains(e.target)) abrir(false); });
    });
  });

  /* 1.3 El menú se esconde al bajar y vuelve al subir */
  safe(() => {
    const nav = $('.nav');
    if (!nav) return;
    let ultimo = window.scrollY;
    let abajo = 0;
    let arriba = 0;
    let pendiente = false;
    const revisar = () => {
      pendiente = false;
      const y = window.scrollY;
      const dy = y - ultimo;
      ultimo = y;
      if (dy > 0) { abajo += dy; arriba = 0; } else if (dy < 0) { arriba -= dy; abajo = 0; }
      nav.classList.toggle('is-scrolled', y > 8);
      if (nav.classList.contains('is-open') || $('.nav__sub.is-open', nav)) return;
      if (y < 160 || arriba > 24) nav.classList.remove('is-oculta');
      else if (abajo > 24) nav.classList.add('is-oculta');
    };
    window.addEventListener('scroll', () => { if (!pendiente) { pendiente = true; requestAnimationFrame(revisar); } }, { passive: true });
    nav.addEventListener('focusin', () => nav.classList.remove('is-oculta'));
  });

  /* 1.4 Estado del horario en la portada, con la hora de Medellín */
  safe(() => {
    const el = $('[data-estado]');
    if (!el) return;
    const txt = $('span', el);
    const partes = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Bogota', weekday: 'short', hour: 'numeric', minute: 'numeric', hour12: false }).formatToParts(new Date());
    const p = (t) => (partes.find((x) => x.type === t) || {}).value;
    const dia = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(p('weekday'));
    const hora = (parseInt(p('hour'), 10) % 24) + parseInt(p('minute'), 10) / 60;
    const cierra = dia >= 1 && dia <= 5 ? 19 : dia === 6 ? 13 : null;
    let texto;
    let abierto = false;
    if (cierra === null) texto = 'Hoy cerrado · abrimos el lunes a las 8:00';
    else if (hora < 8) texto = 'Hoy abrimos a las 8:00';
    else if (hora < cierra) { texto = `Abierto ahora · hasta las ${cierra}:00`; abierto = true; }
    else texto = dia === 6 ? 'Cerrado · abrimos el lunes a las 8:00' : 'Cerrado · abrimos mañana a las 8:00';
    txt.textContent = texto;
    el.classList.toggle('is-abierto', abierto);
  });

  /* 1.5 Sonrisa del titular: va bajo la última línea. Se mide con offset*, que ignora las transformaciones */
  const colocarSonrisa = () => {
    const wrap = $('.hero__titlewrap');
    const ult = $('[data-ultima]');
    const svg = $('[data-sonrisa-titulo]');
    if (!wrap || !ult || !svg) return;
    let x = 0; let y = 0; let el = ult;
    while (el && el !== wrap) { x += el.offsetLeft; y += el.offsetTop; el = el.offsetParent; }
    const f = fs(ult);
    Object.assign(svg.style, { left: `${x - f * 0.02}px`, top: `${y + ult.offsetHeight - f * 0.2}px`, width: `${ult.offsetWidth * 0.98}px` });
  };
  safe(colocarSonrisa);
  if (d.fonts && d.fonts.ready) d.fonts.ready.then(() => safe(colocarSonrisa));
  let anchoV = window.innerWidth;
  let tRes;
  window.addEventListener('resize', () => {
    if (window.innerWidth === anchoV) return; // en celular la barra del navegador solo cambia el alto
    anchoV = window.innerWidth;
    clearTimeout(tRes);
    tRes = setTimeout(() => safe(colocarSonrisa), 150);
  });

  /* 1.6 Preguntas frecuentes: acordeón accesible, una abierta a la vez */
  safe(() => {
    const items = $$('.qa');
    items.forEach((qa, n) => {
      const b = $('.qa__q', qa);
      const a = $('.qa__a', qa);
      a.id = `qa-${n + 1}`;
      a.setAttribute('role', 'region');
      a.setAttribute('aria-labelledby', `qa-q-${n + 1}`);
      b.id = `qa-q-${n + 1}`;
      b.setAttribute('aria-controls', a.id);
      a.inert = true;
      b.addEventListener('click', () => {
        const abrir = !qa.classList.contains('is-open');
        items.forEach((o) => {
          if (o === qa || !o.classList.contains('is-open')) return;
          o.classList.remove('is-open');
          $('.qa__q', o).setAttribute('aria-expanded', 'false');
          $('.qa__a', o).inert = true;
        });
        qa.classList.toggle('is-open', abrir);
        b.setAttribute('aria-expanded', String(abrir));
        a.inert = !abrir;
        if (hasGSAP) setTimeout(() => ScrollTrigger.refresh(), 650); // cuando termina la transición (.55 s)
      });
    });
    const primera = items[0];
    if (primera) {
      primera.classList.add('is-open');
      $('.qa__q', primera).setAttribute('aria-expanded', 'true');
      $('.qa__a', primera).inert = false;
    }
    requestAnimationFrame(() => html.classList.add('qa-listo'));
  });

  /* 1.7 Opiniones: pestañas accesibles (sin JS se ven las cuatro) */
  let alCambiarOpinion = null; // las animaciones lo llenan más abajo
  safe(() => {
    const lista = $('[data-op-tabs]');
    const caja = $('[data-op-panels]');
    const tabs = $$('[data-op-tab]');
    const panels = $$('[data-op-panel]');
    if (!lista || !caja || !tabs.length || tabs.length !== panels.length) return;
    lista.hidden = false;
    caja.classList.add('is-tabs');
    const mostrar = (i, { foco = false, animar = true } = {}) => {
      tabs.forEach((t, n) => {
        const on = n === i;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        panels[n].classList.toggle('is-oculto', !on);
        panels[n].inert = !on;
      });
      if (foco) tabs[i].focus();
      if (animar && alCambiarOpinion) alCambiarOpinion(panels[i]);
    };
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => { if (t.getAttribute('aria-selected') !== 'true') mostrar(i); });
      t.addEventListener('keydown', (e) => {
        let n = null;
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') n = (i + 1) % tabs.length;
        if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') n = (i - 1 + tabs.length) % tabs.length;
        if (e.key === 'Home') n = 0;
        if (e.key === 'End') n = tabs.length - 1;
        if (n !== null) { e.preventDefault(); mostrar(n, { foco: true }); }
      });
    });
    mostrar(0, { animar: false });
  });

  /* 1.9 Paso entre páginas: el lente del logo se abre desde donde tocaste y la página nueva llega cerrándolo.
         La llegada es solo CSS (clase kl-llega, que pone el script del head). Aquí solo se crea la salida. */
  safe(() => {
    if (RM) return;
    const quitar = () => $$('.kl-sale').forEach((c) => c.remove());
    window.addEventListener('pageshow', (e) => { if (e.persisted) quitar(); }); // al volver con "atrás"
    d.addEventListener('click', (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target.closest('a[href]');
      if (!a || a.target || a.hasAttribute('download')) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || !/\.html$/.test(url.pathname) || url.pathname === location.pathname) return;
      e.preventDefault();
      try { sessionStorage.setItem('kl-pasa', '1'); } catch (_) { /* sin almacenamiento: llega sin lente */ }
      const c = d.createElement('div');
      c.className = 'kl-sale';
      c.setAttribute('aria-hidden', 'true');
      c.style.setProperty('--x', `${e.detail ? e.clientX : window.innerWidth / 2}px`); // con teclado, desde el centro
      c.style.setProperty('--y', `${e.detail ? e.clientY : window.innerHeight / 2}px`);
      d.body.appendChild(c);
      let ido = false;
      const ir = () => { if (!ido) { ido = true; location.href = url.href; } };
      c.addEventListener('animationend', ir);
      setTimeout(ir, 700); // respaldo si la animación no avisa
      setTimeout(quitar, 4000); // y si la página no cambia, el lente se quita
    });
  });

  /* ================= 2. SIN LIBRERÍAS: todo completo y quieto ================= */
  if (!hasGSAP) { html.classList.add('intro-lista'); return; }

  gsap.registerPlugin(ScrollTrigger);
  if (window.SplitText) gsap.registerPlugin(SplitText);
  ScrollTrigger.config({ ignoreMobileResize: true });
  gsap.config({ nullTargetWarn: false }); // el mismo archivo sirve a varias páginas: no todas tienen cada pieza
  const PORTADA = !!$('[data-portada]');

  /* 2.1 Scroll suave (Lenis) conectado a ScrollTrigger, y enlaces internos */
  let lenis = null;
  if (!RM && window.Lenis && M.lerp) safe(() => {
    lenis = new Lenis({ lerp: M.lerp, smoothWheel: true, wheelMultiplier: 1 });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  });
  const altoNav = () => ($('.nav') ? $('.nav').offsetHeight : 72);
  d.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const hash = a.getAttribute('href');
    const el = hash.length > 1 && d.getElementById(hash.slice(1));
    if (!el) return;
    e.preventDefault();
    if (lenis) lenis.scrollTo(hash === '#inicio' ? 0 : el, { offset: -(altoNav() + 8), duration: 1.3 });
    else el.scrollIntoView({ behavior: RM ? 'auto' : 'smooth' });
    history.replaceState(null, '', hash);
  });

  /* 2.2 Menos movimiento: lo funcional ya está montado; aquí no se crea ninguna animación */
  if (RM) { html.classList.add('intro-lista'); return; }

  /* ================= 3. ANIMACIONES ================= */

  /* 3.1 Botones principales con imán suave, solo con mouse */
  if (FINE) safe(() => {
    $$('[data-magnetic]').forEach((btn) => {
      const xTo = gsap.quickTo(btn, 'x', { duration: 0.6, ease: 'power3.out' });
      const yTo = gsap.quickTo(btn, 'y', { duration: 0.6, ease: 'power3.out' });
      btn.addEventListener('pointermove', (e) => {
        const r = btn.getBoundingClientRect();
        xTo((e.clientX - r.left - r.width / 2) * 0.14);
        yTo((e.clientY - r.top - r.height / 2) * 0.22);
      });
      btn.addEventListener('pointerleave', () => { xTo(0); yTo(0); });
    });
  });

  /* 3.2 Estados iniciales de la portada: GSAP toma el control de lo que escondió el CSS */
  const PIEZAS = '.hero__line-in, [data-hero-in], [data-chip], [data-anillo], [data-panel], [data-lente], [data-lente] img, .sonrisa--anima path, [data-cta-sonrisa], [data-alinear] .letra, [data-burbuja], [data-trat-icono] path, [data-anillo-trat], .trat__lente';
  const mostrarTodo = () => safe(() => gsap.set(PIEZAS, { clearProps: 'all' }));
  safe(() => {
    gsap.set('[data-burbuja]', { autoAlpha: 0 });
    gsap.set('[data-trat-icono] path', { strokeDashoffset: OCULTO });
    gsap.set('[data-anillo-trat]', { autoAlpha: 0 });
    if (!PORTADA) return;
    gsap.set('.hero__line-in', { yPercent: 135, y: 0 });
    gsap.set('[data-hero-in], [data-chip], [data-anillo]', { autoAlpha: 0 });
    gsap.set('[data-panel]', { clipPath: 'inset(0% 0% 0% 100% round 40px)' });
    gsap.set('[data-lente]', { clipPath: 'circle(0% at 50% 50%)' });
    gsap.set('.sonrisa--anima path, [data-cta-sonrisa]', { strokeDashoffset: OCULTO });
  });
  html.classList.add('intro-lista');

  /* 3.3 La firma: el panel se abre, el lente se asoma, el titular sube y "alineadas" llega torcida y se alinea.
         Termina dibujando la sonrisa bajo el titular y en el ícono del botón principal. */
  const firmaPortada = () => {
    const letras = partirLetras($('[data-alinear]'));
    return gsap.timeline({ defaults: { ease: M.ease } })
      .fromTo('[data-panel]', { clipPath: 'inset(0% 0% 0% 100% round 40px)' },
        { clipPath: 'inset(0% 0% 0% 0% round 40px)', duration: M.dur * 1.15, ease: M.easeIO }, 0)
      .fromTo('.hero__line-in', { yPercent: 135 }, { yPercent: 0, duration: M.dur * 1.05, stagger: M.stagger * 1.6 }, 0.18)
      .fromTo('[data-lente]', { clipPath: 'circle(0% at 50% 50%)' },
        { clipPath: 'circle(56% at 50% 50%)', duration: M.dur * 1.1, ease: M.easeIO }, 0.32)
      .fromTo('[data-lente] img', { scale: 1.3 }, { scale: 1, duration: M.dur * 1.9 }, 0.32)
      .fromTo('[data-anillo]', { autoAlpha: 0, scale: 0.7 }, { autoAlpha: 1, scale: 1, duration: M.dur * 1.5, stagger: 0.1 }, 0.5)
      .fromTo('[data-hero-in]', { autoAlpha: 0, y: M.dist }, { autoAlpha: 1, y: 0, duration: M.dur, stagger: M.stagger * 1.4 }, 0.6)
      .add(dibujar('[data-sonrisa-panel] path', 1.3), 0.95)
      // El clic: cada letra torcida encuentra su lugar
      .fromTo(letras, torcer(), { y: 0, rotation: 0, duration: 0.7, ease: M.pop, stagger: { each: 0.035, from: 'random' } }, 1.05)
      .fromTo('[data-chip]', { autoAlpha: 0, y: 18, rotation: (i) => [-4, -8, 7, -6, 5][i % 5] },
        { autoAlpha: 1, y: 0, rotation: 0, duration: 0.8, ease: M.pop, stagger: 0.08 }, 1.2)
      .add(dibujar('[data-sonrisa-titulo] path', 1.2), 1.45)
      .fromTo('[data-burbuja]', { autoAlpha: 0, scale: 0.4, rotation: -20 }, { autoAlpha: 1, scale: 1, rotation: 0, duration: 0.7, ease: M.pop }, 1.6)
      .add(dibujar('[data-cta-sonrisa]', 0.7), 2.25);
  };

  /* En las páginas internas la entrada es el título de la sección (por líneas) y la burbuja que aparece con su rebote.
     En las de tratamiento, además, el lente llega torcido y se alinea, aparecen sus anillos
     y el ícono del tratamiento se dibuja trazo a trazo, como la sonrisa de la portada. */
  const firmaPagina = () => {
    const tl = gsap.timeline();
    const icono = $('[data-trat-icono] path');
    if (icono) {
      tl.fromTo('.trat__lente', { scale: 0.86, rotation: -9 }, { scale: 1, rotation: 0, duration: 0.9, ease: M.pop }, 0.1)
        .fromTo('[data-anillo-trat]', { autoAlpha: 0, scale: 0.7 }, { autoAlpha: 1, scale: 1, duration: M.dur * 1.4, ease: M.ease, stagger: 0.1 }, 0.2)
        .add(dibujar(icono, 1.9), 0.35);
    }
    return tl.fromTo('[data-burbuja]', { autoAlpha: 0, scale: 0.4, rotation: -20 }, { autoAlpha: 1, scale: 1, rotation: 0, duration: 0.7, ease: M.pop }, 0.9);
  };

  /* 3.4 Títulos de sección por líneas con máscara, y revelados al bajar */
  const splitReveals = () => safe(() => {
    if (!window.SplitText) return;
    $$('[data-split]').forEach((el) => {
      SplitText.create(el, {
        type: 'lines', mask: 'lines', linesClass: 'linea', autoSplit: true,
        onSplit: (self) => gsap.from(self.lines, {
          yPercent: 130, duration: M.dur, stagger: M.stagger * 1.4, ease: M.ease,
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        }),
      });
    });
  });
  safe(() => {
    gsap.set('[data-reveal]', { y: M.dist, autoAlpha: 0 });
    ScrollTrigger.batch('[data-reveal]', {
      start: 'top 90%',
      once: true,
      onEnter: (lote) => gsap.to(lote, { y: 0, autoAlpha: 1, duration: M.dur, ease: M.ease, stagger: Math.min(M.stagger * 1.5, 0.6 / lote.length), overwrite: true }),
    });
  });

  /* 3.5 Sin miedo: las palabras se encienden al bajar y las fotos-pastilla llegan torcidas y se alinean */
  const montarManifiesto = () => safe(() => {
    const t = $('[data-palabras]');
    if (!t) return;
    if (window.SplitText) {
      const palabras = SplitText.create(t, { type: 'words', wordsClass: 'palabra' }).words;
      gsap.fromTo(palabras, { opacity: 0.14 }, {
        opacity: 1, ease: 'none', stagger: 0.12,
        scrollTrigger: { trigger: t, start: 'top 82%', end: 'bottom 50%', scrub: true },
      });
    }
    gsap.fromTo($$('[data-pastilla]', t), { autoAlpha: 0, scale: 0.4, rotation: (i) => [-16, 13][i % 2] }, {
      autoAlpha: 1, scale: 1, rotation: 0, duration: 0.9, ease: M.pop, stagger: 0.18,
      scrollTrigger: { trigger: t, start: 'top 72%', once: true },
    });
  });

  /* 3.6 Paso a paso de cada tratamiento: los números llegan torcidos y se alinean con un clic */
  safe(() => {
    const etapas = $$('[data-etapa]');
    if (!etapas.length) return;
    ScrollTrigger.batch(etapas, {
      start: 'top 90%',
      once: true,
      onEnter: (lote) => lote.forEach((el, i) => gsap.fromTo($('.etapa__n', el),
        { rotation: tor(i + 2)[1] * 1.4, y: tor(i + 2)[0] * 80, scale: 0.84 },
        { rotation: 0, y: 0, scale: 1, duration: 0.85, ease: M.pop, delay: 0.12 + i * 0.08 })),
    });
  });

  /* 3.7 Tu primera cita: una línea de escaneo baja por los pasos y enciende cada uno al pasar */
  safe(() => {
    const wrap = $('[data-pasos]');
    const scan = $('[data-escaner]');
    const pasos = $$('[data-paso]');
    if (!wrap || !scan || !pasos.length) return;
    const LINEA = 'top 62%';
    pasos.forEach((p) => p.classList.add('paso--espera'));
    gsap.fromTo(scan, { y: 0 }, {
      y: () => wrap.offsetHeight - 2, ease: 'none',
      scrollTrigger: {
        trigger: wrap, start: LINEA, end: 'bottom 62%', scrub: true, invalidateOnRefresh: true,
        onToggle: (self) => scan.classList.toggle('is-on', self.isActive),
      },
    });
    pasos.forEach((p, i) => ScrollTrigger.create({
      trigger: p, start: LINEA, once: true,
      onEnter: () => {
        p.classList.remove('paso--espera');
        gsap.fromTo($('.paso__num', p), { rotation: tor(i)[1], y: tor(i)[0] * 60, scale: 0.86 },
          { rotation: 0, y: 0, scale: 1, duration: 0.75, ease: M.pop });
      },
    }));
  });

  /* 3.8 Equipo: la foto se abre por el lente del logo, las etiquetas se alinean y las cifras cuentan */
  safe(() => {
    const foto = $('[data-lente-equipo]');
    if (!foto) return;
    const chips = $$('[data-chip-equipo]');
    gsap.set(foto, { clipPath: 'circle(0% at 50% 55%)' });
    gsap.set(chips, { autoAlpha: 0 });
    gsap.timeline({ scrollTrigger: { trigger: foto, start: 'top 86%', once: true } })
      .to(foto, { clipPath: 'circle(76% at 50% 55%)', duration: M.dur * 1.3, ease: M.easeIO })
      .fromTo($('img', foto), { scale: 1.25 }, { scale: 1, duration: M.dur * 2, ease: M.ease }, 0)
      .fromTo(chips, { autoAlpha: 0, y: 16, rotation: (i) => [-6, 8, -5][i % 3] },
        { autoAlpha: 1, y: 0, rotation: 0, duration: 0.8, ease: M.pop, stagger: 0.1 }, 0.75)
      .set(foto, { clearProps: 'clipPath' });
  });
  safe(() => $$('[data-count]').forEach((el) => {
    const fin = parseFloat(el.dataset.count);
    if (Number.isNaN(fin)) return;
    const dec = Number(el.dataset.decimals) || 0;
    const fmt = (v) => (dec ? v.toFixed(dec).replace('.', ',') : Math.round(v).toLocaleString('es-CO'));
    const o = { v: 0 };
    el.textContent = fmt(0);
    ScrollTrigger.create({
      trigger: el, start: 'top 92%', once: true,
      onEnter: () => gsap.to(o, { v: fin, duration: 1.8, ease: 'power3.out', onUpdate: () => { el.textContent = fmt(o.v); } }),
    });
  }));

  /* 3.9 Opiniones: al cambiar de opinión, sus palabras llegan torcidas y se alinean */
  const palabrasDe = new WeakMap();
  const partirOpinion = (panel) => {
    const q = $('[data-op-q]', panel);
    if (!q || !window.SplitText) return [];
    if (!palabrasDe.has(q)) palabrasDe.set(q, SplitText.create(q, { type: 'words', wordsClass: 'palabra' }).words);
    return palabrasDe.get(q);
  };
  const entrarOpinion = (panel) => safe(() => {
    const pal = partirOpinion(panel);
    if (pal.length) {
      gsap.fromTo(pal, { autoAlpha: 0, y: (i, el) => tor(i)[0] * fs(el) * 2.2, rotation: (i) => tor(i)[1] },
        { autoAlpha: 1, y: 0, rotation: 0, duration: 0.6, ease: M.pop, stagger: 0.018, overwrite: true });
    }
    gsap.fromTo($('[data-op-autor]', panel), { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.6, ease: M.ease, delay: 0.25, overwrite: true });
  });
  const montarOpiniones = () => safe(() => {
    const caja = $('[data-op-panels]');
    if (!caja || !caja.classList.contains('is-tabs')) return;
    alCambiarOpinion = entrarOpinion;
    const activa = $('[data-op-panel]:not(.is-oculto)', caja);
    if (!activa) return;
    gsap.set(partirOpinion(activa), { autoAlpha: 0 });
    gsap.set($('[data-op-autor]', activa), { autoAlpha: 0 });
    ScrollTrigger.create({ trigger: caja, start: 'top 75%', once: true, onEnter: () => entrarOpinion($('[data-op-panel]:not(.is-oculto)', caja)) });
  });

  /* 3.10 Cierre: el isotipo en grande; la sonrisa se dibuja de izquierda a derecha */
  safe(() => {
    const caja = $('[data-cierre]');
    const p = $('[data-sonrisa-cierre] path');
    if (!caja || !p) return;
    gsap.set(p, { strokeDashoffset: OCULTO });
    gsap.timeline({ scrollTrigger: { trigger: caja, start: 'top 72%', once: true } })
      .fromTo('.cierre__anillo', { scale: 0.6, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: M.dur * 1.4, ease: M.ease }, 0)
      .add(dibujar(p, 1.6), 0.25);
  });

  /* 3.11 Antes de venir: las filas que llevan a las otras páginas llegan torcidas, como dientes,
          y se alinean mientras bajas (ligado al scroll, no a un tiempo) */
  safe(() => {
    const filas = $$('[data-indice-item]');
    if (!filas.length) return;
    filas.forEach((fila, i) => {
      gsap.fromTo(fila, { x: tor(i + 1)[0] * 90, y: 34, rotation: tor(i + 1)[1] * 0.28 }, {
        x: 0, y: 0, rotation: 0, ease: 'none',
        scrollTrigger: { trigger: fila, start: 'top 98%', end: 'top 62%', scrub: 0.6 },
      });
    });
  });

  /* 4. Arranque: cuando estén las letras (con tope de tiempo) corre la firma y se dividen los títulos */
  let tl = null;
  // Si llegas desde otra página a una sección (index.html#opiniones), se ajusta la posición
  // después de dividir los títulos, que pueden cambiar un poco el alto de la página.
  // Se calcula con la posición real de la ventana: el navegador ya saltó al ancla antes de que
  // Lenis empezara, y así Lenis queda sincronizado (si no, la primera rueda del mouse regresaba arriba).
  const irAlHash = () => safe(() => {
    if (location.hash.length < 2) return;
    const el = d.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (!el) return;
    const y = Math.max(0, el.getBoundingClientRect().top + window.scrollY - (altoNav() + 8));
    if (lenis) lenis.scrollTo(y, { immediate: true, force: true });
    else window.scrollTo(0, y);
  });
  Promise.race([d.fonts ? d.fonts.ready : Promise.resolve(), new Promise((r) => setTimeout(r, 1200))])
    .then(() => {
      safe(colocarSonrisa);
      tl = safe(PORTADA ? firmaPortada : firmaPagina) || null;
      if (!tl) mostrarTodo();
      montarManifiesto();
      montarOpiniones();
      splitReveals();
      ScrollTrigger.refresh();
      irAlHash();
    });
  setTimeout(() => { if (!tl) mostrarTodo(); }, 3500); // rescate: nada se queda escondido

  window.addEventListener('load', () => ScrollTrigger.refresh());
})();
