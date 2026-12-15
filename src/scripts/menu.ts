const button = document.querySelector<HTMLButtonElement>('.menu-toggle');
const nav = document.querySelector<HTMLElement>('#primary-navigation');
const label = button?.querySelector('[data-menu-label]');
const mobile = window.matchMedia('(max-width: 720px)');

if (button && nav && label) {
  const setOpen = (expanded: boolean) => {
    button.setAttribute('aria-expanded', String(expanded));
    label.textContent = expanded ? 'Close' : 'Menu';
    nav.hidden = mobile.matches && !expanded;
    button.hidden = !mobile.matches;
  };

  setOpen(false);
  mobile.addEventListener('change', () => setOpen(false));
  button.addEventListener('click', () => setOpen(button.getAttribute('aria-expanded') === 'false'));
  nav.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && mobile.matches) {
      setOpen(false);
      button.focus();
    }
  });
  button.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setOpen(false);
  });
}
