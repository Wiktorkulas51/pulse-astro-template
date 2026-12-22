// Zachowania Pulse: chowany nagłówek, grafik z wyborem terminu, stos historii i formularz.
// Każda funkcja szuka swoich elementów i nic nie robi, gdy ich nie ma na stronie.

const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const SLOT_KEY = 'pulse-slot';

// Słuchacz scroll siedzi na window i działa przez cały czas życia strony. Nagłówek szukamy
// przy każdym zdarzeniu, żeby po nawigacji ClientRouter nie dokładać kolejnych słuchaczy.
let lastY = 0;
let ticking = false;

const updateHeader = () => {
  ticking = false;
  const header = document.querySelector<HTMLElement>('[data-pulse-header]');
  if (!header) return;
  const y = window.scrollY;
  const menuOpen = document.querySelector('#site-nav-drawer.is-open');
  // Chowamy dopiero po przewinięciu poza nagłówek i przy wyraźnym ruchu, żeby nie migał.
  if (!menuOpen && y > 160 && y > lastY + 4) header.classList.add('is-hidden');
  else if (y < lastY - 4 || y <= 160) header.classList.remove('is-hidden');
  lastY = y;
};

window.addEventListener('scroll', () => {
  if (!ticking) {
    ticking = true;
    requestAnimationFrame(updateHeader);
  }
}, { passive: true });

// Aktywne przeciągnięcie karty historii. Ustawia je initStories, a zamyka pointerup na window.
let swipe: { startX: number; onEnd: (delta: number) => void } | null = null;

window.addEventListener('pointerup', (event) => {
  if (!swipe) return;
  const active = swipe;
  swipe = null;
  active.onEnd(event.clientX - active.startX);
});

function initHeader() {
  const header = document.querySelector<HTMLElement>('[data-pulse-header]');
  if (!header) return;
  lastY = window.scrollY;
  // Fokus z klawiatury w ukrytym nagłówku musi go pokazać.
  header.addEventListener('focusin', () => header.classList.remove('is-hidden'));
}

function initSchedule() {
  const root = document.querySelector<HTMLElement>('[data-schedule]');
  if (!root) return;
  const tabs = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-day-tab]'));
  const indicator = root.querySelector<HTMLElement>('[data-days-indicator]');

  const moveIndicator = (tab: HTMLButtonElement) => {
    if (!indicator) return;
    indicator.style.width = `${tab.offsetWidth}px`;
    indicator.style.transform = `translateX(${tab.offsetLeft}px)`;
  };

  const selectDay = (dayId: string) => {
    tabs.forEach((tab) => {
      const active = tab.dataset.dayTab === dayId;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      if (active) moveIndicator(tab);
    });
    root.querySelectorAll<HTMLElement>('[data-row]').forEach((row) => {
      let filled = false;
      row.querySelectorAll<HTMLElement>('[data-cell-day]').forEach((cell) => {
        const active = cell.dataset.cellDay === dayId;
        cell.classList.toggle('is-off', !active);
        if (active && cell.dataset.filled) filled = true;
      });
      row.classList.toggle('is-empty-day', !filled);
    });
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => selectDay(tab.dataset.dayTab ?? ''));
    tab.addEventListener('keydown', (event) => {
      if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
      const next = tabs[(index + (event.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
      next.focus();
      selectDay(next.dataset.dayTab ?? '');
    });
  });
  const current = tabs.find((tab) => tab.getAttribute('aria-selected') === 'true') ?? tabs[0];
  if (current) selectDay(current.dataset.dayTab ?? '');
  // Tablist bywa ukryty (desktop) albo zmienia szerokość po załadowaniu fontu, więc wskaźnik liczymy przy każdej zmianie rozmiaru.
  const tablist = root.querySelector<HTMLElement>('[data-days]');
  if (tablist) {
    new ResizeObserver(() => {
      const active = tabs.find((tab) => tab.getAttribute('aria-selected') === 'true');
      if (active) moveIndicator(active);
    }).observe(tablist);
  }

  const slots = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-slot]'));
  const stored = sessionStorage.getItem(SLOT_KEY);
  slots.forEach((slot) => {
    const value = `${slot.dataset.dayLabel}, ${slot.dataset.time}, ${slot.dataset.typeLabel} (${slot.dataset.with})`;
    if (stored === value) slot.setAttribute('aria-pressed', 'true');
    slot.addEventListener('click', () => {
      slots.forEach((other) => other.setAttribute('aria-pressed', String(other === slot)));
      sessionStorage.setItem(SLOT_KEY, value);
      applySlot(value);
      // Przewijamy do formularza, a nie do nagłówka sekcji: na telefonie formularz jest pod zdjęciem i pytaniami.
      const target = document.querySelector<HTMLElement>('[data-first-form]');
      if (target) {
        target.scrollIntoView({ behavior: reduceMotion() ? 'auto' : 'smooth', block: 'start' });
        target.querySelector<HTMLInputElement>('input[name="goal"]:checked')?.focus({ preventScroll: true });
      }
    });
  });
}

