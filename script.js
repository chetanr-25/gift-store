document.addEventListener('DOMContentLoaded', () => {
    /* ==============================================
       1. Sticky Navbar & Mobile Menu
       ============================================== */
    const navbar = document.getElementById('navbar');
    const hamburger = document.querySelector('.hamburger-menu');
    const mobileMenu = document.querySelector('.mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-menu a');

    // Scroll effect for navbar
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile menu toggle
    const toggleMenu = () => {
        hamburger.classList.toggle('active');
        mobileMenu.classList.toggle('open');
        
        const isExpanded = hamburger.getAttribute('aria-expanded') === 'true';
        hamburger.setAttribute('aria-expanded', !isExpanded);
        mobileMenu.setAttribute('aria-hidden', isExpanded);
    };

    hamburger.addEventListener('click', toggleMenu);

    // Close mobile menu when a link is clicked
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (mobileMenu.classList.contains('open')) {
                toggleMenu();
            }
        });
    });

    /* ==============================================
       2. Scroll Animations (IntersectionObserver)
       ============================================== */
    const animElements = document.querySelectorAll('.fade-in-up');

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15 // Trigger when 15% visible
    };

    const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Animate only once
            }
        });
    }, observerOptions);

    // Initial Trigger for elements already in view, and observe the rest
    animElements.forEach(el => {
        scrollObserver.observe(el);
    });

    // Make hero animate immediately
    const heroContent = document.querySelector('.hero-content.fade-in-up');
    if (heroContent) {
        setTimeout(() => {
            heroContent.classList.add('visible');
        }, 100);
    }

    /* ==============================================
       3. Testimonial Carousel
       ============================================== */
    const track = document.getElementById('testimonial-track');
    if (track) {
        const dots = document.querySelectorAll('.dot');
        let currentIndex = 0;
        const slideCount = dots.length;
        let carouselInterval;

        const goToSlide = (index) => {
            track.style.transform = `translateX(-${index * 100}%)`;
            dots.forEach(dot => dot.classList.remove('active'));
            dots[index].classList.add('active');
            currentIndex = index;
        };

        const nextSlide = () => {
            let nextIndex = (currentIndex + 1) % slideCount;
            goToSlide(nextIndex);
        };

        const startCarousel = () => {
            carouselInterval = setInterval(nextSlide, 4000);
        };

        const stopCarousel = () => {
            clearInterval(carouselInterval);
        };

        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                goToSlide(index);
                stopCarousel();
                startCarousel(); // reset timer
            });
        });

        const carouselContainer = document.querySelector('.testimonial-carousel');
        if (carouselContainer) {
            carouselContainer.addEventListener('mouseenter', stopCarousel);
            carouselContainer.addEventListener('mouseleave', startCarousel);
            startCarousel(); // Start initially
        }
    }

    /* ==============================================
       4. Stat Counters Animation
       ============================================== */
    const stats = document.querySelectorAll('.stat-number');
    let counted = false;

    const statObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !counted) {
                stats.forEach(stat => {
                    const target = +stat.getAttribute('data-target');
                    const duration = 2000; // ms
                    const increment = target / (duration / 16); // 60fps
                    let current = 0;

                    const updateCounter = () => {
                        current += increment;
                        if (current < target) {
                            stat.innerText = Math.ceil(current) + (target === 5000 || target === 200 ? '+' : '');
                            requestAnimationFrame(updateCounter);
                        } else {
                            stat.innerText = target + (target === 5000 || target === 200 ? '+' : '');
                        }
                    };
                    updateCounter();
                });
                counted = true;
                observer.disconnect();
            }
        });
    }, { threshold: 0.5 });
    
    const statsRowElement = document.querySelector('.stats-row');
    if (statsRowElement) {
        statObserver.observe(statsRowElement);
    }
});
