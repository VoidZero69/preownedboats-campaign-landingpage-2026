// Register GSAP ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// Loader
window.addEventListener('load', () => {
    setTimeout(() => {
        document.querySelector('.loader').classList.add('hidden');
        initAnimations();
    }, 1500);
});

// Initialize all animations
function initAnimations() {
    // Hero animations
    animateHero();
    
    // Scroll animations
    animateOnScroll();
    
    // Stats counter
    animateStats();
    
    // Navbar scroll effect
    handleNavbarScroll();
    
    // Button interactions
    initButtonInteractions();
    
    // Timeline interactions
    initTimelineInteractions();
    
    // Smooth scroll
    initSmoothScroll();
    
    // Form handling
    initFormHandling();
    
    // Mobile menu
    initMobileMenu();
    
    // Country code dropdown
    initCountryCodeDropdown();
}

// Mobile Menu
function initMobileMenu() {
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    const navbar = document.querySelector('.navbar');
    
    if (!mobileMenuBtn || !navLinks) return;
    
    const closeMenu = () => {
        mobileMenuBtn.classList.remove('active');
        navLinks.classList.remove('active');
        navbar.classList.remove('menu-open');
        document.body.style.overflow = '';
    };
    
    const openMenu = () => {
        mobileMenuBtn.classList.add('active');
        navLinks.classList.add('active');
        navbar.classList.add('menu-open');
        document.body.style.overflow = 'hidden';
    };
    
    mobileMenuBtn.addEventListener('click', () => {
        if (navLinks.classList.contains('active')) {
            closeMenu();
        } else {
            openMenu();
        }
    });
    
    // Close menu when clicking on a link
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', closeMenu);
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!navbar.contains(e.target) && navLinks.classList.contains('active')) {
            closeMenu();
        }
    });
    
    // Close menu on resize to desktop
    window.addEventListener('resize', () => {
        if (window.innerWidth > 992 && navLinks.classList.contains('active')) {
            closeMenu();
        }
    });
    
    // Close menu on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navLinks.classList.contains('active')) {
            closeMenu();
        }
    });
}

// Hero Section Animations
function animateHero() {
    const tl = gsap.timeline();
    
    // Badge animation
    tl.from('.hero-badge', {
        opacity: 0,
        y: 30,
        duration: 0.8,
        ease: 'power3.out'
    });

    // Title words animation
    const words = document.querySelectorAll('.hero-title .word');
    words.forEach((word, index) => {
        tl.to(word, {
            opacity: 1,
            y: 0,
            duration: 0.5,
            ease: 'power3.out'
        }, `-=${index === 0 ? 0 : 0.3}`);
    });

    // Subtitle fade-in
    tl.to('.hero-subtitle', {
        opacity: 1,
        duration: 1,
        ease: 'power2.out'
    }, '-=0.3');

    // Form container animation
    tl.to('.hero-form-container', {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power3.out'
    }, '-=0.5');

    // Highlight pulse effect
    gsap.to('.hero-title .highlight', {
        textShadow: '0 0 30px rgba(222, 104, 38, 0.5)',
        duration: 1.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
    });
}

// Scroll-based animations
function animateOnScroll() {
    // Fade in elements
    gsap.utils.toArray('.fade-in').forEach(element => {
        gsap.fromTo(element, 
            { opacity: 0, y: 50 },
            {
                opacity: 1,
                y: 0,
                duration: 1,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: element,
                    start: 'top 85%',
                    toggleActions: 'play none none reverse'
                }
            }
        );
    });

    // Slide in from right
    gsap.utils.toArray('.slide-in-right').forEach(element => {
        gsap.fromTo(element,
            { opacity: 0, x: -80 },
            {
                opacity: 1,
                x: 0,
                duration: 1,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: element,
                    start: 'top 85%',
                    toggleActions: 'play none none reverse'
                }
            }
        );
    });

    // Slide in from left
    gsap.utils.toArray('.slide-in-left').forEach(element => {
        gsap.fromTo(element,
            { opacity: 0, x: 80 },
            {
                opacity: 1,
                x: 0,
                duration: 1,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: element,
                    start: 'top 85%',
                    toggleActions: 'play none none reverse'
                }
            }
        );
    });

    // Scale in elements
    gsap.utils.toArray('.scale-in').forEach(element => {
        gsap.fromTo(element,
            { opacity: 0, scale: 0.8 },
            {
                opacity: 1,
                scale: 1,
                duration: 0.8,
                ease: 'back.out(1.7)',
                scrollTrigger: {
                    trigger: element,
                    start: 'top 85%',
                    toggleActions: 'play none none reverse'
                }
            }
        );
    });

    // Parallax for value section background
    gsap.to('.value-bg', {
        yPercent: 30,
        ease: 'none',
        scrollTrigger: {
            trigger: '.value-section',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true
        }
    });

    // Feature cards stagger animation
    ScrollTrigger.batch('.feature-card', {
        onEnter: batch => gsap.to(batch, {
            opacity: 1,
            y: 0,
            stagger: 0.15,
            duration: 0.8,
            ease: 'power3.out'
        }),
        start: 'top 85%'
    });
}

