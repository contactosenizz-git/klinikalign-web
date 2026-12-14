/* KLINIKALIGN · Hoja de muestra
   La firma de la portada ("todo llega un poco torcido y se alinea") y las demos de los elementos.
   firmaPortada() es la misma función que usará el sitio. */
(() => {
  'use strict';

  /* 1. Ayudantes, banderas y tokens de movimiento */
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

  // Cada letra llega torcida como un diente antes de alinearse: [desplazamiento en em, giro en grados].
  const TORCIDO = [[-0.12, -9], [0.09, 7], [-0.05, -4], [0.13, 10], [-0.1, -7], [0.06, 5], [-0.13, -11], [0.1, 8], [-0.04, -3], [0.11, 9]];
  const fs = (el) => parseFloat(getComputedStyle(el).fontSize) || 16;

  // Sonrisa que se dibuja de izquierda a derecha. Los trazos miden 1000 (pathLength) y GSAP redondea
  // los px a enteros: con 1000 pasos el dibujo avanza suave (con 0 a 1 saltaba de golpe).
  const OCULTO = 1010;
  const dibujar = (t, dur) => gsap.fromTo(t, { strokeDashoffset: OCULTO }, { strokeDashoffset: 0, duration: dur, ease: 'sine.inOut' });
  const torcer = () => ({
    y: (i, el) => TORCIDO[i % TORCIDO.length][0] * fs(el),
    rotation: (i) => TORCIDO[i % TORCIDO.length][1],
  });

  const partirLetras = (el) => {
    if (!el) return [];
    if (el.dataset.partido) return $$('.letra', el);
    el.dataset.partido = '1';
    if (window.SplitText) return SplitText.create(el, { type: 'chars', tag: 'span', charsClass: 'letra' }).chars;
    const txt = el.textContent;
    el.textContent = '';
    return [...txt].map((c) => { const s = d.createElement('span'); s.className = 'letra'; s.textContent = c; el.appendChild(s); return s; });
  };

  /* 2. Lo que funciona siempre: menú móvil y posición de la sonrisa del titular */
  safe(() => {
    const nav = $('.nav');
    const b = $('[data-menu]');
    if (!nav || !b) return;
    const cerrar = () => { nav.classList.remove('is-open'); b.setAttribute('aria-expanded', 'false'); b.setAttribute('aria-label', 'Abrir menú'); };
    b.addEventListener('click', () => {
      const abierto = nav.classList.toggle('is-open');
      b.setAttribute('aria-expanded', String(abierto));
      b.setAttribute('aria-label', abierto ? 'Cerrar menú' : 'Abrir menú');
    });
    $$('.nav__links a').forEach((a) => a.addEventListener('click', cerrar));
    d.addEventListener('keydown', (e) => { if (e.key === 'Escape') cerrar(); });
  });

  // La sonrisa va bajo la última línea. Se mide con offset*, que ignora las transformaciones de la entrada.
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

  const repetir = $('[data-ver-de-nuevo]');
  const aviso = $('[data-aviso-rm]');

  /* Sin librerías: todo completo y quieto */
  if (!hasGSAP) {
    html.classList.remove('js');
    if (repetir) repetir.hidden = true;
    $$('[data-demo-play]').forEach((b) => { b.hidden = true; });
    return;
  }

  gsap.registerPlugin(ScrollTrigger);
  if (window.SplitText) gsap.registerPlugin(SplitText);
  ScrollTrigger.config({ ignoreMobileResize: true });

  /* 3. Scroll suave (Lenis) conectado a ScrollTrigger, y enlaces internos */
  let lenis = null;
  if (!RM && window.Lenis && M.lerp) safe(() => {
    lenis = new Lenis({ lerp: M.lerp, smoothWheel: true, wheelMultiplier: 1 });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  });
  const irA = (el, inmediato) => {
    if (lenis) lenis.scrollTo(el, { offset: -12, duration: inmediato ? 0 : 1.3, immediate: !!inmediato });
    else el.scrollIntoView({ behavior: RM || inmediato ? 'auto' : 'smooth' });
  };
  d.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const hash = a.getAttribute('href');
    const el = hash.length > 1 && d.getElementById(hash.slice(1));
    if (!el) return;
    e.preventDefault();
    irA(el);
    history.replaceState(null, '', hash);
  });

  /* Menos movimiento: nada corre solo; "Ver de nuevo" y las demos solo con fundidos */
  if (RM) {
    if (aviso) aviso.hidden = false;
    const fundir = (t) => gsap.fromTo(t, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5, stagger: 0.1, ease: 'none' });
    if (repetir) repetir.addEventListener('click', () => fundir($$('.hero__chip, [data-hero-in], .hero__title, [data-panel] [data-chip], [data-lente], [data-sonrisa-panel]')));
    $$('[data-demo]').forEach((root) => {
      const b = $('[data-demo-play]', root);
      if (b) b.addEventListener('click', () => fundir($$('.el__escena > *, [data-tarjeta]', root)));
    });
    return;
  }

  /* 4. Botón principal con imán suave, solo con mouse */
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

  /* 5. Estados iniciales: GSAP toma el control de lo que escondió el CSS */
  const PIEZAS = '.hero__line-in, [data-hero-in], [data-chip], [data-anillo], [data-panel], [data-lente], [data-lente] img, .sonrisa--anima path, [data-cta-sonrisa], [data-alinear] .letra';
  const mostrarTodo = () => safe(() => gsap.set(PIEZAS, { clearProps: 'all' }));
  safe(() => {
    gsap.set('.hero__line-in', { yPercent: 135, y: 0 });
    gsap.set('[data-hero-in], [data-chip], [data-anillo]', { autoAlpha: 0 });
    gsap.set('[data-panel]', { clipPath: 'inset(0% 0% 0% 100% round 40px)' });
    gsap.set('[data-lente]', { clipPath: 'circle(0% at 50% 50%)' });
    gsap.set('.sonrisa--anima path, [data-cta-sonrisa]', { strokeDashoffset: OCULTO });
  });
  html.classList.add('gsap-listo');

  /* 6. La firma: el panel se abre, el lente se asoma, el titular sube y "alineadas" llega torcida y se alinea.
        Termina dibujando la sonrisa bajo el titular y en el ícono del botón principal. */
  let letrasPortada = null;
  const firmaPortada = () => {
    if (!letrasPortada) letrasPortada = partirLetras($('[data-alinear]'));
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
      .fromTo(letrasPortada, torcer(), { y: 0, rotation: 0, duration: 0.7, ease: M.pop, stagger: { each: 0.035, from: 'random' } }, 1.05)
      .fromTo('[data-chip]', { autoAlpha: 0, y: 18, rotation: (i) => [-4, -8, 7, -6, 5][i % 5] },
        { autoAlpha: 1, y: 0, rotation: 0, duration: 0.8, ease: M.pop, stagger: 0.08 }, 1.2)
      .add(dibujar('[data-sonrisa-titulo] path', 1.2), 1.45)
      .add(dibujar('[data-cta-sonrisa]', 0.7), 2.25);
  };

  /* 7. Títulos de sección por líneas y revelados al bajar */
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

  /* 8. Demos de los elementos: se reproducen al llegar y con su botón */
  const demos = {
    sonrisa: (root) => gsap.timeline()
      .add(dibujar($$('path', root), 1.4), 0.15),
    lente: (root) => gsap.timeline()
      .fromTo($('.lente-demo', root), { clipPath: 'circle(0% at 50% 50%)' }, { clipPath: 'circle(57% at 50% 50%)', duration: M.dur * 1.1, ease: M.easeIO })
      .fromTo($('.lente-demo img', root), { scale: 1.35 }, { scale: 1, duration: M.dur * 1.8, ease: M.ease }, 0),
    alinear: (root) => {
      const letras = partirLetras($('[data-alinear-demo]', root));
      return gsap.timeline()
        .fromTo(letras, { autoAlpha: 0, yPercent: 70 }, { autoAlpha: 1, yPercent: 0, duration: 0.55, stagger: 0.035, ease: M.ease }, 0)
        .fromTo(letras, torcer(), { y: 0, rotation: 0, duration: 0.7, ease: M.pop, stagger: { each: 0.045, from: 'random' } }, 0.85);
    },
    regleta: (root) => gsap.timeline()
      .fromTo($$('.regleta i', root), { scaleY: (i) => [0.42, 0.8, 0.55, 1, 0.35, 0.72, 0.5, 0.9, 0.62][i % 9] },
        { scaleY: 1, duration: 0.8, ease: M.pop, stagger: 0.06, delay: 0.25 }),
    tarjeta: (root) => gsap.timeline()
      .fromTo($('[data-tarjeta]', root), { autoAlpha: 0, x: -24, y: 36, rotation: -5 },
        { autoAlpha: 1, x: 0, y: 0, rotation: 0, duration: M.dur, ease: M.pop }),
  };
  const montarDemos = () => $$('[data-demo]').forEach((root) => safe(() => {
    const hacer = demos[root.dataset.demo];
    if (!hacer) return;
    const t = hacer(root).pause();
    ScrollTrigger.create({ trigger: root, start: 'top 82%', once: true, onEnter: () => t.play(0) });
    const b = $('[data-demo-play]', root);
    if (b) b.addEventListener('click', () => t.restart());
  }));

  /* 9. Arranque: cuando estén las letras (con tope de tiempo) corre la firma */
  let tl = null;
  Promise.race([d.fonts ? d.fonts.ready : Promise.resolve(), new Promise((r) => setTimeout(r, 1200))])
    .then(() => {
      safe(colocarSonrisa);
      tl = safe(firmaPortada) || null;
      if (!tl) mostrarTodo();
      montarDemos();
      splitReveals();
      ScrollTrigger.refresh();
    });
  setTimeout(() => { if (!tl) mostrarTodo(); }, 3500); // rescate: nada se queda escondido

  if (repetir) repetir.addEventListener('click', () => {
    if (!tl) return;
    if (window.scrollY > 40) {
      if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
      else window.scrollTo(0, 0);
    }
    tl.restart();
  });

  window.addEventListener('load', () => ScrollTrigger.refresh());
})();
