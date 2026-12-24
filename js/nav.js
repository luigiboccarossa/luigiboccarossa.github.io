(function () {
    const header = document.getElementById('site-header');
    const floatingNav = document.getElementById('floating-nav');
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const hamburgerMenu = document.getElementById('hamburger-menu');

    if (!header || !floatingNav || !hamburgerBtn || !hamburgerMenu) {
        return;
    }

    const SCROLL_THRESHOLD = 60;

    function closeMenu() {
        hamburgerMenu.classList.remove('is-open');
        hamburgerBtn.setAttribute('aria-expanded', 'false');
        hamburgerBtn.setAttribute('aria-label', 'Open menu');
    }

    function toggleMenu() {
        const isOpen = hamburgerMenu.classList.toggle('is-open');
        hamburgerBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        hamburgerBtn.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
    }

    function updateNavOnScroll() {
        if (window.scrollY > SCROLL_THRESHOLD) {
            header.classList.add('is-hidden');
            floatingNav.classList.add('is-visible');
        } else {
            header.classList.remove('is-hidden');
            floatingNav.classList.remove('is-visible');
            if (!window.matchMedia('(max-width: 600px)').matches) {
                closeMenu();
            }
        }
    }

    function getAlignedScrollTarget(section) {
        return Math.ceil(section.getBoundingClientRect().top + window.scrollY);
    }

    function scrollToSection(hash, smooth) {
        if (!hash || hash === '#' || hash === '#home') {
            window.scrollTo({
                top: 0,
                behavior: smooth ? 'smooth' : 'auto'
            });
            return true;
        }

        const target = document.getElementById(hash.slice(1));
        if (!target) {
            return false;
        }

        const top = getAlignedScrollTarget(target);
        window.scrollTo({
            top: top,
            behavior: smooth ? 'smooth' : 'auto'
        });
        return true;
    }

    document.querySelectorAll('a[href^="#"]').forEach(function (link) {
        link.addEventListener('click', function (e) {
            const hash = link.getAttribute('href');
            if (scrollToSection(hash, true)) {
                e.preventDefault();
                closeMenu();
                if (history.replaceState) {
                    history.replaceState(null, '', hash);
                }
            }
        });
    });

    if (window.location.hash === '#projects' || window.location.hash === '#about' || window.location.hash === '#contact') {
        requestAnimationFrame(function () {
            scrollToSection(window.location.hash, false);
            updateNavOnScroll();
        });
    }

    hamburgerBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        toggleMenu();
    });

    hamburgerMenu.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', closeMenu);
    });

    document.addEventListener('pointerdown', function (e) {
        if (!floatingNav.contains(e.target)) {
            closeMenu();
        }
    });

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
            closeMenu();
        }
    });

    window.addEventListener('scroll', updateNavOnScroll, { passive: true });
    updateNavOnScroll();
})();
