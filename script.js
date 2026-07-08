/* ==================== LUMIÈRE STUDIO – JavaScript ==================== */

document.addEventListener('DOMContentLoaded', () => {

    // ==================== PRELOADER ====================
    const preloader = document.getElementById('preloader');
    window.addEventListener('load', () => {
        setTimeout(() => {
            preloader.classList.add('hidden');
            document.body.style.overflow = 'auto';
            initScrollAnimations();
            animateStats();
        }, 2800);
    });
    setTimeout(() => {
        preloader.classList.add('hidden');
        document.body.style.overflow = 'auto';
    }, 4000);

    // ==================== PARTICLES CANVAS ====================
    const canvas = document.getElementById('particlesCanvas');
    const ctx = canvas.getContext('2d');
    let particles = [];

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    class Particle {
        constructor() {
            this.reset();
        }
        reset() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 3 + 1;
            this.speedX = (Math.random() - 0.5) * 0.4;
            this.speedY = (Math.random() - 0.5) * 0.4;
            this.opacity = Math.random() * 0.5 + 0.1;
            this.opacitySpeed = (Math.random() - 0.5) * 0.005;
            const colors = [
                { r: 232, g: 120, b: 138 },
                { r: 167, g: 139, b: 219 },
                { r: 255, g: 179, b: 71 },
                { r: 110, g: 198, b: 202 },
                { r: 244, g: 163, b: 176 }
            ];
            this.color = colors[Math.floor(Math.random() * colors.length)];
        }
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            this.opacity += this.opacitySpeed;
            if (this.opacity <= 0.05 || this.opacity >= 0.6) this.opacitySpeed *= -1;
            if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) this.reset();
        }
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${this.color.r},${this.color.g},${this.color.b},${this.opacity})`;
            ctx.fill();
        }
    }

    const particleCount = window.innerWidth < 768 ? 30 : 60;
    for (let i = 0; i < particleCount; i++) particles.push(new Particle());

    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => { p.update(); p.draw(); });
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 120) {
                    const opacity = (1 - dist / 120) * 0.12;
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = `rgba(232,120,138,${opacity})`;
                    ctx.lineWidth = 0.5;
                    ctx.stroke();
                }
            }
        }
        requestAnimationFrame(animateParticles);
    }
    animateParticles();

    // ==================== NAVBAR SCROLL ====================
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 60);
    });

    // ==================== ACTIVE NAV LINK ====================
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.navbar .nav-link[data-section]');
    function updateActiveNav() {
        const scrollPos = window.scrollY + 200;
        sections.forEach(s => {
            const top = s.offsetTop - 100;
            const bottom = top + s.offsetHeight;
            const id = s.getAttribute('id');
            if (scrollPos >= top && scrollPos < bottom) {
                navLinks.forEach(l => {
                    l.classList.toggle('active', l.getAttribute('data-section') === id);
                });
            }
        });
    }
    window.addEventListener('scroll', updateActiveNav);

    // Close mobile nav on link click
    const navCollapse = document.getElementById('navMenu');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            const bsCollapse = bootstrap.Collapse.getInstance(navCollapse);
            if (bsCollapse) bsCollapse.hide();
        });
    });

    // ==================== SCROLL ANIMATIONS ====================
    function initScrollAnimations() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const delay = parseInt(entry.target.dataset.delay || 0);
                    setTimeout(() => entry.target.classList.add('visible'), delay);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

        document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));
    }

    // ==================== STAT COUNTER ====================
    function animateStats() {
        document.querySelectorAll('.stat-number').forEach(stat => {
            const target = parseInt(stat.dataset.target);
            const duration = 2200;
            const start = performance.now();
            function update(now) {
                const progress = Math.min((now - start) / duration, 1);
                const eased = 1 - Math.pow(1 - progress, 3);
                stat.textContent = Math.floor(target * eased);
                if (progress < 1) requestAnimationFrame(update);
                else stat.textContent = target;
            }
            requestAnimationFrame(update);
        });
    }

    // ==================== PORTFOLIO FILTER ====================
    const filterBtns = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const filter = btn.dataset.filter;
            portfolioItems.forEach(item => {
                if (filter === 'all' || item.dataset.category === filter) {
                    item.classList.remove('hidden-item');
                    item.style.animation = 'fadeInUp .5s ease forwards';
                } else {
                    item.classList.add('hidden-item');
                }
            });
        });
    });

    // ==================== LIGHTBOX ====================
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxClose = document.getElementById('lightboxClose');

    document.querySelectorAll('.portfolio-zoom').forEach(zoom => {
        zoom.addEventListener('click', () => {
            const img = zoom.closest('.portfolio-img-wrap').querySelector('.portfolio-img');
            lightboxImg.src = img.src;
            lightbox.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });

    lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeLightbox(); });

    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = 'auto';
    }

    // ==================== TESTIMONIALS SLIDER ====================
    const testimonialTrack = document.getElementById('testimonialTrack');
    const testimonialCards = testimonialTrack?.querySelectorAll('.testimonial-card');
    const testimonialDots = document.getElementById('testimonialDots');
    const prevBtn = document.getElementById('testimonialPrev');
    const nextBtn = document.getElementById('testimonialNext');
    let currentTestimonial = 0;

    if (testimonialCards && testimonialCards.length) {
        // Generate dots
        testimonialCards.forEach((_, i) => {
            const dot = document.createElement('div');
            dot.classList.add('dot');
            if (i === 0) dot.classList.add('active');
            dot.addEventListener('click', () => goToTestimonial(i));
            testimonialDots.appendChild(dot);
        });

        prevBtn.addEventListener('click', () => goToTestimonial(currentTestimonial - 1));
        nextBtn.addEventListener('click', () => goToTestimonial(currentTestimonial + 1));

        function goToTestimonial(index) {
            currentTestimonial = (index + testimonialCards.length) % testimonialCards.length;
            testimonialTrack.style.transform = `translateX(-${currentTestimonial * 100}%)`;
            testimonialDots.querySelectorAll('.dot').forEach((d, i) => {
                d.classList.toggle('active', i === currentTestimonial);
            });
        }

        // Auto-slide testimonials
        setInterval(() => goToTestimonial(currentTestimonial + 1), 6000);
    }

    // ==================== BACK TO TOP ====================
    const backToTop = document.getElementById('backToTop');
    window.addEventListener('scroll', () => {
        backToTop.classList.toggle('visible', window.scrollY > 500);
    });
    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // ==================== CONTACT FORM ====================
    const contactForm = document.getElementById('contactForm');
    contactForm?.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = document.getElementById('submitBtn');
        btn.classList.add('loading');
        btn.querySelector('.btn-text').classList.add('d-none');
        btn.querySelector('.btn-loading').classList.remove('d-none');

        setTimeout(() => {
            btn.classList.remove('loading');
            btn.querySelector('.btn-loading').classList.add('d-none');
            btn.querySelector('.btn-success').classList.remove('d-none');
            btn.style.background = 'linear-gradient(135deg,#6EC6CA,#2ecc71)';

            setTimeout(() => {
                btn.querySelector('.btn-success').classList.add('d-none');
                btn.querySelector('.btn-text').classList.remove('d-none');
                btn.style.background = '';
                contactForm.reset();
            }, 3000);
        }, 2000);
    });

    // ==================== PARALLAX ====================
    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;
        const heroBg = document.querySelector('.hero-bg-img');
        if (heroBg) heroBg.style.transform = `scale(${1 + scrolled * 0.0001}) translateY(${scrolled * 0.3}px)`;
    });

    // ==================== MAGNETIC BUTTONS ====================
    if (window.innerWidth > 768) {
        document.querySelectorAll('.btn-primary-custom, .btn-outline-custom').forEach(btn => {
            btn.addEventListener('mousemove', (e) => {
                const rect = btn.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;
                btn.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`;
            });
            btn.addEventListener('mouseleave', () => {
                btn.style.transform = '';
            });
        });
    }

    // ==================== TILT EFFECT ====================
    if (window.innerWidth > 768) {
        document.querySelectorAll('.service-card, .pricing-card').forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = (e.clientX - rect.left) / rect.width - 0.5;
                const y = (e.clientY - rect.top) / rect.height - 0.5;
                card.style.transform = `perspective(1000px) rotateX(${y * -5}deg) rotateY(${x * 5}deg) translateY(-8px)`;
            });
            card.addEventListener('mouseleave', () => {
                card.style.transform = '';
            });
        });
    }

    // ==================== TYPING ANIMATION ====================
    const heroSubtitle = document.querySelector('.hero-subtitle');
    if (heroSubtitle) {
        const originalText = heroSubtitle.textContent;
        heroSubtitle.textContent = '';
        setTimeout(() => {
            let i = 0;
            function typeChar() {
                if (i < originalText.length) {
                    heroSubtitle.textContent += originalText[i];
                    i++;
                    setTimeout(typeChar, 25);
                }
            }
            typeChar();
        }, 4200);
    }

});
