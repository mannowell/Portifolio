document.addEventListener('DOMContentLoaded', function () {
    initNavigation();
    initTypewriter();
    initReveal();
    initSkillBars();
    initCounters();
    initGitHubStats();
    initBackToTop();
    initCurrentYear();
    initContactForm();
    setupRealTimeValidation();
});

/* ============ NAVIGATION ============ */
function initNavigation() {
    const nav = document.getElementById('navbar');
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', function () {
            const isActive = navMenu.classList.toggle('active');
            menuToggle.classList.toggle('active', isActive);
            menuToggle.setAttribute('aria-expanded', isActive);
        });
        navLinks.forEach(link => {
            link.addEventListener('click', function () {
                navMenu.classList.remove('active');
                menuToggle.classList.remove('active');
                menuToggle.setAttribute('aria-expanded', 'false');
                navLinks.forEach(l => l.classList.remove('active'));
                this.classList.add('active');
            });
        });
    }

    window.addEventListener('scroll', function () {
        if (window.scrollY > 50) nav.classList.add('scrolled');
        else nav.classList.remove('scrolled');
        updateActiveNavLink();
    });
}

function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    const navHeight = document.querySelector('.navbar')?.offsetHeight || 80;
    let current = '';
    sections.forEach(section => {
        const top = section.offsetTop - navHeight - 120;
        if (window.scrollY >= top) current = section.getAttribute('id');
    });
    navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === '#' + current);
    });
}

/* ============ TYPEWRITER ============ */
function initTypewriter() {
    const el = document.querySelector('.typewriter');
    if (!el) return;
    let texts;
    try {
        texts = JSON.parse(el.getAttribute('data-text')) || [];
    } catch (e) {
        texts = [];
    }
    if (!texts.length) return;

    let speed = 90, eraseSpeed = 45, pauseTime = 1600;
    let textIndex = 0, charIndex = 0, isDeleting = false;

    function type() {
        const current = texts[textIndex];
        if (isDeleting) {
            el.textContent = current.substring(0, charIndex - 1);
            charIndex--;
            speed = eraseSpeed;
        } else {
            el.textContent = current.substring(0, charIndex + 1);
            charIndex++;
            speed = 90;
        }
        if (!isDeleting && charIndex === current.length) {
            isDeleting = true;
            speed = pauseTime;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            textIndex = (textIndex + 1) % texts.length;
        }
        setTimeout(type, speed);
    }
    setTimeout(type, 800);
}

/* ============ REVEAL ============ */
function initReveal() {
    const els = document.querySelectorAll('.reveal');
    if (!els.length) return;
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    els.forEach(el => observer.observe(el));
}

/* ============ SKILL BARS ============ */
function initSkillBars() {
    const fills = document.querySelectorAll('.skill-fill');
    if (!fills.length) return;
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const fill = entry.target;
                const width = fill.getAttribute('data-width');
                const pct = fill.closest('.skill-item').querySelector('.skill-pct');
                animatePct(pct, width);
                setTimeout(() => fill.style.width = width + '%', 200);
                observer.unobserve(fill);
            }
        });
    }, { threshold: 0.4 });
    fills.forEach(fill => observer.observe(fill));
}

function animatePct(el, target) {
    let current = 0;
    const duration = 1200;
    const start = performance.now();
    function step(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        current = Math.floor(eased * target);
        el.textContent = current + '%';
        if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
}

/* ============ COUNTERS ============ */
function initCounters() {
    const nums = document.querySelectorAll('.hero-stat-num');
    if (!nums.length) return;
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const text = el.textContent.replace(/[^0-9]/g, '');
                const num = parseInt(text) || 0;
                const suffix = el.textContent.replace(/[0-9]/g, '');
                animateCounter(el, num, suffix);
                observer.unobserve(el);
            }
        });
    }, { threshold: 0.5 });
    nums.forEach(el => observer.observe(el));
}

function animateCounter(el, target, suffix) {
    let current = 0;
    const duration = 1600;
    const start = performance.now();
    function step(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        current = Math.floor(eased * target);
        el.textContent = current + suffix;
        if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
}

/* ============ GITHUB STATS ============ */
async function initGitHubStats() {
    try {
        const userRes = await fetch('https://api.github.com/users/mannowell');
        if (!userRes.ok) throw new Error('API error');
        const data = await userRes.json();

        let totalStars = 0;
        try {
            const reposRes = await fetch('https://api.github.com/users/mannowell/repos?per_page=100&sort=pushed');
            if (reposRes.ok) {
                const repos = await reposRes.json();
                totalStars = repos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0);
            }
        } catch (_) { }

        const stats = {
            repos: data.public_repos || '48+',
            followers: data.followers || '5+',
            stars: totalStars || '1',
            commits: '100+'
        };

        updateElement('repo-count', stats.repos);
        updateElement('follower-count', stats.followers);
        updateElement('star-count', stats.stars);
        updateElement('commit-count', stats.commits);
    } catch (err) {
        console.warn('GitHub stats unavailable:', err);
        updateElement('repo-count', '48+');
        updateElement('follower-count', '5+');
        updateElement('star-count', '1');
        updateElement('commit-count', '100+');
    }
}

