// Core Elements
const el = {
    menu: document.querySelector('.mobile-menu'),
    nav: document.querySelector('.nav-links'),
    header: document.querySelector('header'),
    hero: document.querySelector('.hero'),
    heroImg: document.querySelectorAll('.hero-img'),
    heroContent: document.querySelector('.hero-content')
};

// Navigation
el.menu?.addEventListener('click', () => el.nav.classList.toggle('show'));
document.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
        e.preventDefault();
    document.querySelector(a.getAttribute('href'))?.scrollIntoView({ behavior: 'smooth' });
    el.nav.classList.remove('show');
}));

// Sticky Header & Scroll Effects
window.addEventListener('scroll', () => {
    el.header.classList.toggle('sticky', window.pageYOffset > el.header.offsetTop);
    
    // Animate on scroll
    document.querySelectorAll('.animate-on-scroll').forEach(e => {
        if (e.getBoundingClientRect().top < window.innerHeight * 0.8) e.classList.add('show');
    });

    // Parallax
    if (el.hero) {
        const scroll = window.pageYOffset;
        const height = el.hero.offsetHeight;
        el.heroContent.style.opacity = 1 - (scroll / height);
        el.heroContent.style.transform = `translateY(${scroll * 0.5}px)`;
    }
});

// Portfolio Filter
document.querySelectorAll('.filter-btn').forEach(btn => btn.addEventListener('click', function() {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    this.classList.add('active');
    const cat = this.getAttribute('data-category');
    document.querySelectorAll('.portfolio-item').forEach(item => {
        const show = cat === 'all' || item.getAttribute('data-category') === cat;
        item.style.display = show ? 'block' : 'none';
        item.style.opacity = show ? '1' : '0';
    });
}));

// Form Handling
document.querySelectorAll('form').forEach(form => form.addEventListener('submit', e => {
    e.preventDefault();
    const email = form.querySelector('input[type="email"]')?.value;
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    
    const msg = document.createElement('div');
    msg.className = valid ? 'success-message' : 'error-message';
    msg.textContent = valid ? 'Thank you for your message!' : 'Please enter a valid email address';
    form.parentNode.insertBefore(msg, form);
    if (valid) form.reset();
    setTimeout(() => msg.remove(), valid ? 5000 : 3000);
}));

// Hero Slideshow
if (el.heroImg.length) {
    el.heroImg[0].classList.add('active');
    setInterval(() => {
        const current = document.querySelector('.hero-img.active');
        current.classList.remove('active');
        (current.nextElementSibling || el.heroImg[0]).classList.add('active');
    }, 5000);
}

// Initial animation check
requestAnimationFrame(() => document.querySelectorAll('.animate-on-scroll').forEach(e => {
    if (e.getBoundingClientRect().top < window.innerHeight * 0.8) e.classList.add('show');
})); 