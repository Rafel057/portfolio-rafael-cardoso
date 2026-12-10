'use strict';

(function () {
  const THEME_KEY = 'rpc-theme';
  const root = document.documentElement;

  /* ------------------------------------------------------------------------
     1. Theme Toggle (Dark default + Light mode persisted in localStorage)
     ------------------------------------------------------------------------ */
  const themeToggleBtn = document.getElementById('theme-toggle');

  function applyTheme(theme) {
    const normalized = theme === 'light' ? 'light' : 'dark';
    root.setAttribute('data-theme', normalized);
    if (themeToggleBtn) {
      themeToggleBtn.setAttribute('aria-pressed', String(normalized === 'light'));
      themeToggleBtn.setAttribute(
        'aria-label',
        normalized === 'light' ? 'Ativar modo escuro' : 'Ativar modo claro'
      );
    }
  }

  function getSavedTheme() {
    try {
      return localStorage.getItem(THEME_KEY);
    } catch (_) {
      return null;
    }
  }

  function saveTheme(theme) {
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (_) {
      // Ignore storage quota or private browsing restrictions
    }
  }

  applyTheme(getSavedTheme() || root.getAttribute('data-theme') || 'dark');

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const current = root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
      const next = current === 'light' ? 'dark' : 'light';
      applyTheme(next);
      saveTheme(next);
    });
  }

  /* ------------------------------------------------------------------------
     2. Mobile Hamburger Menu
     ------------------------------------------------------------------------ */
  const menuToggleBtn = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');

  function setMenuOpen(isOpen) {
    if (!menuToggleBtn || !mobileMenu) return;
    menuToggleBtn.setAttribute('aria-expanded', String(isOpen));
    menuToggleBtn.setAttribute(
      'aria-label',
      isOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'
    );
    mobileMenu.hidden = !isOpen;
  }

  if (menuToggleBtn && mobileMenu) {
    menuToggleBtn.addEventListener('click', () => {
      const expanded = menuToggleBtn.getAttribute('aria-expanded') === 'true';
      setMenuOpen(!expanded);
    });

    mobileMenu.querySelectorAll('a, button').forEach((item) => {
      item.addEventListener('click', () => setMenuOpen(false));
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !mobileMenu.hidden) {
        setMenuOpen(false);
        menuToggleBtn.focus();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 960 && !mobileMenu.hidden) {
        setMenuOpen(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. Toast Notification + Interactive Copy Email
     ------------------------------------------------------------------------ */
  const toastEl = document.getElementById('toast');
  const toastMessageEl = document.getElementById('toast-message');
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl || !toastMessageEl) return;
    toastMessageEl.textContent = message;
    toastEl.hidden = false;

    window.requestAnimationFrame(() => {
      toastEl.classList.add('is-visible');
    });

    if (toastTimer) {
      window.clearTimeout(toastTimer);
    }

    toastTimer = window.setTimeout(() => {
      toastEl.classList.remove('is-visible');
      window.setTimeout(() => {
        if (!toastEl.classList.contains('is-visible')) {
          toastEl.hidden = true;
        }
      }, 240);
    }, 2800);
  }

  async function copyTextToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }

    const helper = document.createElement('textarea');
    helper.value = text;
    helper.setAttribute('readonly', '');
    helper.style.position = 'fixed';
    helper.style.opacity = '0';
    helper.style.pointerEvents = 'none';
    document.body.appendChild(helper);
    helper.select();

    let copied = false;
    try {
      copied = document.execCommand('copy');
    } finally {
      document.body.removeChild(helper);
    }
    return copied;
  }

  document.querySelectorAll('.copy-email-trigger').forEach((trigger) => {
    trigger.addEventListener('click', async () => {
      const email = trigger.getAttribute('data-email') || 'rafel.p1515@gmail.com';
      try {
        const ok = await copyTextToClipboard(email);
        if (ok) {
          showToast(`E-mail copiado: ${email}`);
        } else {
          showToast(`E-mail para contato: ${email}`);
        }
      } catch (_) {
        showToast(`E-mail para contato: ${email}`);
      }
    });
  });

  /* ------------------------------------------------------------------------
     4. Portfolio Category Filter
     ------------------------------------------------------------------------ */
  const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));
  const projectCards = Array.from(document.querySelectorAll('.project-card'));
  const projectsStatusEl = document.getElementById('projects-status');

  function updateProjectCounts() {
    filterButtons.forEach((btn) => {
      const filter = btn.getAttribute('data-filter');
      const countEl = btn.querySelector('.filter-count');
      if (!countEl || !filter) return;

      const count = projectCards.filter((card) => {
        if (filter === 'all') return true;
        const cats = (card.getAttribute('data-categories') || '').split(/\s+/);
        return cats.includes(filter);
      }).length;

      countEl.textContent = String(count);
    });
  }

  function applyProjectFilter(selectedFilter) {
    let visibleCount = 0;

    projectCards.forEach((card) => {
      const categories = (card.getAttribute('data-categories') || '').split(/\s+/);
      const matches = selectedFilter === 'all' || categories.includes(selectedFilter);
      card.classList.toggle('is-hidden', !matches);

      if (matches) {
        visibleCount += 1;
        card.classList.add('is-visible');
      }
    });

    filterButtons.forEach((btn) => {
      const isSelected = btn.getAttribute('data-filter') === selectedFilter;
      btn.classList.toggle('is-active', isSelected);
      btn.setAttribute('aria-selected', String(isSelected));
    });

    if (projectsStatusEl) {
      const plural = visibleCount === 1 ? 'projeto exibido' : 'projetos exibidos';
      projectsStatusEl.textContent = `${visibleCount} ${plural}.`;
    }
  }

  if (filterButtons.length > 0 && projectCards.length > 0) {
    updateProjectCounts();
    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-filter') || 'all';
        applyProjectFilter(filter);
      });
    });
  }

  /* ------------------------------------------------------------------------
     5. Skills Category Tabs
     ------------------------------------------------------------------------ */
  const skillTabs = Array.from(document.querySelectorAll('.skill-tab'));
  const skillPills = Array.from(document.querySelectorAll('.skill-pill'));

  function applySkillFilter(group) {
    skillPills.forEach((pill) => {
      const groups = (pill.getAttribute('data-skill-group') || '').split(/\s+/);
      const matches = group === 'all' || groups.includes(group);
      pill.classList.toggle('is-hidden', !matches);
      if (matches) {
        pill.classList.add('is-visible');
      }
    });

    skillTabs.forEach((tab) => {
      const isSelected = tab.getAttribute('data-skill-filter') === group;
      tab.classList.toggle('is-active', isSelected);
      tab.setAttribute('aria-selected', String(isSelected));
    });
  }

  skillTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const group = tab.getAttribute('data-skill-filter') || 'all';
      applySkillFilter(group);
    });
  });

  /* ------------------------------------------------------------------------
     6. Scroll Reveal Animations (IntersectionObserver)
     ------------------------------------------------------------------------ */
  const revealItems = Array.from(document.querySelectorAll('.reveal'));
  const prefersReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealItems.forEach((el) => el.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -30px 0px',
      }
    );

    revealItems.forEach((el) => revealObserver.observe(el));
  }

  /* ------------------------------------------------------------------------
     7. Active Navigation Link Highlight on Scroll
     ------------------------------------------------------------------------ */
  const navLinks = Array.from(document.querySelectorAll('.desktop-nav a'));
  const trackedSections = navLinks
    .map((link) => {
      const href = link.getAttribute('href');
      if (!href || !href.startsWith('#')) return null;
      const section = document.querySelector(href);
      return section ? { link, section } : null;
    })
    .filter(Boolean);

  if (trackedSections.length > 0 && 'IntersectionObserver' in window) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const activeId = `#${entry.target.id}`;
          navLinks.forEach((link) => {
            link.classList.toggle('is-active', link.getAttribute('href') === activeId);
          });
        });
      },
      {
        rootMargin: '-35% 0px -55% 0px',
      }
    );

    trackedSections.forEach(({ section }) => navObserver.observe(section));
  }

  /* ------------------------------------------------------------------------
     8. Footer Current Year
     ------------------------------------------------------------------------ */
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