// Stats counter animation
function animateStats() {
    const stats = document.querySelectorAll('.stat-number');
    
    stats.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-target'));
        
        ScrollTrigger.create({
            trigger: stat,
            start: 'top 85%',
            onEnter: () => {
                gsap.to(stat, {
                    innerText: target,
                    duration: 2,
                    snap: { innerText: 1 },
                    ease: 'power2.out'
                });
            },
            once: true
        });
    });
}

// Navbar scroll effect
function handleNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    
    ScrollTrigger.create({
        start: 'top -100',
        onUpdate: self => {
            if (self.progress > 0) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        }
    });
}

// Button micro-interactions
function initButtonInteractions() {
    document.querySelectorAll('.cta-btn, .hero-btn').forEach(btn => {
        btn.addEventListener('mouseenter', () => {
            gsap.to(btn, {
                scale: 1.05,
                duration: 0.3,
                ease: 'power2.out'
            });
        });
        
        btn.addEventListener('mouseleave', () => {
            gsap.to(btn, {
                scale: 1,
                duration: 0.3,
                ease: 'power2.out'
            });
        });
        
        btn.addEventListener('mousedown', () => {
            gsap.to(btn, {
                scale: 0.95,
                duration: 0.1
            });
        });
        
        btn.addEventListener('mouseup', () => {
            gsap.to(btn, {
                scale: 1.05,
                duration: 0.1
            });
        });
    });
}

// Timeline items hover effect
function initTimelineInteractions() {
    document.querySelectorAll('.timeline-item').forEach(item => {
        item.addEventListener('mouseenter', () => {
            gsap.to(item.querySelector('.timeline-content'), {
                scale: 1.05,
                boxShadow: '0 20px 60px rgba(0, 0, 0, 0.15)',
                duration: 0.3
            });
        });
        
        item.addEventListener('mouseleave', () => {
            gsap.to(item.querySelector('.timeline-content'), {
                scale: 1,
                boxShadow: '0 10px 40px rgba(0, 0, 0, 0.08)',
                duration: 0.3
            });
        });
    });
}

// Smooth scroll for navigation links
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                gsap.to(window, {
                    duration: 1,
                    scrollTo: { y: target, offsetY: 80 },
                    ease: 'power3.inOut'
                });
            }
        });
    });
}

