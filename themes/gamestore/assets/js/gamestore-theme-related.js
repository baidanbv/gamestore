// Dark mode style
let styleMode = localStorage.getItem('styleMode');
const styleToggle = document.querySelector('.header-mode-switcher');

const enableDarkMode = () => {
  document.body.classList.add('dark-mode-gamestore');
  localStorage.setItem('styleMode', 'dark');
};

const disableDarkMode = () => {
  document.body.classList.remove('dark-mode-gamestore');
  localStorage.setItem('styleMode', null);
};

if (styleToggle) {
  styleToggle.addEventListener('click', () => {
    styleMode = localStorage.getItem('styleMode');
    if (styleMode !== 'dark') {
      enableDarkMode();
    } else {
      disableDarkMode();
    }
  });
}

if (styleMode === 'dark') {
  enableDarkMode();
}
