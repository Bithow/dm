// script.js - pure JS interactions

(function() {
    // Initialize all functions when DOM is ready
    document.addEventListener('DOMContentLoaded', function() {
        initNavigation();
        initScrollReveal();
        initCounters();
        initTiltCards();
        initParticles();
        initLightbox();
    });

    // ---------- NAVIGATION & PROGRESS BAR ----------
    function initNavigation() {
        const navbar = document.getElementById('navbar');
        const progressBar = document.getElementById('progressBar');
        const menuToggle = document.getElementById('menuToggle');
        const navLinks = document.getElementById('navLinks');
        
        // Sticky nav on scroll
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }

            // Progress bar
            const winScroll = document.documentElement.scrollTop;
            const height = document.documentElement.scrollHeight - window.innerHeight;
            const scrolled = (winScroll / height) * 100;
            progressBar.style.width = scrolled + '%';
        });

        // Mobile menu toggle
        if (menuToggle) {
            menuToggle.addEventListener('click', (e) => {
                e.stopPropagation();
                menuToggle.classList.toggle('active');
                navLinks.classList.toggle('active');
            });
        }

        // Close mobile menu when clicking a link
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const href = link.getAttribute('href');
                if (href && href.startsWith('#')) {
                    const targetId = href.substring(1);
                    const targetEl = document.getElementById(targetId);
                    if (targetEl) {
                        targetEl.scrollIntoView({ behavior: 'smooth' });
                    }
                }
                
                // Close mobile menu
                navLinks.classList.remove('active');
                if (menuToggle) menuToggle.classList.remove('active');
            });
        });

        // Close mobile menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!menuToggle.contains(e.target) && !navLinks.contains(e.target)) {
                navLinks.classList.remove('active');
                menuToggle.classList.remove('active');
            }
        });

        // Hero buttons smooth scroll
        document.querySelectorAll('.hero-content a.btn').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const href = link.getAttribute('href');
                if (href && href.startsWith('#')) {
                    const targetId = href.substring(1);
                    const targetEl = document.getElementById(targetId);
                    if (targetEl) {
                        targetEl.scrollIntoView({ behavior: 'smooth' });
                    }
                }
            });
        });
    }

    // ---------- SCROLL REVEAL ----------
    function initScrollReveal() {
        const reveals = document.querySelectorAll('.reveal');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                }
            });
        }, { 
            threshold: 0.15,
            rootMargin: '0px 0px -50px 0px'
        });
        
        reveals.forEach(el => observer.observe(el));
    }

    // ---------- COUNTER ANIMATION ----------
    function initCounters() {
        const counterNumbers = document.querySelectorAll('.counter-number');
        
        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const el = entry.target;
                    const target = parseInt(el.getAttribute('data-count'));
                    
                    if (isNaN(target)) return;
                    
                    let count = 0;
                    const duration = 2000; // 2 seconds
                    const stepTime = 20; // Update every 20ms
                    const steps = duration / stepTime;
                    const increment = target / steps;
                    
                    const updateCounter = setInterval(() => {
                        count += increment;
                        if (count >= target) {
                            el.innerText = target;
                            clearInterval(updateCounter);
                        } else {
                            el.innerText = Math.floor(count);
                        }
                    }, stepTime);
                    
                    counterObserver.unobserve(el);
                }
            });
        }, { threshold: 0.5 });
        
        counterNumbers.forEach(el => counterObserver.observe(el));
    }

    // ---------- TILT EFFECT ON CARDS ----------
    function initTiltCards() {
        const tiltCards = document.querySelectorAll('.episode-card');
        
        tiltCards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const rotateX = (y - centerY) / 25;
                const rotateY = (centerX - x) / 25;
                
                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
            });
        });
    }

    // ---------- PARTICLE CANVAS ----------
    function initParticles() {
        const canvas = document.getElementById('particle-canvas');
        if (!canvas) return;
        
        const ctx = canvas.getContext('2d');
        let width, height;
        let particles = [];
        
        function resizeCanvas() {
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.width = width;
            canvas.height = height;
            
            // Recreate particles on resize
            createParticles();
        }
        
        function createParticles() {
            particles = [];
            const particleCount = Math.min(50, Math.floor(width * height / 15000));
            
            for (let i = 0; i < particleCount; i++) {
                particles.push({
                    x: Math.random() * width,
                    y: Math.random() * height,
                    radius: Math.random() * 3 + 1,
                    speedY: Math.random() * 0.2 + 0.05,
                    speedX: (Math.random() - 0.5) * 0.1,
                    color: `rgba(230, 165, 126, ${Math.random() * 0.3})`
                });
            }
        }
        
        function animateParticles() {
            ctx.clearRect(0, 0, width, height);
            
            particles.forEach(p => {
                p.y += p.speedY;
                p.x += p.speedX;
                
                // Wrap around screen
                if (p.y > height) p.y = 0;
                if (p.x > width) p.x = 0;
                if (p.x < 0) p.x = width;
                
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
                ctx.fillStyle = p.color;
                ctx.fill();
            });
            
            requestAnimationFrame(animateParticles);
        }
        
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);
        animateParticles();
    }

    // ---------- LIGHTBOX ----------
    function initLightbox() {
        const lightbox = document.getElementById('lightbox');
        const lightboxImg = document.getElementById('lightboxImg');
        const closeBtn = document.getElementById('closeLightbox');
        
        // Make openLightbox function globally available
        window.openLightbox = function(imageSrc) {
            if (lightbox && lightboxImg) {
                lightboxImg.src = imageSrc;
                lightbox.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        };
        
        // Close lightbox function
        window.closeLightbox = function() {
            if (lightbox) {
                lightbox.classList.remove('active');
                document.body.style.overflow = '';
            }
        };
        
        if (closeBtn) {
            closeBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                closeLightbox();
            });
        }
        
        if (lightbox) {
            lightbox.addEventListener('click', (e) => {
                if (e.target === lightbox) {
                    closeLightbox();
                }
            });
        }
        
        // ESC key to close lightbox
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && lightbox && lightbox.classList.contains('active')) {
                closeLightbox();
            }
        });
    }

    // ---------- FORM SUBMISSION ----------
    window.submitForm = function() {
        const name = document.getElementById('name')?.value;
        const email = document.getElementById('email')?.value;
        const message = document.getElementById('message')?.value;
        
        if (!name || !email || !message) {
            alert('Please fill in all fields');
            return;
        }
        
        // Here you would typically send the form data to a server
        alert('Thank you for your message! Daniel will get back to you soon.');
        
        // Clear form
        document.getElementById('name').value = '';
        document.getElementById('email').value = '';
        document.getElementById('message').value = '';
    };

    // ---------- HERO PARALLAX ----------
    const hero = document.querySelector('.hero');
    if (hero) {
        window.addEventListener('scroll', () => {
            const offset = window.scrollY * 0.4;
            hero.style.backgroundPosition = `center ${offset}px`;
        });
    }
})();