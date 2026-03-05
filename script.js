document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileMenuBtn && navLinks) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = mobileMenuBtn.querySelector('i');
            if(icon) {
                if(navLinks.classList.contains('active')) {
                    icon.classList.remove('fa-bars');
                    icon.classList.add('fa-times');
                } else {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            }
        });
    }

    // Scroll Animation Observer
    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

        animatedElements.forEach(el => observer.observe(el));
    } else {
        // Fallback for older browsers
        animatedElements.forEach(el => el.classList.add('visible'));
    }

    // Discount Popup (triggered after 3 seconds on homepage)
    const discountPopup = document.getElementById('discount-popup');
    const closePopupBtn = document.querySelectorAll('.modal-close');
    
    if (discountPopup) {
        // Only show if not previously closed
        if (!localStorage.getItem('discountClosed')) {
            setTimeout(() => {
                discountPopup.classList.add('active');
            }, 3000);
        }

        closePopupBtn.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const modal = e.target.closest('.modal-overlay');
                if(modal) {
                    modal.classList.remove('active');
                    localStorage.setItem('discountClosed', 'true');
                }
            });
        });

        // Close on clicking outside
        discountPopup.addEventListener('click', (e) => {
            if (e.target === discountPopup) {
                discountPopup.classList.remove('active');
                localStorage.setItem('discountClosed', 'true');
            }
        });
    }

    // Product Image Zoom
    const productImages = document.querySelectorAll('.product-image-main');
    
    productImages.forEach(img => {
        img.addEventListener('mousemove', function(e) {
            const width = img.offsetWidth;
            const height = img.offsetHeight;
            const mouseX = e.offsetX;
            const mouseY = e.offsetY;
            
            const backgroundX = (mouseX / width * 100);
            const backgroundY = (mouseY / height * 100);
            
            img.style.backgroundPosition = `${backgroundX}% ${backgroundY}%`;
        });
        
        img.addEventListener('mouseleave', function() {
            img.style.backgroundPosition = 'center center';
        });
    });

    // Thumbnail Gallery
    const thumbnails = document.querySelectorAll('.thumbnail-img');
    const mainImage = document.querySelector('.product-image-main');
    
    if (thumbnails.length > 0 && mainImage) {
        thumbnails.forEach(thumb => {
            thumb.addEventListener('click', () => {
                // Remove active class from all
                thumbnails.forEach(t => t.classList.remove('active'));
                // Add to clicked
                thumb.classList.add('active');
                
                // Update main image (assuming bg image for zoom capability)
                const newImgUrl = thumb.getAttribute('src');
                mainImage.style.backgroundImage = `url('${newImgUrl}')`;
            });
        });
    }
});
