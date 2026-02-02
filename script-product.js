// ==================== STATE MANAGEMENT ====================
const state = {
    quantity: 1,
    selectedSize: 'medium',
   
    basePrice: 5.99,
    prices: {
        small: 4.99,
        medium: 5.99,
        large: 6.99
    },
    extras: {
        'extra-cheese': 0.50,
        'bacon': 1.00,
        'avocado': 0.75
    }
};

// ==================== DOM ELEMENTS ====================
const elements = {
    backBtn: document.querySelector('.back-btn'),
    favoriteBtn: document.querySelector('.favorite-btn'),
    productImg: document.querySelector('.product-img'),
    indicators: document.querySelectorAll('.indicator'),
    sizeButtons: document.querySelectorAll('.size-btn'),
    customCheckboxes: document.querySelectorAll('.custom-checkbox'),
    minusBtn: document.querySelector('.qty-btn.minus'),
    plusBtn: document.querySelector('.qty-btn.plus'),
    qtyDisplay: document.querySelector('.qty-display'),
    totalPrice: document.querySelector('.total-price'),
    addToCartBtn: document.querySelector('.add-to-cart-btn')
};

// ==================== CONSTANTS ====================
const MIN_QTY = 1;
const MAX_QTY = 99;

// ==================== UTILITY FUNCTIONS ====================
const formatPrice = (price) => `$${price.toFixed(2)}`;

const animateElement = (element, animation) => {
    element.style.animation = 'none';
    element.offsetHeight; // Trigger reflow
    element.style.animation = animation;
};

const hapticFeedback = () => {
    if (navigator.vibrate) {
        navigator.vibrate(10);
    }
};

// ==================== PRICE CALCULATION ====================
const calculateTotal = () => {
    let total = state.prices[state.selectedSize];

    

    // Multiply by quantity
    total *= state.quantity;

    return total;
};

const updatePriceDisplay = () => {
    const total = calculateTotal();
    const priceElement = elements.totalPrice;

    // Animate price change
    priceElement.style.transform = 'scale(1.1)';
    priceElement.style.color = 'var(--orange-primary)';

    setTimeout(() => {
        priceElement.textContent = formatPrice(total);
        priceElement.style.transform = 'scale(1)';
        setTimeout(() => {
            priceElement.style.color = '';
        }, 200);
    }, 150);
};

// ==================== BACK BUTTON ====================
elements.backBtn.addEventListener('click', () => {
    hapticFeedback();

    // Animate out
    gsap.to('body > *:not(.product-header)', {
        opacity: 0,
        y: 20,
        duration: 0.3,
        stagger: 0.05
    });

    gsap.to('.product-header', {
        opacity: 0,
        y: -20,
        duration: 0.3,
        onComplete: () => {
            window.location.href = 'index.html';
        }
    });
});

// ==================== FAVORITE BUTTON ====================
let isFavorite = false;

elements.favoriteBtn.addEventListener('click', () => {
    isFavorite = !isFavorite;
    hapticFeedback();

    elements.favoriteBtn.classList.toggle('active', isFavorite);

    // Create heart particles animation
    if (isFavorite) {
        createHeartParticles(elements.favoriteBtn);
    }
});

const createHeartParticles = (button) => {
    const rect = button.getBoundingClientRect();
    const particles = 6;

    for (let i = 0; i < particles; i++) {
        const particle = document.createElement('div');
        particle.innerHTML = 'â¤ï¸';
        particle.style.cssText = `
            position: fixed;
            left: ${rect.left + rect.width / 2}px;
            top: ${rect.top + rect.height / 2}px;
            font-size: 12px;
            pointer-events: none;
            z-index: 1000;
        `;
        document.body.appendChild(particle);

        const angle = (360 / particles) * i;
        const tx = Math.cos(angle * Math.PI / 180) * 50;
        const ty = Math.sin(angle * Math.PI / 180) * 50;

        gsap.to(particle, {
            x: tx,
            y: ty,
            opacity: 0,
            duration: 0.8,
            ease: 'power2.out',
            onComplete: () => particle.remove()
        });
    }
};

// ==================== IMAGE INDICATORS ====================
let currentImageIndex = 0;

elements.indicators.forEach((indicator, index) => {
    indicator.addEventListener('click', () => {
        currentImageIndex = index;
        updateActiveIndicator();

        // Simulate image change with animation
        gsap.fromTo(elements.productImg,
            {
                opacity: 0,
                scale: 0.9,
                rotation: -5
            },
            {
                opacity: 1,
                scale: 1,
                rotation: 0,
                duration: 0.4,
                ease: 'back.out(1.7)'
            }
        );
    });
});

const updateActiveIndicator = () => {
    elements.indicators.forEach((ind, idx) => {
        ind.classList.toggle('active', idx === currentImageIndex);
    });
};

// ==================== SIZE SELECTION ====================
elements.sizeButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
        const size = btn.dataset.size;

        if (state.selectedSize === size) return;

        hapticFeedback();
        state.selectedSize = size;

        // Update UI
        elements.sizeButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        // Animate selection
        gsap.fromTo(btn,
            { scale: 0.95 },
            {
                scale: 1,
                duration: 0.3,
                ease: 'back.out(2)'
            }
        );

        updatePriceDisplay();
    });
});



