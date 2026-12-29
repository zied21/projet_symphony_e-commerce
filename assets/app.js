import './stimulus_bootstrap.js';
import './styles/app.css';

document.documentElement.classList.add('motion-ready');

document.addEventListener('DOMContentLoaded', () => {
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        window.addEventListener('pointermove', (event) => {
            const x = (event.clientX / window.innerWidth - 0.5);
            const y = (event.clientY / window.innerHeight - 0.5);
            document.documentElement.style.setProperty('--pointer-x', `${x * 18}px`);
            document.documentElement.style.setProperty('--pointer-y', `${y * 18}px`);
            document.documentElement.style.setProperty('--pointer-x-reverse', `${x * -12}px`);
            document.documentElement.style.setProperty('--pointer-y-reverse', `${y * -12}px`);
        }, { passive: true });
    }

    const revealItems = document.querySelectorAll('.home-reveal');
    if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            });
        }, { threshold: 0.12 });
        revealItems.forEach((item) => revealObserver.observe(item));
    } else {
        revealItems.forEach((item) => item.classList.add('is-visible'));
    }

    const toggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('.main-nav');
    if (toggle && nav) {
        toggle.addEventListener('click', () => {
            const isOpen = nav.classList.toggle('open');
            toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        });
    }

    const bagToggle = document.getElementById('bag-toggle');
    const bagDrawer = document.getElementById('bag-drawer');
    const bagBackdrop = document.getElementById('bag-backdrop');
    const bagClose = document.getElementById('bag-close');

    const openBag = () => {
        if (!bagDrawer || !bagBackdrop) return;
        bagDrawer.classList.add('open');
        bagDrawer.setAttribute('aria-hidden', 'false');
        bagBackdrop.hidden = false;
        bagToggle?.setAttribute('aria-expanded', 'true');
    };

    const closeBag = () => {
        if (!bagDrawer || !bagBackdrop) return;
        bagDrawer.classList.remove('open');
        bagDrawer.setAttribute('aria-hidden', 'true');
        bagBackdrop.hidden = true;
        bagToggle?.setAttribute('aria-expanded', 'false');
    };

    if (bagToggle && bagDrawer) {
        bagToggle.addEventListener('click', (e) => {
            e.preventDefault();
            openBag();
        });
        bagClose?.addEventListener('click', closeBag);
        bagBackdrop?.addEventListener('click', closeBag);
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && bagDrawer.classList.contains('open')) {
                closeBag();
            }
        });

        const params = new URLSearchParams(window.location.search);
        if (params.get('bag') === 'open') {
            openBag();
            params.delete('bag');
            const cleanUrl = window.location.pathname + (params.toString() ? '?' + params.toString() : '');
            window.history.replaceState({}, '', cleanUrl);
        }
    }
});
