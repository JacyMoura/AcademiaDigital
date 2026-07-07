/* =========================================================
   Academia Digital - main.js
   Funcionalidades partilhadas por todas as páginas do site
   ========================================================= */
document.addEventListener('DOMContentLoaded', function () {

  /* ---------- Menu mobile (hamburguer) ---------- */
  var menuToggle = document.getElementById('menuToggle');
  var navMenu = document.getElementById('navMenu');
  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', function () {
      navMenu.classList.toggle('open');
      var isOpen = navMenu.classList.contains('open');
      menuToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
    // fecha o menu ao clicar num link (mobile)
    navMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navMenu.classList.remove('open');
      });
    });
    // fecha o menu ao clicar fora
    document.addEventListener('click', function (e) {
      if (!navMenu.contains(e.target) && !menuToggle.contains(e.target)) {
        navMenu.classList.remove('open');
      }
    });
  }

  /* ---------- Botão Voltar ao Topo ---------- */
  var backToTop = document.getElementById('backToTop');
  if (backToTop) {
    var toggleBackToTop = function () {
      if (window.scrollY > 400) {
        backToTop.classList.add('show');
      } else {
        backToTop.classList.remove('show');
      }
    };
    window.addEventListener('scroll', toggleBackToTop, { passive: true });
    toggleBackToTop();
    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- Botões "Carregar mais" (Blog / Portfólio / Eventos, etc.) ---------- */
  document.querySelectorAll('[data-load-more]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var targetSelector = btn.getAttribute('data-load-more');
      var hiddenItems = document.querySelectorAll(targetSelector + ' .hidden-item:not(.reveal)');
      if (hiddenItems.length === 0) return;
      hiddenItems.forEach(function (item) {
        item.classList.add('reveal');
      });
      btn.textContent = btn.getAttribute('data-done-label') || 'Todo o conteúdo foi carregado';
      btn.classList.add('load-more-done');
    });
  });

  /* ---------- Filtros de categoria (Portfólio) ---------- */
  var filterBtns = document.querySelectorAll('[data-filter]');
  if (filterBtns.length) {
    var filterCards = document.querySelectorAll('#portfolioSection .grid-3 > a');
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var value = btn.getAttribute('data-filter').toLowerCase();
        filterBtns.forEach(function (b) {
          b.classList.add('btn');
          b.classList.remove('active');
          b.classList.add('btn-outline');
        });
        btn.classList.remove('btn-outline');
        btn.classList.add('active');
        btn.classList.add('btn');
        filterCards.forEach(function (card) {
          var cat = (card.querySelector('small') ? card.querySelector('small').textContent : '').toLowerCase();
          var isPendingLoadMore = card.classList.contains('hidden-item') && !card.classList.contains('reveal');
          if (isPendingLoadMore) { return; } // ainda não foi revelado pelo "Ver Todos os Projetos"
          if (value === 'todos') {
            card.style.display = '';
          } else {
            var singular = value.endsWith('s') ? value.slice(0, -1) : value;
            card.style.display = cat.indexOf(singular) !== -1 ? '' : 'none';
          }
        });
      });
    });
  }

  /* ---------- Carrossel de Depoimentos ---------- */
  document.querySelectorAll('.carousel').forEach(function (carousel) {
    var track = carousel.querySelector('.carousel-track');
    var slides = carousel.querySelectorAll('.carousel-slide');
    var prevBtn = carousel.querySelector('.carousel-btn.prev');
    var nextBtn = carousel.querySelector('.carousel-btn.next');
    var dotsWrap = carousel.querySelector('.carousel-dots');
    if (!track || slides.length === 0) return;

    var index = 0;
    var total = slides.length;

    // gera os pontos (dots)
    if (dotsWrap) {
      dotsWrap.innerHTML = '';
      for (var i = 0; i < total; i++) {
        var dot = document.createElement('button');
        dot.className = 'dot' + (i === 0 ? ' active' : '');
        dot.setAttribute('aria-label', 'Ir para depoimento ' + (i + 1));
        (function (idx) {
          dot.addEventListener('click', function () { goTo(idx); });
        })(i);
        dotsWrap.appendChild(dot);
      }
    }

    function update() {
      track.style.transform = 'translateX(-' + (index * 100) + '%)';
      if (dotsWrap) {
        dotsWrap.querySelectorAll('.dot').forEach(function (d, i) {
          d.classList.toggle('active', i === index);
        });
      }
    }

    function goTo(i) {
      index = (i + total) % total;
      update();
    }

    if (prevBtn) prevBtn.addEventListener('click', function () { goTo(index - 1); });
    if (nextBtn) nextBtn.addEventListener('click', function () { goTo(index + 1); });

    // autoplay suave
    var autoplay = setInterval(function () { goTo(index + 1); }, 6000);
    carousel.addEventListener('mouseenter', function () { clearInterval(autoplay); });

    update();
  });

  /* ---------- Checkbox de aceitação (Termos / Política de Privacidade) ---------- */
  document.querySelectorAll('.accept-form').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var feedback = form.querySelector('.accept-feedback');
      if (feedback) {
        feedback.classList.add('show');
      }
    });
  });

  /* ---------- Modo Escuro (dark mode) ---------- */
  var darkToggle = document.getElementById('darkModeToggle');
  if (darkToggle) {
    darkToggle.addEventListener('click', function () {
      var isDark = document.body.classList.toggle('dark-mode');
      try { localStorage.setItem('academiaDigitalDarkMode', isDark ? '1' : '0'); } catch (e) {}
      darkToggle.setAttribute('aria-label', isDark ? 'Ativar modo claro' : 'Ativar modo escuro');
    });
  }

});
