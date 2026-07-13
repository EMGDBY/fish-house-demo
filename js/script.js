const root = document.documentElement;
const langToggle = document.getElementById('langToggle');
let currentLang = root.lang || 'en';

function applyLanguage(lang) {
  currentLang = lang;
  document.querySelectorAll('[data-en][data-am]').forEach((element) => {
    element.textContent = lang === 'am' ? element.dataset.am : element.dataset.en;
  });
  document.querySelectorAll('[data-en-placeholder][data-am-placeholder]').forEach((element) => {
    element.placeholder = lang === 'am' ? element.dataset.amPlaceholder : element.dataset.enPlaceholder;
  });
  if (langToggle) {
    langToggle.textContent = lang === 'am' ? 'EN' : 'አማ';
  }
  root.lang = lang;
}

langToggle?.addEventListener('click', () => {
  applyLanguage(currentLang === 'en' ? 'am' : 'en');
});

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => applyLanguage(currentLang));
} else {
  applyLanguage(currentLang);
}

const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      navLinks.forEach((link) => {
        const href = link.getAttribute('href');
        const activeSection = href && href.replace('.html', '').replace('#', '');
        link.classList.toggle('active', activeSection === entry.target.id);
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach((section) => observer.observe(section));
