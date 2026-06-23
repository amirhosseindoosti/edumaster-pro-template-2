const themeToggle = document.querySelector('.theme-toggle');

const html = document.documentElement;

const currentTheme = localStorage.getItem('theme');

if (currentTheme === 'dark') {

html.setAttribute('data-theme', 'dark');

}

themeToggle.addEventListener('click', () => {

const theme = html.getAttribute('data-theme');

if (theme === 'dark') {

html.setAttribute('data-theme', 'light');

localStorage.setItem('theme','light');

} else {

html.setAttribute('data-theme', 'dark');

localStorage.setItem('theme','dark');

}

});