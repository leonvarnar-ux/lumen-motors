const menuButton = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');
menuButton.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!open));
  menuButton.setAttribute('aria-label', open ? 'Open navigation' : 'Close navigation');
  mainNav.classList.toggle('open', !open);
});
mainNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  mainNav.classList.remove('open'); menuButton.setAttribute('aria-expanded', 'false'); menuButton.setAttribute('aria-label', 'Open navigation');
}));
const dialog = document.querySelector('.reserve-dialog');
const modelLabel = dialog.querySelector('.selected-model');
const modelInput = dialog.querySelector('input[name="model"]');
const form = dialog.querySelector('.reserve-form');
const message = dialog.querySelector('.form-message');
function openReserve(model) { modelLabel.textContent = model; modelInput.value = model; message.textContent = ''; dialog.showModal(); }
document.querySelectorAll('.configure, .open-reserve').forEach(button => button.addEventListener('click', () => openReserve(button.dataset.model || 'Sol')));
dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
form.addEventListener('submit', event => {
  event.preventDefault(); const name = new FormData(form).get('name').trim();
  message.textContent = `Thanks, ${name}. Your ${modelInput.value} request is ready for the Lumen team.`;
  form.reset(); modelInput.value = modelLabel.textContent;
});