function updateElement(id, value) {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
}

/* ============ BACK TO TOP ============ */
function initBackToTop() {
    const btn = document.getElementById('back-to-top');
    if (!btn) return;
    window.addEventListener('scroll', function () {
        btn.classList.toggle('visible', window.scrollY > 400);
    });
    btn.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

/* ============ CURRENT YEAR ============ */
function initCurrentYear() {
    const el = document.getElementById('currentYear');
    if (el) el.textContent = new Date().getFullYear();
}

/* ============ CONTACT FORM ============ */
function initContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;
    const submitBtn = document.getElementById('submit-btn');
    const formMessage = document.getElementById('form-message');
    const phoneInput = document.getElementById('phone');

    if (phoneInput) {
        phoneInput.addEventListener('input', function () {
            let value = this.value.replace(/\D/g, '').slice(0, 15);
            if (value.length > 2) value = '(' + value.slice(0, 2) + ') ' + value.slice(2);
            if (value.length > 9) value = value.slice(0, 10) + '-' + value.slice(10);
            this.value = value;
        });
    }

    form.addEventListener('submit', async function (e) {
        e.preventDefault();
        clearErrors();

        if (!validateForm()) return;

        const originalText = submitBtn.innerHTML;
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';

        try {
            const formData = new FormData(form);
            const response = await fetch(form.action, {
                method: 'POST',
                body: formData
            });

            let responseData = null;
            try {
                responseData = await response.json();
            } catch (e) {
                const text = await response.text();
                try { responseData = JSON.parse(text); } catch (e2) { responseData = null; }
            }

            const isSuccess = response.ok || (response.status >= 200 && response.status < 300);
            const hasError = responseData && (responseData.success === false || responseData.error);

            if (isSuccess && !hasError) {
                showFormMessage('✅ Mensagem enviada com sucesso! Responderei em até 24 horas.', 'success');
                form.reset();
            } else {
                showFormMessage('❌ Erro ao enviar mensagem. Tente novamente.', 'error');
            }
        } catch (error) {
            showFormMessage('❌ Erro de conexão. Use o WhatsApp ou email para resposta mais rápida.', 'error');
        } finally {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalText;
        }
    });
}

function showFormMessage(message, type) {
    const el = document.getElementById('form-message');
    if (!el) return;
    el.textContent = message;
    el.className = 'form-message ' + type;
    setTimeout(() => { el.className = 'form-message'; }, 8000);
}

/* ============ FORM VALIDATION ============ */
function setupRealTimeValidation() {
    const fields = ['name', 'email', 'phone', 'subject', 'message'];
    fields.forEach(fieldId => {
        const field = document.getElementById(fieldId);
        if (!field) return;
        field.addEventListener('blur', () => validateField(fieldId));
        field.addEventListener('input', () => {
            if (field.classList.contains('error-field')) validateField(fieldId);
        });
    });
}

function validateForm() {
    let valid = true;
    ['name', 'email', 'phone', 'subject', 'message'].forEach(id => {
        if (!validateField(id)) valid = false;
    });
    return valid;
}

function validateField(fieldId) {
    const field = document.getElementById(fieldId);
    if (!field) return true;
    const errorElement = document.getElementById(fieldId + '-error');
    const value = field.value.trim();

    let isValid = true;
    let message = '';

    if (!value) {
        isValid = false;
        message = 'Este campo é obrigatório.';
    } else if (fieldId === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        isValid = false;
        message = 'Digite um email válido.';
    } else if (fieldId === 'phone') {
        const digits = value.replace(/\D/g, '');
        if (digits.length < 8) {
            isValid = false;
            message = 'Digite um telefone válido.';
        }
    }

    field.classList.toggle('error-field', !isValid);
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.classList.toggle('visible', !isValid);
    }
    return isValid;
}

function clearErrors() {
    document.querySelectorAll('.error-field').forEach(el => el.classList.remove('error-field'));
    document.querySelectorAll('.error-message.visible').forEach(el => el.classList.remove('visible'));
}

console.log('🚀 Portfolio Wellison Oliveira — Modelo 3 iniciado!');
