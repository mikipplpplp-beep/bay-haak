const burger = document.querySelector('.burger');
const menu = document.querySelector('#menu');

function setMenu(open) {
    menu.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
}

burger.addEventListener('click', function () {
    setMenu(!menu.classList.contains('is-open'));
});

menu.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
        setMenu(false);
    });
});

document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
        setMenu(false);
    }
});

window.addEventListener('resize', function () {
    if (window.innerWidth > 767) {
        setMenu(false);
    }
});