// Form submission animation
function initFormHandling() {
    // SheetDB API URL
    const SHEETDB_API = 'https://sheetdb.io/api/v1/q2kwi49zbnd4z';
    
    // Handle boat type "other" option
    const boatTypeSelect = document.getElementById('hero-boat-type');
    const otherBoatInput = document.getElementById('hero-other-boat');
    if (boatTypeSelect && otherBoatInput) {
        boatTypeSelect.addEventListener('change', function() {
            if (this.value === 'آخر') {
                otherBoatInput.style.display = 'block';
                otherBoatInput.required = true;
            } else {
                otherBoatInput.style.display = 'none';
                otherBoatInput.required = false;
                otherBoatInput.value = '';
            }
        });
    }
    
    // Hero lead form submission
    const heroForm = document.getElementById('hero-form');
    if (heroForm) {
        heroForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const btn = heroForm.querySelector('button[type="submit"]');
            const originalContent = btn.innerHTML;
            
            // Get form data
            const name = document.getElementById('hero-name').value;
            const countryCode = document.getElementById('hero-country-code').value.replace('+', '');
            const phoneNumber = document.getElementById('hero-phone').value;
            
            // Validate phone number (minimum 8 digits)
            if (phoneNumber.length < 8) {
                alert('يرجى إدخال رقم هاتف صحيح (8 أرقام على الأقل)');
                document.getElementById('hero-phone').focus();
                return;
            }
            
            const phone = '(' + countryCode + ') ' + phoneNumber;
            const boatSize = document.getElementById('hero-size').value;
            const boatTypeSelectEl = document.getElementById('hero-boat-type');
            let boatType = boatTypeSelectEl.value;
            if (boatType === 'آخر') {
                boatType = document.getElementById('hero-other-boat').value;
            }
            const ownerTypeSelect = document.getElementById('hero-owner-type');
            const ownerType = ownerTypeSelect.value;
            
            // Show loading state
            btn.innerHTML = '<span class="loading-spinner"></span> جاري الإرسال...';
            btn.disabled = true;
            
            try {
                // Get current timestamp in Latin numbers
                const now = new Date();
                const timestamp = now.toLocaleDateString('en-GB') + ' ' + now.toLocaleTimeString('en-GB');
                
                const payload = {
                    data: [{
                        'date': timestamp,
                        'name': name,
                        'phone': phone,
                        'boat_size': boatSize,
                        'boat_type': boatType,
                        'owner_type': ownerType
                    }]
                };
                
                // Send to Google Sheets via SheetDB
                const response = await fetch(SHEETDB_API, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json'
                    },
                    body: JSON.stringify(payload)
                });
                
                if (response.ok) {
                    // Success animation
                    gsap.to(btn, {
                        scale: 0.9,
                        duration: 0.1,
                        onComplete: () => {
                            gsap.to(btn, {
                                scale: 1,
                                duration: 0.3,
                                ease: 'elastic.out(1, 0.3)'
                            });
                            
                            // Show success message
                            btn.innerHTML = '✓ تم الإرسال بنجاح';
                            btn.style.background = '#28a745';
                            btn.disabled = false;
                            
                            setTimeout(() => {
                                btn.innerHTML = originalContent;
                                btn.style.background = '';
                                heroForm.reset();
                            }, 3000);
                        }
                    });
                } else {
                    throw new Error('Failed to submit');
                }
            } catch (error) {
                console.error('Error:', error);
                btn.innerHTML = '✗ حدث خطأ، حاول مرة أخرى';
                btn.style.background = '#dc3545';
                btn.disabled = false;
                
                setTimeout(() => {
                    btn.innerHTML = originalContent;
                    btn.style.background = '';
                }, 3000);
            }
        });
    }
    
    // Contact form submission (if exists)
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = contactForm.querySelector('button[type="submit"]');
            
            gsap.to(btn, {
                scale: 0.9,
                duration: 0.1,
                onComplete: () => {
                    gsap.to(btn, {
                        scale: 1,
                        duration: 0.3,
                        ease: 'elastic.out(1, 0.3)'
                    });
                    
                    // Show success message
                    const originalContent = btn.innerHTML;
                    btn.innerHTML = '✓ تم الإرسال بنجاح';
                    btn.style.background = '#28a745';
                    
                    setTimeout(() => {
                        btn.innerHTML = originalContent;
                        btn.style.background = '';
                    }, 3000);
                }
            });
        });
    }
}

// Form input focus handlers
document.addEventListener('DOMContentLoaded', () => {
    const formInputs = document.querySelectorAll('.form-input, .form-select, .form-textarea, .contact-input, .contact-select, .contact-textarea');
    
    formInputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.style.borderColor = '#de6826';
        });
        
        input.addEventListener('blur', function() {
            this.style.borderColor = '';
        });
    });
});

