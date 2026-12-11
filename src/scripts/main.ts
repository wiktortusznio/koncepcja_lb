const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const info = (window as any).__LUBREN as { phone: string; email: string };

/* Nagłówek: zmiana tła po przewinięciu */
const header = document.querySelector<HTMLElement>('[data-header]');
const onScrollHeader = () => header?.classList.toggle('is-scrolled', window.scrollY > 40);
onScrollHeader();
window.addEventListener('scroll', onScrollHeader, { passive: true });

/* Menu na telefonie */
const burger = document.querySelector<HTMLButtonElement>('[data-burger]');
/* Menu zaczyna się tuż pod nagłówkiem – także gdy nad nim widać pasek o koncepcji */
const setNavTop = () => {
  if (header) document.documentElement.style.setProperty('--nav-top', `${Math.round(header.getBoundingClientRect().bottom)}px`);
};
window.addEventListener('resize', () => document.body.classList.contains('menu-open') && setNavTop());
const closeMenu = () => {
  burger?.setAttribute('aria-expanded', 'false');
  document.body.classList.remove('menu-open');
};
burger?.addEventListener('click', () => {
  const open = burger.getAttribute('aria-expanded') !== 'true';
  if (open) setNavTop();
  burger.setAttribute('aria-expanded', String(open));
  document.body.classList.toggle('menu-open', open);
});
document.querySelectorAll('#menu a').forEach((a) => a.addEventListener('click', closeMenu));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && document.body.classList.contains('menu-open')) {
    closeMenu();
    burger?.focus();
  }
});

/* Płynne pojawianie się sekcji */
const reveals = document.querySelectorAll<HTMLElement>('.reveal');
if (reduceMotion || !('IntersectionObserver' in window)) {
  reveals.forEach((el) => el.classList.add('is-in'));
} else {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  );
  reveals.forEach((el) => io.observe(el));
}

/* Delikatny parallax w hero */
const layers = Array.from(document.querySelectorAll<HTMLElement>('[data-parallax]'));
if (!reduceMotion && layers.length) {
  let ticking = false;
  const update = () => {
    const y = window.scrollY;
    if (y < window.innerHeight * 1.2) {
      layers.forEach((el) => {
        const speed = parseFloat(el.dataset.parallax || '0');
        el.style.transform = `translate3d(0, ${(y * speed).toFixed(1)}px, 0)`;
      });
    }
    ticking = false;
  };
  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    },
    { passive: true },
  );
}

/* Filtr realizacji: działa na siatkę zdjęć i na pełną listę */
const filters = document.querySelector('[data-filters]');
const cards = document.querySelectorAll<HTMLElement>('[data-grid] [data-cat]');
const listItems = document.querySelectorAll<HTMLElement>('[data-reflist] li[data-cat]');
const countEl = document.querySelector('[data-count]');
const emptyEl = document.querySelector<HTMLElement>('[data-empty]');
filters?.addEventListener('click', (e) => {
  const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-filter]');
  if (!btn) return;
  const cat = btn.dataset.filter;
  filters.querySelectorAll('[data-filter]').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
  let visibleCards = 0;
  cards.forEach((card) => {
    const show = cat === 'all' || card.dataset.cat === cat;
    card.hidden = !show;
    if (show) {
      visibleCards++;
      card.classList.add('is-in');
    }
  });
  let visibleItems = 0;
  listItems.forEach((li) => {
    const show = cat === 'all' || li.dataset.cat === cat;
    li.hidden = !show;
    if (show) visibleItems++;
  });
  if (countEl) countEl.textContent = String(visibleItems);
  const details = document.querySelector<HTMLDetailsElement>('[data-reflist]');
  if (details && cat !== 'all') details.open = true;
  if (emptyEl) emptyEl.hidden = visibleCards > 0;
});

/* Formularz: tryb demo (pusty klucz Web3Forms) */
const form = document.querySelector<HTMLFormElement>('[data-form]');
const msg = document.querySelector<HTMLElement>('[data-form-msg]');
form?.addEventListener('submit', (e) => {
  if (!form.checkValidity()) {
    e.preventDefault();
    form.reportValidity();
    return;
  }
  if (form.dataset.demo === 'true') {
    e.preventDefault();
    if (msg) {
      msg.innerHTML = `Dziękujemy! To wersja demonstracyjna, więc wiadomość nie została wysłana. Zadzwoń: <a href="tel:+48815252617">${info.phone}</a> lub napisz: <a href="mailto:${info.email}">${info.email}</a>.`;
      msg.classList.add('is-visible');
    }
  }
});

/* Powiększanie dyplomów */
const dialog = document.querySelector<HTMLDialogElement>('[data-lightbox-dialog]');
const dialogImg = document.querySelector<HTMLImageElement>('[data-lightbox-img]');
if (dialog && dialogImg && typeof dialog.showModal === 'function') {
  document.querySelectorAll<HTMLAnchorElement>('[data-lightbox]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const img = link.querySelector('img');
      dialogImg.src = link.href;
      dialogImg.alt = img?.alt || '';
      dialog.showModal();
    });
  });
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) dialog.close();
  });
}