// ==================== QUANTITY SELECTOR ====================
const updateQuantityDisplay = () => {
    elements.qtyDisplay.textContent = state.quantity;

    // Update button states
    elements.minusBtn.disabled = state.quantity <= MIN_QTY;
    elements.plusBtn.disabled = state.quantity >= MAX_QTY;

    updatePriceDisplay();
};

const animateQuantityChange = (direction) => {
    const scale = direction === 'plus' ? 1.15 : 0.85;

    gsap.fromTo(elements.qtyDisplay,
        { scale },
        {
            scale: 1,
            duration: 0.3,
            ease: 'back.out(3)'
        }
    );
};

elements.minusBtn.addEventListener('click', () => {
    if (state.quantity > MIN_QTY) {
        hapticFeedback();
        state.quantity--;
        updateQuantityDisplay();
        animateQuantityChange('minus');
    }
});

elements.plusBtn.addEventListener('click', () => {
    if (state.quantity < MAX_QTY) {
        hapticFeedback();
        state.quantity++;
        updateQuantityDisplay();
        animateQuantityChange('plus');
    }
});

// ==================== ADD TO CART ====================
elements.addToCartBtn.addEventListener('click', () => {
    hapticFeedback();

    // Disable button
    elements.addToCartBtn.disabled = true;
    elements.addToCartBtn.classList.add('loading');

    // Create success animation
    setTimeout(() => {
        elements.addToCartBtn.classList.remove('loading');
        elements.addToCartBtn.innerHTML = `
            <svg class="success-icon" width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M20 6L9 17L4 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            <span>Added to Cart!</span>
        `;

        // Animate success state
        gsap.fromTo(elements.addToCartBtn,
            { scale: 0.95 },
            {
                scale: 1,
                duration: 0.5,
                ease: 'back.out(2)'
            }
        );

      

        // Reset after 2 seconds
        setTimeout(() => {
            elements.addToCartBtn.innerHTML = `
                   <img src="assets/cart-2-svgrepo-com.svg" alt="">
            <span>Add to Cart</span>
            `;
            elements.addToCartBtn.disabled = false;
        }, 2000);
    }, 1500);
});



// ==================== SCROLL EFFECTS ====================
let lastScroll = 0;
const header = document.querySelector('.product-header');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > lastScroll && currentScroll > 100) {
        // Scrolling down
        gsap.to(header, {
            y: -100,
            duration: 0.3,
            ease: 'power2.out'
        });
    } else {
        // Scrolling up
        gsap.to(header, {
            y: 0,
            duration: 0.3,
            ease: 'power2.out'
        });
    }

    lastScroll = currentScroll;
});

// ==================== INTERSECTION OBSERVER ====================
const observerOptions = {
    threshold: 0.2,
    rootMargin: '0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe sections for lazy animation
document.querySelectorAll('.size-selection, .customization, .quantity-section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(20px)';
    section.style.transition = 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)';
    observer.observe(section);
});

// ==================== INITIAL SETUP ====================
const init = () => {
    updateQuantityDisplay();
    updatePriceDisplay();

    // Set initial active size
    const activeSize = document.querySelector('.size-btn.active');
    if (activeSize) {
        state.selectedSize = activeSize.dataset.size;
    }

    // Initialize checked customizations
    elements.customCheckboxes.forEach(checkbox => {
        const input = checkbox.querySelector('input[type="checkbox"]');
        const customKey = checkbox.querySelector('.checkbox-label').textContent
            .toLowerCase().replace(/\s+/g, '-');

        if (input.checked) {
            state.customizations.add(customKey);
        }
    });

    updatePriceDisplay();
};

// ==================== PAGE LOAD ANIMATIONS ====================
window.addEventListener('load', () => {
    init();

    // Stagger animation for initial elements
    gsap.from('.product-meta > *', {
        opacity: 0,
        y: 10,
        duration: 0.4,
        stagger: 0.1,
        delay: 0.5,
        ease: 'power2.out'
    });

    gsap.from('.product-title', {
        opacity: 0,
        y: 20,
        duration: 0.5,
        delay: 0.6,
        ease: 'power2.out'
    });

    gsap.from('.product-description', {
        opacity: 0,
        y: 20,
        duration: 0.5,
        delay: 0.7,
        ease: 'power2.out'
    });
});

// ==================== KEYBOARD NAVIGATION ====================
document.addEventListener('keydown', (e) => {
    // Escape key to go back
    if (e.key === 'Escape') {
        elements.backBtn.click();
    }

    // Arrow keys for quantity
    if (e.key === 'ArrowUp' || e.key === '+') {
        e.preventDefault();
        elements.plusBtn.click();
    }

    if (e.key === 'ArrowDown' || e.key === '-') {
        e.preventDefault();
        elements.minusBtn.click();
    }
});

// ==================== PREVENT ZOOM ON DOUBLE TAP (iOS) ====================
let lastTouchEnd = 0;
document.addEventListener('touchend', (e) => {
    const now = Date.now();
    if (now - lastTouchEnd <= 300) {
        e.preventDefault();
    }
    lastTouchEnd = now;
}, { passive: false });