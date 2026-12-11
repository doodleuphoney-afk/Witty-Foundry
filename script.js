// Mobile menu
const menuBtn = document.querySelector('.menu-btn');
const navLinks = document.querySelector('.nav-links');
if (menuBtn && navLinks) {
  menuBtn.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', open);
  });
}

// Google Form submit -> show success state (contact page only).
// The hidden iframe's load event signals the POST completed; the 8s timer is a fallback.
const form = document.getElementById('demo-form');
if (form) {
  const successEl = document.getElementById('form-success');
  const iframe = document.getElementById('hidden_iframe');
  const submitBtn = form.querySelector('button[type="submit"]');
  let submitted = false;

  function showSuccess() {
    if (!submitted) return;
    submitted = false;
    form.classList.add('hidden');
    successEl.classList.remove('hidden');
  }

  form.addEventListener('submit', () => {
    submitted = true;
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending…';
    iframe.addEventListener('load', showSuccess, { once: true });
    setTimeout(showSuccess, 8000);
  });
}
