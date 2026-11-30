(() => {
  const storageKey = 'alan-said-color-theme';
  const root = document.documentElement;
  const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
  const validPreference = value => value === 'light' || value === 'dark' ? value : 'system';
  let preference = 'system';

  try {
    preference = validPreference(localStorage.getItem(storageKey));
  } catch {
    // The appearance control remains usable when browser storage is unavailable.
  }

  function applyTheme() {
    const theme = preference === 'system' ? (systemTheme.matches ? 'dark' : 'light') : preference;
    root.dataset.theme = theme;
    root.dataset.themePreference = preference;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#101b16' : '#f8faf7');
    document.querySelectorAll('[data-theme-select]').forEach(select => { select.value = preference; });
  }

  // This script runs before the CSS to keep the first paint in the chosen theme.
  applyTheme();

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-theme-select]').forEach(select => {
      select.closest('.theme-control').hidden = false;
      select.value = preference;
      select.addEventListener('change', () => {
        preference = validPreference(select.value);
        try {
          if (preference === 'system') localStorage.removeItem(storageKey);
          else localStorage.setItem(storageKey, preference);
        } catch {
          // Keep the current-page choice even if persistence is blocked.
        }
        applyTheme();
      });
    });
  });

  systemTheme.addEventListener('change', () => { if (preference === 'system') applyTheme(); });
  window.addEventListener('storage', event => {
    if (event.key === storageKey || event.key === null) {
      preference = validPreference(event.newValue);
      applyTheme();
    }
  });
})();
