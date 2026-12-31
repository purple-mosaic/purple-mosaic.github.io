const menu = document.querySelector('#menu');
const nav = document.querySelector('#nav');
menu.hidden = false;
function toggleMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
}
menu.addEventListener('click', () => {
  toggleMenu(!nav.classList.contains('open'));
  if (nav.classList.contains('open')) nav.querySelector('a').focus();
});
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) toggleMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    toggleMenu(false);
    menu.focus();
  }
});

const slider = document.querySelector('#slider');
if (slider) {
  const image = document.querySelector('#compare');
  function compare() {
    image.style.setProperty('--split', slider.value + '%');
    slider.setAttribute('aria-valuetext', slider.value + '%');
  }
  slider.addEventListener('input', compare);
  for (const button of document.querySelectorAll('[data-at]')) {
    button.addEventListener('click', () => {
      slider.value = button.dataset.at;
      compare();
    });
  }
  compare();

  const steps = document.querySelectorAll('.step');
  for (const step of steps) {
    step.addEventListener('click', () => {
      for (const other of steps) {
        other.setAttribute('aria-pressed', String(step === other));
        document.querySelector('#pic-' + other.dataset.id).hidden = step !== other;
      }
    });
  }
}
