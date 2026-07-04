/* =============================================================
   ANDRESSA LOPES ADVOCACIA — main.js
   JavaScript puro (sem frameworks)
   Recursos:
   1. Menu mobile (hamburger + drawer + backdrop)
   2. FAQ acessível (fecha os demais ao abrir um)
   3. Revelação suave das seções ao rolar (IntersectionObserver)
   4. Sombra do header ao rolar
   5. Ano automático no rodapé
   ============================================================= */
(function () {
  'use strict';

  /* ---------------------------------------------------------
     1. MENU MOBILE
  --------------------------------------------------------- */
  var toggle   = document.getElementById('nav-toggle');
  var drawer   = document.getElementById('mobile-drawer');
  var backdrop = document.getElementById('drawer-backdrop');

  function openMenu() {
    drawer.classList.add('open');
    backdrop.hidden = false;
    // Força reflow para a transição do backdrop funcionar
    requestAnimationFrame(function () { backdrop.classList.add('show'); });
    toggle.setAttribute('aria-expanded', 'true');
    toggle.setAttribute('aria-label', 'Fechar menu');
    drawer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    drawer.classList.remove('open');
    backdrop.classList.remove('show');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Abrir menu');
    drawer.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    // Aguarda a transição antes de esconder o backdrop
    setTimeout(function () {
      if (!drawer.classList.contains('open')) backdrop.hidden = true;
    }, 300);
  }

  if (toggle && drawer && backdrop) {
    toggle.addEventListener('click', function () {
      if (drawer.classList.contains('open')) closeMenu();
      else openMenu();
    });
    backdrop.addEventListener('click', closeMenu);

    // Fecha ao clicar em um link do menu
    drawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeMenu);
    });

    // Fecha com a tecla ESC (acessibilidade / teclado)
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && drawer.classList.contains('open')) closeMenu();
    });
  }

  /* ---------------------------------------------------------
     2. FAQ — comportamento acordeão (um aberto por vez)
     Usa o elemento nativo <details> para acessibilidade.
  --------------------------------------------------------- */
  var faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(function (item) {
    item.addEventListener('toggle', function () {
      if (item.open) {
        faqItems.forEach(function (other) {
          if (other !== item) other.open = false;
        });
      }
    });
  });

  /* ---------------------------------------------------------
     3. REVELAÇÃO SUAVE AO ROLAR
  --------------------------------------------------------- */
  var reveals = document.querySelectorAll('.reveal');

  function revealAll() {
    reveals.forEach(function (el) { el.classList.add('visible'); });
  }

  if ('IntersectionObserver' in window && reveals.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

    reveals.forEach(function (el) {
      // Elementos já visíveis na tela ao carregar são revelados de imediato
      var rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        el.classList.add('visible');
      } else {
        io.observe(el);
      }
    });

    // Rede de segurança: nada pode ficar invisível se o observer não disparar
    window.addEventListener('load', function () {
      setTimeout(revealAll, 500);
    });
  } else {
    // Fallback: exibe tudo se o navegador não suportar IntersectionObserver
    revealAll();
  }

  /* ---------------------------------------------------------
     4. SOMBRA DO HEADER AO ROLAR
  --------------------------------------------------------- */
  var header = document.querySelector('.site-header');
  if (header) {
    var onScroll = function () {
      header.classList.toggle('scrolled', window.scrollY > 12);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---------------------------------------------------------
     5. ANO AUTOMÁTICO NO RODAPÉ
  --------------------------------------------------------- */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------------------------------------------------------
     6. BOTÃO FLUTUANTE DO WHATSAPP
     Esconde a bolha fixa quando outro botão de WhatsApp da
     página já está visível, para não sobrepor esse botão
     (ex.: hero, CTA principal, seção de contato).
  --------------------------------------------------------- */
  var whatsFloat = document.querySelector('.whats-float');
  var inlineWhatsButtons = document.querySelectorAll('.btn-whats:not(.whats-float)');

  if (whatsFloat && inlineWhatsButtons.length && 'IntersectionObserver' in window) {
    var visibleCount = 0;
    var whatsIo = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) visibleCount++;
        else visibleCount = Math.max(0, visibleCount - 1);
      });
      whatsFloat.classList.toggle('is-hidden', visibleCount > 0);
    }, { threshold: 0.2 });

    inlineWhatsButtons.forEach(function (btn) { whatsIo.observe(btn); });
  }

})();
