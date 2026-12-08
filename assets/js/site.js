const root = document.documentElement;

const getStoredTheme = () => {
  try {
    return localStorage.getItem('theme');
  } catch (_) {
    return null;
  }
};

const setTheme = (theme, persist = true) => {
  root.dataset.theme = theme;
  if (persist) {
    try {
      localStorage.setItem('theme', theme);
    } catch (_) {}
  }
};

document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('.nav');
  const themeToggle = document.querySelector('.theme-toggle');
  const dropdownToggles = document.querySelectorAll('.nav__dropdown-toggle');

  menuToggle?.addEventListener('click', () => {
    const open = navigation.classList.toggle('nav--open');
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? menuToggle.dataset.labelClose : menuToggle.dataset.labelOpen);
  });

  dropdownToggles.forEach((toggle) => {
    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') === 'true';
      dropdownToggles.forEach((other) => other.setAttribute('aria-expanded', 'false'));
      toggle.setAttribute('aria-expanded', String(!open));
    });
  });

  themeToggle?.addEventListener('click', () => {
    setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark');
  });

  document.addEventListener('click', (event) => {
    if (!event.target.closest('.nav__dropdown')) {
      dropdownToggles.forEach((toggle) => toggle.setAttribute('aria-expanded', 'false'));
    }
  });

  // Section list on research pages: mark the section currently being read.
  const tocLinks = [...document.querySelectorAll('.toc a')];
  const tocTargets = tocLinks
    .map((link) => ({ link, heading: document.getElementById(decodeURIComponent(link.hash.slice(1))) }))
    .filter((entry) => entry.heading);
  if (tocTargets.length) {
    const markCurrent = () => {
      const line = 150; // just below the sticky header
      let current = null;
      tocTargets.forEach((entry) => {
        if (entry.heading.getBoundingClientRect().top <= line) current = entry;
      });
      const atBottom = window.innerHeight + window.scrollY >= root.scrollHeight - 4;
      if (atBottom) current = tocTargets[tocTargets.length - 1];
      tocTargets.forEach((entry) => entry.link.classList.toggle('toc__link--active', entry === current));
    };
    document.addEventListener('scroll', markCurrent, { passive: true });
    window.addEventListener('resize', markCurrent);
    markCurrent();
  }

  const colorPreference = window.matchMedia('(prefers-color-scheme: dark)');
  colorPreference.addEventListener('change', (event) => {
    if (!getStoredTheme()) setTheme(event.matches ? 'dark' : 'light', false);
  });
});
