const menuToggle = document.getElementById('menuToggle');
const topbar = document.querySelector('.topbar');
const themeToggle = document.getElementById('themeToggle');
const subscribeForm = document.getElementById('subscribeForm');
const emailInput = document.getElementById('emailInput');
const formMessage = document.getElementById('formMessage');

menuToggle?.addEventListener('click', () => {
  topbar.classList.toggle('open');
});

function setTheme(isDark) {
  document.documentElement.style.colorScheme = isDark ? 'dark' : 'light';
  if (isDark) {
    document.documentElement.style.setProperty('--bg', '#07111f');
    document.documentElement.style.setProperty('--surface', 'rgba(16, 28, 47, 0.95)');
    document.documentElement.style.setProperty('--text', '#e9f1ff');
    document.documentElement.style.setProperty('--muted', '#99a7c4');
    themeToggle.textContent = '🌙';
  } else {
    document.documentElement.style.setProperty('--bg', '#f8fafc');
    document.documentElement.style.setProperty('--surface', 'rgba(255, 255, 255, 0.96)');
    document.documentElement.style.setProperty('--text', '#111827');
    document.documentElement.style.setProperty('--muted', '#6b7280');
    themeToggle.textContent = '☀️';
  }
}

const storedTheme = localStorage.getItem('site-theme');
setTheme(storedTheme !== 'light');

themeToggle?.addEventListener('click', () => {
  const currentTheme = localStorage.getItem('site-theme');
  const nextTheme = currentTheme === 'light' ? 'dark' : 'light';
  localStorage.setItem('site-theme', nextTheme);
  setTheme(nextTheme !== 'light');
});

subscribeForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  const email = emailInput.value.trim();

  if (!email) {
    formMessage.textContent = 'Please enter a valid email address.';
    return;
  }

  const emailRegex = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
  if (!emailRegex.test(email)) {
    formMessage.textContent = 'That email format looks incorrect. Try again.';
    return;
  }

  formMessage.textContent = 'Thanks for subscribing! You’ll receive the next AI digest soon.';
  emailInput.value = '';
});
