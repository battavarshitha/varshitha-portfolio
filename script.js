// Loader
window.addEventListener('load', () => {
    setTimeout(() => {
        const loader = document.getElementById('loader');
        loader.style.opacity = '0';
        setTimeout(() => loader.style.display = 'none', 500);
    }, 1000);
});

// Navbar + scroll top
window.addEventListener('scroll', () => {
    document.getElementById('scrollTop').classList.toggle('show', window.scrollY > 400);
});

// Mobile menu
function toggleMenu() {
    document.getElementById('mobileMenu').classList.toggle('open');
}

// Scroll animations + skill bars
const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
        if (e.isIntersecting) {
            e.target.classList.add('visible');
            e.target.querySelectorAll('.sbar-fill').forEach(f => {
                f.style.width = f.getAttribute('data-w') + '%';
            });
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('section, .proj-card, .cert-card, .bento-card, .edu-card, .skills-col').forEach(el => {
    el.classList.add('fade-up');
    obs.observe(el);
});

// Active nav highlight
window.addEventListener('scroll', () => {
    let current = '';
    document.querySelectorAll('section[id]').forEach(s => {
        if (window.scrollY >= s.offsetTop - 130) current = s.id;
    });
    document.querySelectorAll('.nav-links a').forEach(a => {
        a.style.color = a.getAttribute('href') === '#' + current ? '#00c896' : '';
    });
});

// Contact form
function sendMsg(e) {
    e.preventDefault();
    const msg = document.getElementById('formMsg');
    msg.textContent = '✅ Message sent! Varshitha will get back to you soon.';
    e.target.reset();
    setTimeout(() => msg.textContent = '', 4000);
}
