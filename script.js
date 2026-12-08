(() => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav-links');
  const langButton = document.querySelector('.language-toggle');
  const themeButton = document.querySelector('.theme-toggle');
  const year = document.getElementById('year');
  let language = 'en';

  if (year) year.textContent = new Date().getFullYear();
  if (!toggle || !nav) return;

  const closeMenu = (restoreFocus = false) => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open navigation');
    if (restoreFocus) toggle.focus();
  };

  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => closeMenu()));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('open')) closeMenu(true);
  });
  document.addEventListener('click', event => {
    if (nav.classList.contains('open') && !nav.contains(event.target) && !toggle.contains(event.target)) closeMenu();
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 650) closeMenu();
  });

  if (langButton) {
    langButton.addEventListener('click', () => {
      language = language === 'en' ? 'am' : 'en';
      document.documentElement.lang = language;
      document.querySelectorAll('[data-en][data-am]').forEach(el => {
        el.innerHTML = el.dataset[language];
      });
      langButton.textContent = language === 'en' ? 'አማ' : 'EN';
      langButton.setAttribute('aria-label', language === 'en' ? 'Switch to Amharic' : 'Switch to English');
    });
  }

  if (themeButton) {
    const applyTheme = theme => {
      document.documentElement.dataset.theme = theme;
      const dark = theme === 'dark';
      themeButton.querySelector('span').textContent = dark ? '☀' : '☾';
      themeButton.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
      themeButton.setAttribute('aria-pressed', String(dark));
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#050b20' : '#f5f7fb');
    };
    applyTheme(document.documentElement.dataset.theme || 'dark');
    themeButton.addEventListener('click', () => {
      const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem('ven-theme', next); } catch (_) {}
      applyTheme(next);
    });
  }

  const tabs = [...document.querySelectorAll('.device-tab')];
  const activateDeviceTab = tab => {
    tabs.forEach(item => {
      const active = item === tab;
      item.setAttribute('aria-selected', String(active));
      item.tabIndex = active ? 0 : -1;
      const panel = document.getElementById(item.getAttribute('aria-controls'));
      if (panel) panel.hidden = !active;
    });
  };
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => activateDeviceTab(tab));
    tab.addEventListener('keydown', event => {
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      let nextIndex = index;
      if (event.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length;
      if (event.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length;
      if (event.key === 'Home') nextIndex = 0;
      if (event.key === 'End') nextIndex = tabs.length - 1;
      activateDeviceTab(tabs[nextIndex]);
      tabs[nextIndex].focus();
    });
  });

  document.querySelectorAll('.category-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('.category-pill').forEach(item => {
        const active = item === pill;
        item.classList.toggle('active', active);
        item.setAttribute('aria-pressed', String(active));
      });
      document.querySelectorAll('.phone-preview').forEach(panel => {
        const category = pill.dataset.category;
        panel.querySelectorAll('.feed-card').forEach(card => {
          card.hidden = category !== 'all' && card.dataset.category !== category;
        });
      });
    });
  });

  const carousel = document.querySelector('.feature-carousel');
  if (carousel) {
    const slides = [...carousel.querySelectorAll('.carousel-slide')];
    const dots = [...carousel.querySelectorAll('.carousel-dot')];
    const prev = carousel.querySelector('.carousel-prev');
    const next = carousel.querySelector('.carousel-next');
    let current = 0;
    let pointerStart = null;

    const showSlide = index => {
      current = (index + slides.length) % slides.length;
      slides.forEach((slide, slideIndex) => {
        const active = slideIndex === current;
        slide.classList.toggle('active', active);
        slide.setAttribute('aria-hidden', String(!active));
      });
      dots.forEach((dot, dotIndex) => {
        const active = dotIndex === current;
        dot.classList.toggle('active', active);
        dot.setAttribute('aria-selected', String(active));
        dot.tabIndex = active ? 0 : -1;
      });
    };
    prev?.addEventListener('click', () => showSlide(current - 1));
    next?.addEventListener('click', () => showSlide(current + 1));
    dots.forEach((dot, index) => dot.addEventListener('click', () => showSlide(index)));
    carousel.addEventListener('keydown', event => {
      if (event.key === 'ArrowLeft') { event.preventDefault(); showSlide(current - 1); }
      if (event.key === 'ArrowRight') { event.preventDefault(); showSlide(current + 1); }
    });
    carousel.addEventListener('pointerdown', event => {
      if (event.pointerType === 'mouse') return;
      pointerStart = event.clientX;
    });
    carousel.addEventListener('pointerup', event => {
      if (pointerStart === null) return;
      const distance = event.clientX - pointerStart;
      if (Math.abs(distance) > 45) showSlide(current + (distance < 0 ? 1 : -1));
      pointerStart = null;
    });
    showSlide(0);
  }

  document.querySelectorAll('.copy-button').forEach(button => {
    button.addEventListener('click', async () => {
      const text = window.location.href;
      let copied = false;
      try {
        await navigator.clipboard.writeText(text);
        copied = true;
      } catch (_) {
        const input = document.createElement('textarea');
        input.value = text;
        input.setAttribute('readonly', '');
        input.style.position = 'fixed';
        input.style.opacity = '0';
        document.body.appendChild(input);
        input.select();
        copied = document.execCommand('copy');
        input.remove();
      }
      const label = button.querySelector('[data-en], [data-am]') || button;
      const original = label.textContent;
      label.textContent = copied ? '✓ Copied' : 'Copy failed';
      window.setTimeout(() => { label.textContent = original; }, 1800);
    });
  });

  document.querySelectorAll('[data-back-to-top]').forEach(button => {
    button.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  });
})();
