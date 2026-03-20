/* ============================================
   OpenGradient Links — Smart Dynamic Interactions
   ============================================ */

// ---- Scroll Reveal Sections ----
function setupScrollReveal() {
    const sections = document.querySelectorAll('.section');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                entry.target.style.animationDelay = `${i * 0.1}s`;
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    sections.forEach(s => observer.observe(s));
}

// ---- Animated Counter ----
function setupCounters() {
    const counters = document.querySelectorAll('[data-count]');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = parseInt(el.dataset.count);
                animateValue(el, 0, target, 2000);
                observer.unobserve(el);
            }
        });
    }, { threshold: 0.5 });
    counters.forEach(c => observer.observe(c));
}

function animateValue(el, start, end, duration) {
    const startTime = performance.now();
    function update(now) {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 4);
        el.textContent = Math.round(start + (end - start) * eased).toLocaleString();
        if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
}

// ---- Card Magnetic Hover ----
function setupMagneticCards() {
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const moveX = (x - centerX) / centerX * 4;
            const moveY = (y - centerY) / centerY * 3;

            card.style.transform = `translateY(-2px) translate(${moveX}px, ${moveY}px)`;

            // Move icon toward cursor
            const icon = card.querySelector('.card-icon-wrap');
            if (icon) {
                icon.style.transform = `scale(1.08) translate(${moveX * 0.5}px, ${moveY * 0.5}px)`;
            }
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
            const icon = card.querySelector('.card-icon-wrap');
            if (icon) icon.style.transform = '';
        });
    });
}

// ---- Social Chips Ripple Effect ----
function setupRipple() {
    const chips = document.querySelectorAll('.social-chip, .card');
    chips.forEach(chip => {
        chip.addEventListener('click', (e) => {
            const rect = chip.getBoundingClientRect();
            const ripple = document.createElement('span');
            const size = Math.max(rect.width, rect.height);
            ripple.style.cssText = `
                position: absolute;
                border-radius: 50%;
                background: rgba(0,0,0,0.06);
                width: ${size}px;
                height: ${size}px;
                left: ${e.clientX - rect.left - size / 2}px;
                top: ${e.clientY - rect.top - size / 2}px;
                transform: scale(0);
                pointer-events: none;
            `;
            chip.style.position = 'relative';
            chip.style.overflow = 'hidden';
            chip.appendChild(ripple);

            ripple.animate([
                { transform: 'scale(0)', opacity: 1 },
                { transform: 'scale(2.5)', opacity: 0 }
            ], { duration: 500, easing: 'ease-out' }).onfinish = () => ripple.remove();
        });
    });
}

// ---- Smooth parallax blobs on scroll ----
function setupBlobParallax() {
    const blobs = document.querySelectorAll('.blob');
    if (!blobs.length) return;

    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        blobs[0].style.transform = `translate(${-scrollY * 0.03}px, ${scrollY * 0.05}px)`;
        if (blobs[1]) blobs[1].style.transform = `translate(${scrollY * 0.04}px, ${-scrollY * 0.03}px)`;
        if (blobs[2]) blobs[2].style.transform = `translate(${-scrollY * 0.02}px, ${scrollY * 0.04}px)`;
    }, { passive: true });
}

// ---- Cursor follower dot ----
function setupCursorFollower() {
    const dot = document.createElement('div');
    dot.style.cssText = `
        position: fixed;
        width: 8px;
        height: 8px;
        background: rgba(37, 99, 235, 0.35);
        border-radius: 50%;
        pointer-events: none;
        z-index: 9999;
        transition: transform 0.15s ease, width 0.2s, height 0.2s, background 0.2s;
        mix-blend-mode: darken;
    `;
    document.body.appendChild(dot);

    let mouseX = 0, mouseY = 0;
    let dotX = 0, dotY = 0;

    window.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    function tick() {
        dotX += (mouseX - dotX) * 0.15;
        dotY += (mouseY - dotY) * 0.15;
        dot.style.left = dotX - 4 + 'px';
        dot.style.top = dotY - 4 + 'px';
        requestAnimationFrame(tick);
    }
    tick();

    // Grow on hoverable elements
    const hoverables = document.querySelectorAll('.card, .social-chip, .header-cta, a');
    hoverables.forEach(el => {
        el.addEventListener('mouseenter', () => {
            dot.style.width = '24px';
            dot.style.height = '24px';
            dot.style.background = 'rgba(37, 99, 235, 0.1)';
            dot.style.left = dotX - 12 + 'px';
            dot.style.top = dotY - 12 + 'px';
        });
        el.addEventListener('mouseleave', () => {
            dot.style.width = '8px';
            dot.style.height = '8px';
            dot.style.background = 'rgba(37, 99, 235, 0.35)';
        });
    });

    // Hide on touch devices
    if ('ontouchstart' in window) dot.style.display = 'none';
}

// ---- Init ----
document.addEventListener('DOMContentLoaded', () => {
    setupScrollReveal();
    setupCounters();
    setupMagneticCards();
    setupRipple();
    setupBlobParallax();
    setupCursorFollower();
});
