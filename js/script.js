document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.querySelector('.menu-toggle');
    const mainNavigation = document.querySelector('.main-navigation');

    if (menuToggle && mainNavigation) {
        menuToggle.addEventListener('click', () => {
            mainNavigation.classList.toggle('is-open');
            const isExpanded = mainNavigation.classList.contains('is-open');
            menuToggle.setAttribute('aria-expanded', isExpanded);
        });
    }
});