function applySlot(value: string | null) {
  const output = document.querySelector<HTMLElement>('[data-picked-value]');
  const input = document.querySelector<HTMLInputElement>('[data-picked-input]');
  const box = document.querySelector<HTMLElement>('[data-picked]');
  if (!output || !input || !box) return;
  output.textContent = value ?? output.dataset.empty ?? '';
  output.classList.toggle('is-empty', !value);
  box.classList.toggle('is-set', Boolean(value));
  input.value = value ?? '';
}

function initForm() {
  const form = document.querySelector<HTMLFormElement>('[data-first-form]');
  if (!form) return;
  applySlot(sessionStorage.getItem(SLOT_KEY));
  const message = form.dataset.requiredError ?? '';
  const required = Array.from(form.querySelectorAll<HTMLInputElement>('input[required]'));

  const validate = (field: HTMLInputElement) => {
    const ok = field.value.trim().length > 0;
    const wrapper = field.closest<HTMLElement>('.p-field');
    const error = document.getElementById(`${field.id}-error`);
    if (wrapper) wrapper.toggleAttribute('data-invalid', !ok);
    field.setAttribute('aria-invalid', String(!ok));
    if (error) error.textContent = ok ? '' : message;
    return ok;
  };

  required.forEach((field) => field.addEventListener('blur', () => {
    if (field.value) validate(field);
  }));

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const invalid = required.filter((field) => !validate(field));
    if (invalid.length) {
      invalid[0].focus();
      return;
    }
    // Szablon nie wysyła danych: pokazujemy potwierdzenie, podłączenie wysyłki opisuje README.
    const success = form.querySelector<HTMLElement>('[data-first-success]');
    if (success) {
      success.hidden = false;
      success.setAttribute('tabindex', '-1');
      success.focus();
    }
    form.querySelector<HTMLButtonElement>('button[type="submit"]')?.setAttribute('disabled', '');
  });
}

function initStories() {
  const root = document.querySelector<HTMLElement>('[data-stories]');
  const stack = root?.querySelector<HTMLElement>('[data-stories-stack]');
  if (!root || !stack) return;
  const cards = Array.from(stack.querySelectorAll<HTMLElement>('.p-story'));
  const count = root.querySelector<HTMLElement>('[data-stories-count]');
  let index = 0;

  const render = (direction: 1 | -1) => {
    cards.forEach((card, i) => {
      const offset = (i - index + cards.length) % cards.length;
      let pos = offset < 3 ? String(offset) : 'hidden';
      // Poprzednia karta przy ruchu do przodu odjeżdża w lewo zamiast znikać pod stosem.
      if (direction === 1 && offset === cards.length - 1) pos = 'out';
      card.dataset.pos = pos;
      card.setAttribute('aria-hidden', String(offset !== 0));
    });
    if (count) count.textContent = `${index + 1} / ${cards.length}`;
  };

  const go = (direction: 1 | -1) => {
    index = (index + direction + cards.length) % cards.length;
    render(direction);
  };

  root.querySelector('[data-stories-prev]')?.addEventListener('click', () => go(-1));
  root.querySelector('[data-stories-next]')?.addEventListener('click', () => go(1));
  stack.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowRight') go(1);
    if (event.key === 'ArrowLeft') go(-1);
  });

  // Stan przeciągania trzyma moduł, bo pointerup jest na window i nie może dokładać słuchaczy przy każdej nawigacji.
  stack.addEventListener('pointerdown', (event) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    swipe = {
      startX: event.clientX,
      onEnd: (delta) => {
        if (Math.abs(delta) > 50) go(delta < 0 ? 1 : -1);
      },
    };
  });
}

function initPage() {
  initHeader();
  initSchedule();
  initForm();
  initStories();
}

// ClientRouter wysyła astro:page-load po każdej nawigacji, a Astro wysyła go też po pierwszym załadowaniu
// (po zdarzeniu load, czyli już po wykonaniu tego modułu). Dlatego nie wołamy initPage ręcznie,
// bo ponowne wiązanie tych samych elementów dublowałoby słuchaczy.
document.addEventListener('astro:page-load', initPage);
