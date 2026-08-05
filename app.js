const form = document.querySelector('#market-form');
const email = document.querySelector('#email');
const status = document.querySelector('#form-status');
const cityRail = document.querySelector('.city-rail');

const showStatus = (message, state) => {
  status.textContent = message;
  status.className = `form-status is-${state}`;
};

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const value = email.value.trim();
  const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

  if (!isValid) {
    showStatus('Please enter a valid email address so we know where to send your update.', 'error');
    email.focus();
    return;
  }

  showStatus("You're on the list. Your first Northline update will be on its way soon.", 'success');
  form.reset();
});

if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches && cityRail) {
  requestAnimationFrame(() => cityRail.classList.add('is-revealed'));
}
