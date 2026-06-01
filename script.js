document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       1. STICKY HEADER SCROLL EFFECT
       ========================================================================== */
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    /* ==========================================================================
       2. MOBILE MENU DRAWER TOGGLE
       ========================================================================== */
    const menuToggle = document.getElementById('menu-toggle');
    const headerElement = document.querySelector('.main-header');
    const navLinks = document.querySelectorAll('.nav-link');

    menuToggle.addEventListener('click', () => {
        headerElement.classList.toggle('menu-open');
    });

    // Close mobile menu drawer when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            headerElement.classList.remove('menu-open');
        });
    });

    /* ==========================================================================
       3. NAVIGATION LINKS ACTIVE STATE ON SCROLL
       ========================================================================== */
    const sections = document.querySelectorAll('section, .credentials-strip');
    const scrollOffset = 100; // Offset for sticky navbar height

    function handleActiveNavigation() {
        let currentSectionId = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - scrollOffset;
            const sectionHeight = section.offsetHeight;
            
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', handleActiveNavigation);

    /* ==========================================================================
       4. ANIMATED STATS COUNTER
       ========================================================================== */
    const counterElements = document.querySelectorAll('.counter-number');
    const statsSection = document.getElementById('impact');
    let hasCounted = false;

    function countUp(element) {
        const target = parseInt(element.getAttribute('data-target'), 10);
        const duration = 2000; // Animation duration in milliseconds
        const frameRate = 1000 / 60; // 60 FPS
        const totalFrames = Math.round(duration / frameRate);
        let frame = 0;

        const timer = setInterval(() => {
            frame++;
            // Ease-out-quad calculation
            const progress = frame / totalFrames;
            const easeProgress = progress * (2 - progress);
            const currentValue = Math.round(easeProgress * target);
            
            // Format numbers with commas (e.g. 20,000)
            element.textContent = currentValue.toLocaleString('en-US');

            if (frame === totalFrames) {
                element.textContent = target.toLocaleString('en-US');
                clearInterval(timer);
            }
        }, frameRate);
    }

    // Trigger counter when impact section enters viewport
    const countObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !hasCounted) {
                hasCounted = true;
                counterElements.forEach(counter => countUp(counter));
                countObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    if (statsSection) {
        countObserver.observe(statsSection);
    }

    /* ==========================================================================
       5. FILTERABLE GALLERY
       ========================================================================== */
    const filterButtons = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from other buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            galleryItems.forEach(item => {
                const category = item.getAttribute('data-category');
                
                // Animate filter change
                item.style.transform = 'scale(0.8)';
                item.style.opacity = '0';
                
                setTimeout(() => {
                    if (filterValue === 'all' || category === filterValue) {
                        item.classList.remove('hidden');
                        setTimeout(() => {
                            item.style.transform = 'scale(1)';
                            item.style.opacity = '1';
                        }, 50);
                    } else {
                        item.classList.add('hidden');
                    }
                }, 200);
            });
        });
    });

    /* ==========================================================================
       6. GALLERY LIGHTBOX MODAL
       ========================================================================== */
    const lightboxModal = document.getElementById('lightbox-modal');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const lightboxClose = document.getElementById('lightbox-close');
    const galleryImages = document.querySelectorAll('.gallery-item');

    galleryImages.forEach(item => {
        item.addEventListener('click', () => {
            const imgElement = item.querySelector('img');
            const imgPath = imgElement.getAttribute('src');
            const imgAlt = imgElement.getAttribute('alt');

            lightboxImg.setAttribute('src', imgPath);
            lightboxCaption.textContent = imgAlt;
            lightboxModal.style.display = 'flex';
            document.body.style.overflow = 'hidden'; // Lock background scroll
        });
    });

    // Close lightbox functions
    function closeLightbox() {
        lightboxModal.style.display = 'none';
        document.body.style.overflow = 'auto'; // Unlock background scroll
        lightboxImg.setAttribute('src', ''); // Clear source
    }

    lightboxClose.addEventListener('click', closeLightbox);

    // Close lightbox on clicking backdrop
    lightboxModal.addEventListener('click', (e) => {
        if (e.target === lightboxModal) {
            closeLightbox();
        }
    });

    // Close on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightboxModal.style.display === 'flex') {
            closeLightbox();
        }
    });

    /* ==========================================================================
       7. BUTTON VISUAL FEEDBACK (SMOOTH TRANSITIONS)
       ========================================================================== */
    const externalLinks = document.querySelectorAll('a[target="_blank"]');
    externalLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            // Visual pulse feedback on action buttons just before opening target channel
            link.style.transform = 'scale(0.96)';
            setTimeout(() => {
                link.style.transform = '';
            }, 150);
        });
    });
});
