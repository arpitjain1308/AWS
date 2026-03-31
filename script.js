const html = document.documentElement;
const btn = document.getElementById('themeToggle');

btn.addEventListener('click', () => {
  const isDark = html.getAttribute('data-theme') === 'dark';
  html.setAttribute('data-theme', isDark ? 'light' : 'dark');
  btn.textContent = isDark ? '🌙 Dark Mode' : '☀️ Light Mode';
});
