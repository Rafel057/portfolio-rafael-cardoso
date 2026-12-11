(function () {
  'use strict';

  var THEME_KEY = 'rpc-theme-v2';
  var root = document.documentElement;
  var themeToggle = document.getElementById('theme-toggle');
  var filterButtons = document.querySelectorAll('.filter-btn');
  var projectCards = document.querySelectorAll('.project-card');
  var projectsCount = document.getElementById('projects-count');
  var copyTriggers = document.querySelectorAll('[data-copy-email]');
  var toastEl = document.getElementById('toast');
  var toastTimer = null;

  function applyTheme(theme) {
    var nextTheme = theme === 'dark' ? 'dark' : 'light';
    root.setAttribute('data-theme', nextTheme);

    if (themeToggle) {
      var isDark = nextTheme === 'dark';
      themeToggle.setAttribute('aria-pressed', String(isDark));
      themeToggle.setAttribute(
        'aria-label',
        isDark ? 'Alternar para tema claro' : 'Alternar para tema escuro'
      );
    }

    try {
      localStorage.setItem(THEME_KEY, nextTheme);
    } catch (e) {}
  }

  function initTheme() {
    var current = root.getAttribute('data-theme');
    if (current !== 'dark' && current !== 'light') {
      current = 'dark';
    }
    applyTheme(current);

    if (themeToggle) {
      themeToggle.addEventListener('click', function () {
        var active = root.getAttribute('data-theme');
        applyTheme(active === 'dark' ? 'light' : 'dark');
      });
    }
  }

  function filterProjects(category) {
    var visibleCount = 0;

    projectCards.forEach(function (card) {
      var raw = card.getAttribute('data-categories') || '';
      var categories = raw.trim().split(/\s+/);
      var shouldShow = category === 'todos' || categories.indexOf(category) !== -1;

      card.hidden = !shouldShow;
      if (shouldShow) {
        visibleCount += 1;
      }
    });

    if (projectsCount) {
      projectsCount.textContent =
        visibleCount === 1 ? '1 projeto' : visibleCount + ' projetos';
    }
  }

  function initFilters() {
    filterButtons.forEach(function (button) {
      button.addEventListener('click', function () {
        var selected = button.getAttribute('data-filter') || 'todos';

        filterButtons.forEach(function (btn) {
          var isCurrent = btn === button;
          btn.classList.toggle('is-active', isCurrent);
          btn.setAttribute('aria-pressed', String(isCurrent));
        });

        filterProjects(selected);
      });
    });
  }

  function showToast(message) {
    if (!toastEl) {
      return;
    }

    toastEl.textContent = message;
    toastEl.classList.add('is-visible');

    if (toastTimer) {
      window.clearTimeout(toastTimer);
    }

    toastTimer = window.setTimeout(function () {
      toastEl.classList.remove('is-visible');
    }, 2400);
  }

  function fallbackCopy(text) {
    var textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.top = '-9999px';
    document.body.appendChild(textarea);
    textarea.select();

    var copied = false;
    try {
      copied = document.execCommand('copy');
    } catch (e) {
      copied = false;
    }

    document.body.removeChild(textarea);
    return copied;
  }

  function copyEmail(email) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard
        .writeText(email)
        .then(function () {
          showToast('E-mail copiado: ' + email);
        })
        .catch(function () {
          if (fallbackCopy(email)) {
            showToast('E-mail copiado: ' + email);
          } else {
            showToast('E-mail: ' + email);
          }
        });
      return;
    }

    if (fallbackCopy(email)) {
      showToast('E-mail copiado: ' + email);
    } else {
      showToast('E-mail: ' + email);
    }
  }

  function initCopyButtons() {
    copyTriggers.forEach(function (trigger) {
      trigger.addEventListener('click', function () {
        var email = trigger.getAttribute('data-copy-email');
        if (email) {
          copyEmail(email);
        }
      });
    });
  }

  initTheme();
  initFilters();
  initCopyButtons();
})();
