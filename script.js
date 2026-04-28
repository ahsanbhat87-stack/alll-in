// LOADER
window.addEventListener('load', () => {
    setTimeout(() => {
        document.getElementById('loader').classList.add('hidden');
    }, 2000);
});

// NAVBAR SCROLL
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// SMOOTH SCROLL FOR NAV LINKS
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// SCROLL ANIMATIONS (Reveal on scroll)
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.service-card, .pricing-card, .testimonial-card, .timeline-item, .portfolio-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    observer.observe(el);
});

// 3D TILT EFFECT ON CARDS
document.querySelectorAll('.service-card, .pricing-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
    });
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
    });
});

// PARALLAX ON HERO ORBS
document.addEventListener('mousemove', (e) => {
    const orbs = document.querySelectorAll('.orb');
    const x = (e.clientX / window.innerWidth - 0.5) * 30;
    const y = (e.clientY / window.innerHeight - 0.5) * 30;
    orbs.forEach((orb, i) => {
        const factor = (i + 1) * 0.3;
        orb.style.transform = `translate(${x * factor}px, ${y * factor}px)`;
    });
});

// COUNTER ANIMATION
const counters = document.querySelectorAll('.stat h3');
const animateCounter = (counter) => {
    const target = parseInt(counter.textContent);
    const suffix = counter.textContent.replace(/[0-9]/g, '');
    let count = 0;
    const increment = target / 50;
    const timer = setInterval(() => {
        count += increment;
        if (count >= target) {
            counter.textContent = target + suffix;
            clearInterval(timer);
        } else {
            counter.textContent = Math.floor(count) + suffix;
        }
    }, 30);
};

const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounter(entry.target);
            counterObserver.unobserve(entry.target);
        }
    });
});
counters.forEach(counter => counterObserver.observe(counter));

// FORM SUBMIT ANIMATION
const form = document.getElementById('contactForm');
form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('.btn-launch span');
    let count = 3;
    btn.textContent = `🚀 LAUNCHING IN ${count}...`;
    const interval = setInterval(() => {
        count--;
        if (count > 0) {
            btn.textContent = `🚀 LAUNCHING IN ${count}...`;
        } else {
            clearInterval(interval);
            btn.textContent = '✨ MISSION SUCCESSFUL!';
            form.reset();
            setTimeout(() => {
                btn.textContent = '🚀 INITIATE LAUNCH';
            }, 3000);
        }
    }, 1000);
});

// HAMBURGER MENU
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');
hamburger?.addEventListener('click', () => {
    navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
});

// EASTER EGG - Click logo 5 times
let logoClicks = 0;
document.querySelector('.nav-logo').addEventListener('click', () => {
    logoClicks++;
    if (logoClicks === 5) {
        alert('🎉 You found the easter egg! You\'re officially a true explorer of the All In Solutions universe!');
        document.body.style.animation = 'rainbow 2s linear';
        logoClicks = 0;
    }
});

console.log('%c🚀 Welcome to All In Solutions!', 'font-size: 24px; background: linear-gradient(135deg, #333333, #666666); color: white; padding: 10px 20px; border-radius: 10px;');
console.log('%cBuilt with ❤️ and lots of ☕', 'font-size: 14px; color: #888888;');