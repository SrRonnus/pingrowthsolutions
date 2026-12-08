const search = document.querySelector('#legalSearch');
const cards = [...document.querySelectorAll('.searchable')];
const noResults = document.querySelector('#legalNoResults');

if (search) {
    search.addEventListener('input', () => {
        const term = search.value.trim().toLowerCase();
        let visible = 0;
        cards.forEach(card => {
            const matches = card.dataset.search.includes(term) || card.textContent.toLowerCase().includes(term);
            card.hidden = !matches;
            if (matches) visible += 1;
        });
        if (noResults) noResults.hidden = visible !== 0;
    });
}

const menuToggle = document.querySelector('.menu-toggle');
const mainNavigation = document.querySelector('#main-navigation');

function closeMenu() {
    if (!menuToggle || !mainNavigation) return;
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Abrir menú');
    mainNavigation.classList.remove('is-open');
}

if (menuToggle && mainNavigation) {
    menuToggle.addEventListener('click', () => {
        const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
        menuToggle.setAttribute('aria-expanded', String(!isOpen));
        menuToggle.setAttribute('aria-label', isOpen ? 'Abrir menú' : 'Cerrar menú');
        mainNavigation.classList.toggle('is-open', !isOpen);
    });

    mainNavigation.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', event => {
        if (event.key === 'Escape') closeMenu();
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth > 900) closeMenu();
    });
}

const contactForm = document.querySelector('#contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', event => {
        event.preventDefault();

        const data = new FormData(contactForm);
        const name = data.get('name');
        const email = data.get('email');
        const service = data.get('service') || 'No especificado';
        const message = data.get('message');

        const subject = encodeURIComponent(`Proyecto web — ${name}`);
        const body = encodeURIComponent(
            `Nombre: ${name}\nCorreo: ${email}\nTipo de proyecto: ${service}\n\nMensaje:\n${message}`
        );

        window.location.href = `mailto:info@pingrowthsolutions.com?subject=${subject}&body=${body}`;
    });
}

const revealTargets = document.querySelectorAll('.hero-copy, .section-heading, .card, .info-panel, .contact-layout, .cta-band');

revealTargets.forEach((element, index) => {
    element.classList.add('reveal');
    element.style.transitionDelay = `${Math.min(index % 3, 2) * 90}ms`;
});

if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    revealTargets.forEach(element => revealObserver.observe(element));
} else {
    revealTargets.forEach(element => element.classList.add('is-visible'));
}

if (window.matchMedia('(hover: hover)').matches) {
    document.querySelectorAll('.card').forEach(card => {
        card.addEventListener('pointermove', event => {
            const rect = card.getBoundingClientRect();
            card.style.setProperty('--pointer-x', `${event.clientX - rect.left}px`);
            card.style.setProperty('--pointer-y', `${event.clientY - rect.top}px`);
        });
    });
}

const scrollProgress = document.createElement('div');
scrollProgress.className = 'scroll-progress';
scrollProgress.setAttribute('aria-hidden', 'true');
document.body.prepend(scrollProgress);

let scrollTicking = false;

function updateScrollEffects() {
    const scrollTop = window.scrollY;
    const scrollRange = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollRange > 0 ? Math.min(scrollTop / scrollRange, 1) : 0;
    scrollProgress.style.transform = `scaleX(${progress})`;

    const hero = document.querySelector('.hero');
    if (hero) {
        const heroOffset = Math.min(scrollTop * 0.12, 90);
        hero.style.setProperty('--hero-scroll', `${heroOffset}px`);
    }

    scrollTicking = false;
}

window.addEventListener('scroll', () => {
    if (!scrollTicking) {
        window.requestAnimationFrame(updateScrollEffects);
        scrollTicking = true;
    }
}, { passive: true });

updateScrollEffects();

const siteHeader = document.querySelector('.site-header');

function updateHeaderState() {
    if (siteHeader) {
        siteHeader.classList.toggle('is-floating', window.scrollY > 24);
    }
}

window.addEventListener('scroll', updateHeaderState, { passive: true });
updateHeaderState();

const socialIcons = {
    'TikTok': '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16.7 3c.35 1.88 1.36 3.25 3.3 3.82v3.1a8.8 8.8 0 0 1-3.3-.78v6.02a6.17 6.17 0 1 1-5.32-6.1v3.18a3.02 3.02 0 1 0 2.17 2.89V3h3.15Z"/></svg>',
    'Instagram': '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.8 2h8.4A5.8 5.8 0 0 1 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8A5.8 5.8 0 0 1 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2Zm-.2 2A3.6 3.6 0 0 0 4 7.6v8.8A3.6 3.6 0 0 0 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6A3.6 3.6 0 0 0 16.4 4H7.6ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm5.25-2.35a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4Z"/></svg>',
    'Facebook': '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 8.4V6.9c0-.7.47-.86.8-.86h2V2.1L14.04 2C10.8 2 10 4.48 10 6.58V8.4H7v4h3V22h4.15V12.4h2.77l.36-4H14Z"/></svg>'
};

document.querySelectorAll('.social-links a').forEach(link => {
    const label = link.getAttribute('aria-label');
    if (socialIcons[label]) {
        link.innerHTML = socialIcons[label];
        link.title = label;
    }
});

if (!document.querySelector('.whatsapp-float')) {
    const whatsapp = document.createElement('a');
    whatsapp.className = 'whatsapp-float';
    whatsapp.href = 'https://wa.me/?text=' + encodeURIComponent('Hola Pingrowth Solutions, quiero conversar sobre un proyecto digital.');
    whatsapp.target = '_blank';
    whatsapp.rel = 'noopener noreferrer';
    whatsapp.setAttribute('aria-label', 'Contactar por WhatsApp');
    whatsapp.innerHTML = '<span class="whatsapp-tooltip">Contactar por WhatsApp</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.52 3.48A11.8 11.8 0 0 0 12.09 0C5.63 0 .37 5.25.37 11.72c0 2.07.54 4.08 1.57 5.86L.25 24l6.57-1.72a11.7 11.7 0 0 0 5.27 1.28h.01c6.46 0 11.72-5.25 11.72-11.72 0-3.13-1.22-6.07-3.3-8.36Zm-8.43 18.08h-.01a9.7 9.7 0 0 1-4.95-1.36l-.35-.21-3.9 1.02 1.04-3.8-.23-.39a9.7 9.7 0 0 1-1.49-5.1c0-5.36 4.36-9.72 9.72-9.72a9.63 9.63 0 0 1 6.86 2.84 9.64 9.64 0 0 1 2.84 6.87c0 5.36-4.36 9.72-9.72 9.72Zm5.33-7.28c-.29-.15-1.73-.86-2-.96-.27-.1-.46-.15-.66.15-.19.29-.76.96-.93 1.16-.17.19-.34.22-.63.07-.29-.15-1.23-.45-2.34-1.44-.86-.77-1.44-1.72-1.61-2.01-.17-.29-.02-.45.13-.6.13-.13.29-.34.44-.51.15-.17.19-.29.29-.49.1-.19.05-.36-.02-.51-.07-.15-.66-1.58-.9-2.16-.24-.57-.48-.49-.66-.5h-.56c-.19 0-.51.07-.78.36-.27.29-1.03 1-1.03 2.45s1.05 2.84 1.2 3.04c.15.19 2.07 3.16 5.02 4.43.7.3 1.25.48 1.68.62.71.22 1.35.19 1.86.12.57-.08 1.73-.71 1.97-1.39.24-.68.24-1.27.17-1.39-.07-.12-.27-.19-.56-.34Z"/></svg>';
    document.body.appendChild(whatsapp);
}
