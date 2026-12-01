// Picks light/dark before the page draws, so it never flashes the wrong color.
(function () {
  try {
    var saved = localStorage.getItem('darkMode');
    var dark = saved === null
      ? matchMedia('(prefers-color-scheme: dark)').matches
      : saved === 'true';
    document.documentElement.setAttribute('data-color-mode', dark ? 'dark' : 'light');
  } catch (e) {}
})();

document.addEventListener('DOMContentLoaded', function () {
  // The dark mode switch
  var box = document.getElementById('dark-mode');
  if (box) {
    box.checked = document.documentElement.getAttribute('data-color-mode') === 'dark';
    box.addEventListener('change', function () {
      document.documentElement.setAttribute('data-color-mode', box.checked ? 'dark' : 'light');
      try { localStorage.setItem('darkMode', box.checked); } catch (e) {}
    });
  }

  // On phones, the header slides away when you scroll down and comes back when you scroll up
  var header = document.querySelector('header');
  var lastY = window.scrollY;
  window.addEventListener('scroll', function () {
    var y = window.scrollY;
    if (y > lastY && y > 80) header.setAttribute('data-hidden', '');
    else header.removeAttribute('data-hidden');
    lastY = y;
  }, { passive: true });
});
