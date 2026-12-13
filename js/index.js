
const menuToggle = document.querySelector('.menu-toggle');
const navigationLinks = document.querySelector('.navigation-links');

menuToggle.addEventListener('click', () => {

    navigationLinks.classList.toggle('is-open');

    const isOpen = navigationLinks.classList.contains('is-open');

    menuToggle.setAttribute('aria-expanded', isOpen);

});