// Country Code Dropdown with Search
function initCountryCodeDropdown() {
    const countryCodes = [
        { code: '+93', flag: '🇦🇫', name: 'Afghanistan' },
        { code: '+355', flag: '🇦🇱', name: 'Albania' },
        { code: '+213', flag: '🇩🇿', name: 'Algeria' },
        { code: '+376', flag: '🇦🇩', name: 'Andorra' },
        { code: '+244', flag: '🇦🇴', name: 'Angola' },
        { code: '+54', flag: '🇦🇷', name: 'Argentina' },
        { code: '+374', flag: '🇦🇲', name: 'Armenia' },
        { code: '+61', flag: '🇦🇺', name: 'Australia' },
        { code: '+43', flag: '🇦🇹', name: 'Austria' },
        { code: '+994', flag: '🇦🇿', name: 'Azerbaijan' },
        { code: '+973', flag: '🇧🇭', name: 'Bahrain' },
        { code: '+880', flag: '🇧🇩', name: 'Bangladesh' },
        { code: '+375', flag: '🇧🇾', name: 'Belarus' },
        { code: '+32', flag: '🇧🇪', name: 'Belgium' },
        { code: '+55', flag: '🇧🇷', name: 'Brazil' },
        { code: '+359', flag: '🇧🇬', name: 'Bulgaria' },
        { code: '+855', flag: '🇰🇭', name: 'Cambodia' },
        { code: '+237', flag: '🇨🇲', name: 'Cameroon' },
        { code: '+1', flag: '🇨🇦', name: 'Canada' },
        { code: '+56', flag: '🇨🇱', name: 'Chile' },
        { code: '+86', flag: '🇨🇳', name: 'China' },
        { code: '+57', flag: '🇨🇴', name: 'Colombia' },
        { code: '+385', flag: '🇭🇷', name: 'Croatia' },
        { code: '+357', flag: '🇨🇾', name: 'Cyprus' },
        { code: '+420', flag: '🇨🇿', name: 'Czech Republic' },
        { code: '+45', flag: '🇩🇰', name: 'Denmark' },
        { code: '+253', flag: '🇩🇯', name: 'Djibouti' },
        { code: '+20', flag: '🇪🇬', name: 'Egypt' },
        { code: '+372', flag: '🇪🇪', name: 'Estonia' },
        { code: '+251', flag: '🇪🇹', name: 'Ethiopia' },
        { code: '+358', flag: '🇫🇮', name: 'Finland' },
        { code: '+33', flag: '🇫🇷', name: 'France' },
        { code: '+995', flag: '🇬🇪', name: 'Georgia' },
        { code: '+49', flag: '🇩🇪', name: 'Germany' },
        { code: '+233', flag: '🇬🇭', name: 'Ghana' },
        { code: '+30', flag: '🇬🇷', name: 'Greece' },
        { code: '+852', flag: '🇭🇰', name: 'Hong Kong' },
        { code: '+36', flag: '🇭🇺', name: 'Hungary' },
        { code: '+354', flag: '🇮🇸', name: 'Iceland' },
        { code: '+91', flag: '🇮🇳', name: 'India' },
        { code: '+62', flag: '🇮🇩', name: 'Indonesia' },
        { code: '+98', flag: '🇮🇷', name: 'Iran' },
        { code: '+964', flag: '🇮🇶', name: 'Iraq' },
        { code: '+353', flag: '🇮🇪', name: 'Ireland' },
        { code: '+39', flag: '🇮🇹', name: 'Italy' },
        { code: '+81', flag: '🇯🇵', name: 'Japan' },
        { code: '+962', flag: '🇯🇴', name: 'Jordan' },
        { code: '+7', flag: '🇰🇿', name: 'Kazakhstan' },
        { code: '+254', flag: '🇰🇪', name: 'Kenya' },
        { code: '+965', flag: '🇰🇼', name: 'Kuwait' },
        { code: '+996', flag: '🇰🇬', name: 'Kyrgyzstan' },
        { code: '+371', flag: '🇱🇻', name: 'Latvia' },
        { code: '+961', flag: '🇱🇧', name: 'Lebanon' },
        { code: '+218', flag: '🇱🇾', name: 'Libya' },
        { code: '+370', flag: '🇱🇹', name: 'Lithuania' },
        { code: '+352', flag: '🇱🇺', name: 'Luxembourg' },
        { code: '+60', flag: '🇲🇾', name: 'Malaysia' },
        { code: '+960', flag: '🇲🇻', name: 'Maldives' },
        { code: '+356', flag: '🇲🇹', name: 'Malta' },
        { code: '+222', flag: '🇲🇷', name: 'Mauritania' },
        { code: '+230', flag: '🇲🇺', name: 'Mauritius' },
        { code: '+52', flag: '🇲🇽', name: 'Mexico' },
        { code: '+377', flag: '🇲🇨', name: 'Monaco' },
        { code: '+212', flag: '🇲🇦', name: 'Morocco' },
        { code: '+31', flag: '🇳🇱', name: 'Netherlands' },
        { code: '+64', flag: '🇳🇿', name: 'New Zealand' },
        { code: '+234', flag: '🇳🇬', name: 'Nigeria' },
        { code: '+47', flag: '🇳🇴', name: 'Norway' },
        { code: '+968', flag: '🇴🇲', name: 'Oman' },
        { code: '+92', flag: '🇵🇰', name: 'Pakistan' },
        { code: '+970', flag: '🇵🇸', name: 'Palestine' },
        { code: '+507', flag: '🇵🇦', name: 'Panama' },
        { code: '+51', flag: '🇵🇪', name: 'Peru' },
        { code: '+63', flag: '🇵🇭', name: 'Philippines' },
        { code: '+48', flag: '🇵🇱', name: 'Poland' },
        { code: '+351', flag: '🇵🇹', name: 'Portugal' },
        { code: '+974', flag: '🇶🇦', name: 'Qatar' },
        { code: '+40', flag: '🇷🇴', name: 'Romania' },
        { code: '+7', flag: '🇷🇺', name: 'Russia' },
        { code: '+966', flag: '🇸🇦', name: 'Saudi Arabia' },
        { code: '+221', flag: '🇸🇳', name: 'Senegal' },
        { code: '+381', flag: '🇷🇸', name: 'Serbia' },
        { code: '+65', flag: '🇸🇬', name: 'Singapore' },
        { code: '+421', flag: '🇸🇰', name: 'Slovakia' },
        { code: '+386', flag: '🇸🇮', name: 'Slovenia' },
        { code: '+252', flag: '🇸🇴', name: 'Somalia' },
        { code: '+27', flag: '🇿🇦', name: 'South Africa' },
        { code: '+82', flag: '🇰🇷', name: 'South Korea' },
        { code: '+34', flag: '🇪🇸', name: 'Spain' },
        { code: '+94', flag: '🇱🇰', name: 'Sri Lanka' },
        { code: '+249', flag: '🇸🇩', name: 'Sudan' },
        { code: '+46', flag: '🇸🇪', name: 'Sweden' },
        { code: '+41', flag: '🇨🇭', name: 'Switzerland' },
        { code: '+963', flag: '🇸🇾', name: 'Syria' },
        { code: '+886', flag: '🇹🇼', name: 'Taiwan' },
        { code: '+66', flag: '🇹🇭', name: 'Thailand' },
        { code: '+216', flag: '🇹🇳', name: 'Tunisia' },
        { code: '+90', flag: '🇹🇷', name: 'Turkey' },
        { code: '+256', flag: '🇺🇬', name: 'Uganda' },
        { code: '+380', flag: '🇺🇦', name: 'Ukraine' },
        { code: '+971', flag: '🇦🇪', name: 'UAE' },
        { code: '+44', flag: '🇬🇧', name: 'United Kingdom' },
        { code: '+1', flag: '🇺🇸', name: 'USA' },
        { code: '+598', flag: '🇺🇾', name: 'Uruguay' },
        { code: '+998', flag: '🇺🇿', name: 'Uzbekistan' },
        { code: '+58', flag: '🇻🇪', name: 'Venezuela' },
        { code: '+84', flag: '🇻🇳', name: 'Vietnam' },
        { code: '+967', flag: '🇾🇪', name: 'Yemen' },
        { code: '+260', flag: '🇿🇲', name: 'Zambia' },
        { code: '+263', flag: '🇿🇼', name: 'Zimbabwe' }
    ];

    const dropdown = document.getElementById('country-code-dropdown');
    const input = document.getElementById('hero-country-code-input');
    const hiddenInput = document.getElementById('hero-country-code');
    const list = document.getElementById('country-code-list');
    const searchInput = document.getElementById('country-search');
    const optionsContainer = document.getElementById('country-options');

    if (!dropdown || !input || !list || !searchInput || !optionsContainer) return;

    // Render country options
    function renderOptions(filter = '') {
        const filtered = countryCodes.filter(country => 
            country.code.includes(filter) || 
            country.name.toLowerCase().includes(filter.toLowerCase())
        );
        
        optionsContainer.innerHTML = filtered.map(country => `
            <div class="country-option ${country.code === hiddenInput.value ? 'selected' : ''}" 
                 data-code="${country.code}" 
                 data-flag="${country.flag}"
                 data-name="${country.name}">
                ${country.flag} ${country.code} <span style="color: #666; font-size: 0.85rem; margin-left: 5px;">${country.name}</span>
            </div>
        `).join('');

        // Add click handlers to options
        optionsContainer.querySelectorAll('.country-option').forEach(option => {
            option.addEventListener('click', () => {
                const code = option.dataset.code;
                const flag = option.dataset.flag;
                input.value = `${flag} ${code}`;
                hiddenInput.value = code;
                list.classList.remove('active');
                searchInput.value = '';
                renderOptions();
            });
        });
    }

    // Initial render
    renderOptions();

    // Toggle dropdown
    input.addEventListener('click', (e) => {
        e.stopPropagation();
        list.classList.toggle('active');
        if (list.classList.contains('active')) {
            setTimeout(() => searchInput.focus(), 100);
        }
    });

    // Search functionality
    searchInput.addEventListener('input', (e) => {
        renderOptions(e.target.value);
    });

    // Prevent closing when clicking inside list
    list.addEventListener('click', (e) => {
        e.stopPropagation();
    });

    // Close dropdown when clicking outside
    document.addEventListener('click', () => {
        list.classList.remove('active');
        searchInput.value = '';
        renderOptions();
    });

    // Close on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            list.classList.remove('active');
            searchInput.value = '';
            renderOptions();
        }
    });
}