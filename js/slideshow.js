// Slideshow functionality
let currentSection = 0;
const sections = document.querySelectorAll('.section');
const indicators = document.querySelectorAll('.section-indicator');
let isScrolling = false;
let touchStartY = 0;
let touchEndY = 0;
let autoSlideTimer = null;
const AUTO_SLIDE_DELAY = 5000; // 5 seconds per section

// Initialize
function init() {
    // Show first section
    showSection(0);
    
    // Start auto slideshow
    startAutoSlideshow();
    
    // Desktop: Mouse wheel event (optional, can be disabled)
    if (window.innerWidth >= 1024) {
        window.addEventListener('wheel', handleWheel, { passive: false });
    }
    
    // Touch events for mobile/tablet
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchend', handleTouchEnd, { passive: true });
    
    // Keyboard navigation
    window.addEventListener('keydown', handleKeyboard);
    
    // Indicator click events
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => {
            stopAutoSlideshow();
            goToSection(index);
            startAutoSlideshow(); // Restart auto slideshow
        });
    });
    
    // Mobile menu toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
    }
    
    // Handle window resize
    window.addEventListener('resize', handleResize);
    
    // Pause auto slideshow when user interacts
    document.addEventListener('mousedown', () => {
        stopAutoSlideshow();
    });
    
    document.addEventListener('mouseup', () => {
        startAutoSlideshow();
    });
}

// Auto slideshow
function startAutoSlideshow() {
    stopAutoSlideshow(); // Clear any existing timer
    autoSlideTimer = setInterval(() => {
        if (currentSection < sections.length - 1) {
            nextSection();
        } else {
            goToSection(0); // Loop back to first section
        }
    }, AUTO_SLIDE_DELAY);
}

function stopAutoSlideshow() {
    if (autoSlideTimer) {
        clearInterval(autoSlideTimer);
        autoSlideTimer = null;
    }
}

// Handle wheel scrolling (Desktop)
function handleWheel(e) {
    if (isScrolling) return;
    
    e.preventDefault();
    stopAutoSlideshow();
    
    if (e.deltaY > 0) {
        // Scroll down
        nextSection();
    } else {
        // Scroll up
        prevSection();
    }
    
    // Restart auto slideshow after interaction
    setTimeout(() => {
        startAutoSlideshow();
    }, 1000);
}

// Handle touch start
function handleTouchStart(e) {
    touchStartY = e.touches[0].clientY;
    stopAutoSlideshow();
}

// Handle touch end
function handleTouchEnd(e) {
    touchEndY = e.changedTouches[0].clientY;
    handleSwipe();
    // Restart auto slideshow after interaction
    setTimeout(() => {
        startAutoSlideshow();
    }, 1000);
}

// Handle swipe gesture
function handleSwipe() {
    if (isScrolling) return;
    
    const swipeThreshold = 50;
    const diff = touchStartY - touchEndY;
    
    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            // Swipe up
            nextSection();
        } else {
            // Swipe down
            prevSection();
        }
    }
}

// Handle keyboard navigation
function handleKeyboard(e) {
    if (isScrolling) return;
    
    stopAutoSlideshow();
    
    if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        e.preventDefault();
        nextSection();
    } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault();
        prevSection();
    } else if (e.key === 'Home') {
        e.preventDefault();
        goToSection(0);
    } else if (e.key === 'End') {
        e.preventDefault();
        goToSection(sections.length - 1);
    }
    
    // Restart auto slideshow after interaction
    setTimeout(() => {
        startAutoSlideshow();
    }, 1000);
}

// Next section
function nextSection() {
    if (currentSection < sections.length - 1) {
        goToSection(currentSection + 1);
    }
}

// Previous section
function prevSection() {
    if (currentSection > 0) {
        goToSection(currentSection - 1);
    }
}

// Go to specific section
function goToSection(index) {
    if (index === currentSection || isScrolling) return;
    
    isScrolling = true;
    currentSection = index;
    showSection(index);
    
    // Reset scrolling lock after animation
    setTimeout(() => {
        isScrolling = false;
    }, 800);
}

// Show section
function showSection(index) {
    // Update sections
            sections.forEach((section, i) => {
                if (i === index) {
                    section.style.visibility = 'visible';
                    section.style.opacity = '0';
                    section.classList.add('active');
                    
                    section.offsetHeight;
                    
                    setTimeout(() => {
                        section.style.opacity = '1';
                    }, 10);
                } else {
                    section.style.opacity = '0';
                    setTimeout(() => {
                        section.classList.remove('active');
                        section.style.visibility = 'hidden';
                    }, 600);
                }
            });
    
    // Update indicators
    indicators.forEach((indicator, i) => {
        if (i === index) {
            indicator.classList.add('active');
        } else {
            indicator.classList.remove('active');
        }
    });
    
    // Update URL hash (optional)
    const sectionNames = ['hero', 'tentang', 'layanan', 'portfolio', 'proses', 'testimoni', 'kontak'];
    if (sectionNames[index]) {
        history.replaceState(null, null, '#' + sectionNames[index]);
    }
}

// Handle window resize
function handleResize() {
    // Re-enable/disable wheel event based on screen size
    if (window.innerWidth >= 1024) {
        window.addEventListener('wheel', handleWheel, { passive: false });
    } else {
        window.removeEventListener('wheel', handleWheel);
    }
}

// Check URL hash on load
function checkHash() {
    const hash = window.location.hash.substring(1);
    const sectionNames = ['hero', 'tentang', 'layanan', 'portfolio', 'proses', 'testimoni', 'kontak'];
    const index = sectionNames.indexOf(hash);
    
    if (index !== -1) {
        stopAutoSlideshow();
        goToSection(index);
        startAutoSlideshow();
    }
}

// Initialize on DOM ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        init();
        checkHash();
    });
} else {
    init();
    checkHash();
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            const sectionNames = ['#hero', '#tentang', '#layanan', '#portfolio', '#proses', '#testimoni', '#kontak'];
            const index = sectionNames.indexOf(href);
            if (index !== -1) {
                stopAutoSlideshow();
                goToSection(index);
                startAutoSlideshow();
            }
        }
    });
});

// Lazy loading images
document.addEventListener('DOMContentLoaded', function() {
    const images = document.querySelectorAll('img[src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.src; // This will trigger the load if not already loaded
                observer.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
});

// Add active class to current nav link
function updateActiveNavLink() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-link').forEach(link => {
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

updateActiveNavLink();