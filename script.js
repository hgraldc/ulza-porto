document.addEventListener('DOMContentLoaded', () => {
    // Custom Cursor Logic
    const cursor = document.getElementById('cursor');
    const lightbox = document.getElementById('project-modal');
    const pointerQuery = matchMedia('(pointer:fine)');
    
    const updateCursor = (e) => {
        lightbox.classList.toggle('has-custom-cursor', e.matches);
        if (e.matches) {
            cursor.style.display = 'block';
            document.body.style.cursor = 'none';
        } else {
            cursor.style.display = 'none';
            document.body.style.cursor = 'auto';
        }
    };

    // Initial check
    updateCursor(pointerQuery);
    // Listen for dynamic changes (e.g., toggling DevTools or detaching a tablet keyboard)
    pointerQuery.addEventListener('change', updateCursor);

    let lastTrailTime = 0;
    
    function createHeartTrail(x, y) {
        const heart = document.createElement('span');
        heart.className = 'cursor-trail-heart';
        heart.textContent = '♥\uFE0E';
        heart.setAttribute('aria-hidden', 'true');
        heart.style.left = x + 'px';
        heart.style.top = y + 'px';
        
        // Minor randomization for organic feeling
        const offsetX = (Math.random() - 0.5) * 15;
        heart.style.marginLeft = offsetX + 'px';
        
        // Check if dynamically over a pink background
        const overElement = document.elementFromPoint(x, y);
        if (overElement && overElement.closest('.contact-box, .btn-tertiary')) {
            heart.style.color = '#ffffff';
            heart.style.opacity = '0.8';
        }
        
        const trailContainer = lightbox.open ? lightbox : document.body;
        trailContainer.appendChild(heart);

        // Remove element after animation completes
        setTimeout(() => {
            heart.remove();
        }, 800);
    }

    document.addEventListener('mousemove', e => {
        if (pointerQuery.matches) {
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
            
            const now = Date.now();
            if (now - lastTrailTime > 35) { // Increased frequency
                createHeartTrail(e.clientX, e.clientY);
                lastTrailTime = now;
            }
        }
    });

    // Touch support for mobile scrolling
    document.addEventListener('touchmove', e => {
        const now = Date.now();
        if (now - lastTrailTime > 35) { // Increased frequency
            const touch = e.touches[0];
            createHeartTrail(touch.clientX, touch.clientY);
            lastTrailTime = now;
        }
    }, { passive: true });

    const interactiveElements = document.querySelectorAll('a, button, input, textarea, .portfolio-card');
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
        el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
    });

    const pinkElements = document.querySelectorAll('.contact-box, .btn-tertiary');
    pinkElements.forEach(el => {
        el.addEventListener('mouseenter', () => cursor.classList.add('on-pink'));
        el.addEventListener('mouseleave', () => cursor.classList.remove('on-pink'));
    });

    // Header scroll effect
    const nav = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });

    // Active Nav Link ScrollSpy
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links .nav-link');

    const observerOptions = {
        root: null,
        rootMargin: '-30% 0px -70% 0px',
        threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => link.classList.remove('active'));
                
                const activeLink = document.querySelector(`.nav-links .nav-link[href="#${id}"]`);
                if (activeLink) {
                    activeLink.classList.add('active');
                }
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        observer.observe(section);
    });

    // Click handler for instant visual update
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
            
            // Close mobile menu when a link is clicked
            const navLinksContainer = document.getElementById('navLinks');
            const mobileBtnIcon = document.querySelector('#mobileMenuBtn i');
            if (navLinksContainer.classList.contains('show')) {
                navLinksContainer.classList.remove('show');
                if (mobileBtnIcon) {
                    mobileBtnIcon.style.transform = 'rotate(-90deg) scale(0.5)';
                    mobileBtnIcon.style.opacity = '0';
                    setTimeout(() => {
                        mobileBtnIcon.className = 'bi bi-list fs-1';
                        mobileBtnIcon.style.transform = 'rotate(0deg) scale(1)';
                        mobileBtnIcon.style.opacity = '1';
                    }, 150);
                }
            }
        });
    });

    // Mobile Menu Toggle
    const mobileBtn = document.getElementById('mobileMenuBtn');
    const navLinksContainer = document.getElementById('navLinks');
    if (mobileBtn && navLinksContainer) {
        mobileBtn.addEventListener('click', () => {
            const isShowing = navLinksContainer.classList.toggle('show');
            const icon = mobileBtn.querySelector('i');
            if (icon) {
                icon.style.transform = 'rotate(90deg) scale(0.5)';
                icon.style.opacity = '0';
                
                setTimeout(() => {
                    if (isShowing) {
                        icon.className = 'bi bi-x fs-1';
                    } else {
                        icon.className = 'bi bi-list fs-1';
                    }
                    icon.style.transform = 'rotate(0deg) scale(1)';
                    icon.style.opacity = '1';
                }, 150);
            }
        });
    }

    // Scroll Reveal Animation
    const revealElements = document.querySelectorAll('.reveal-on-scroll');
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target); // Trigger only once per load
            }
        });
    }, {
        root: null,
        rootMargin: '0px 0px -15% 0px', // Trigger slightly before the element fully appears
        threshold: 0
    });

    revealElements.forEach(el => revealObserver.observe(el));

    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxClose = document.getElementById('modal-close');
    const galleryImages = document.querySelectorAll('.card-img img, .results-grid-3 img, .results-grid-2 img');

    galleryImages.forEach(img => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'gallery-trigger';
        button.setAttribute('aria-label', `Perbesar gambar: ${img.alt}`);
        button.setAttribute('aria-haspopup', 'dialog');
        img.before(button);
        button.append(img);

        button.addEventListener('click', () => {
            lightboxImg.src = img.currentSrc || img.src;
            lightboxImg.alt = img.alt;
            lightbox.showModal();
            lightbox.appendChild(cursor);
        });
    });

    lightboxClose.addEventListener('click', () => lightbox.close());
    lightbox.addEventListener('click', event => {
        if (event.target === lightbox) lightbox.close();
    });
    lightbox.addEventListener('close', () => {
        if (lightbox.open) return;

        document.body.prepend(cursor);
        cursor.classList.remove('hover', 'on-pink');
        lightbox.querySelectorAll('.cursor-trail-heart').forEach(heart => heart.remove());
    });
});

