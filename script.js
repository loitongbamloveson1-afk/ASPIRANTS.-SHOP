/* ============================================
   ASPIRANTS. SHOP - JavaScript Functions
   ============================================ */

// ============================================
// PACKAGE DATA
// ============================================

const packages = {
    small: [
        { gems: 5, price: 15, bonus: false },
        { gems: 11, price: 20, bonus: false },
        { gems: 14, price: 25, bonus: false },
        { gems: 22, price: 35, bonus: false },
        { gems: 44, price: 70, bonus: false },
        { gems: 56, price: 80, bonus: false },
        { gems: 86, price: 115, bonus: false },
        { gems: 115, price: 160, bonus: false }
    ],
    medium: [
        { gems: 172, price: 220, bonus: false },
        { gems: 257, price: 320, bonus: false },
        { gems: 343, price: 420, bonus: false },
        { gems: 429, price: 525, bonus: false },
        { gems: 514, price: 625, bonus: false },
        { gems: 600, price: 725, bonus: false },
        { gems: 706, price: 835, bonus: false },
        { gems: 878, price: 1080, bonus: false }
    ],
    large: [
        { gems: 963, price: 1185, bonus: false },
        { gems: 1135, price: 1415, bonus: false },
        { gems: 2195, price: 2595, bonus: false },
        { gems: 2901, price: 3425, bonus: false },
        { gems: 3688, price: 4375, bonus: false },
        { gems: 5532, price: 6375, bonus: false },
        { gems: 6585, price: 7595, bonus: false },
        { gems: 9288, price: 11000, bonus: false }
    ],
    bonus: [
        { gems: 100, price: 80, bonus: '50+50', label: '100💎 - 80₹' },
        { gems: 300, price: 245, bonus: '150+150', label: '300💎 - 245₹' },
        { gems: 500, price: 345, bonus: '250+250', label: '500💎 - 345₹' },
        { gems: 1000, price: 695, bonus: '500+500', label: '1000💎 - 695₹' }
    ],
    special: [
        { gems: 0, price: 135, label: 'WEEKLY PASS', tag: 'Weekly' },
        { gems: 0, price: 730, label: 'TWILIGHT PASS', tag: 'Monthly' }
    ]
};

let selectedPackage = null;
let selectedPayment = 'upi';
let currentCategory = 'small';

// ============================================
// INITIALIZE
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    initializeEventListeners();
    renderPackages('small');
    generatePaymentId();
});

// ============================================
// EVENT LISTENERS
// ============================================

function initializeEventListeners() {
    // Category cards
    document.querySelectorAll('.category-card').forEach(card => {
        card.addEventListener('click', function() {
            const category = this.dataset.category;
            selectCategory(category);
        });
    });

    // Payment cards
    document.querySelectorAll('.payment-card').forEach(card => {
        card.addEventListener('click', function() {
            const payment = this.dataset.payment;
            selectPayment(payment);
        });
    });

    // Form inputs
    document.querySelectorAll('.account-form input').forEach(input => {
        input.addEventListener('change', updateSummary);
    });
}

// ============================================
// CATEGORY SELECTION
// ============================================

function selectCategory(category) {
    currentCategory = category;
    
    // Update active category card
    document.querySelectorAll('.category-card').forEach(card => {
        card.classList.remove('active');
    });
    document.querySelector(`[data-category="${category}"]`).classList.add('active');

    // Re-render packages
    renderPackages(category);
}

// ============================================
// RENDER PACKAGES
// ============================================

function renderPackages(category) {
    const packageGrid = document.getElementById('packageGrid');
    packageGrid.innerHTML = '';

    const categoryPackages = packages[category];

    categoryPackages.forEach((pkg, index) => {
        const card = document.createElement('div');
        card.className = 'package-card';
        card.onclick = () => selectPackage(pkg, index, category);

        let gemsDisplay = '';
        let priceDisplay = `₹${pkg.price}`;
        let bonusText = '';

        if (category === 'bonus') {
            gemsDisplay = `<div class="package-gems">${pkg.gems}💎</div>`;
            bonusText = `<div class="package-bonus">${pkg.bonus}</div>`;
        } else if (category === 'special') {
            gemsDisplay = `<div style="font-size: 1.1rem; color: #0066ff; font-weight: 600; margin: 0.5rem 0;">${pkg.label}</div>`;
            bonusText = `<div class="package-bonus">${pkg.tag}</div>`;
        } else {
            gemsDisplay = `<div class="package-gems"><span class="package-gem-icon">💎</span> ${pkg.gems}</div>`;
        }

        let badgeHtml = '';
        if ((pkg.gems === 115 && category === 'small') || 
            (pkg.gems === 878 && category === 'medium') || 
            (pkg.gems === 9288 && category === 'large')) {
            badgeHtml = '<div class="package-badge">Best Value</div>';
        }

        card.innerHTML = `
            ${badgeHtml}
            ${gemsDisplay}
            ${bonusText}
            <div class="package-price">${priceDisplay}</div>
        `;

        packageGrid.appendChild(card);
    });

    // Reset selected package
    selectedPackage = null;
    updateSummary();
}

// ============================================
// SELECT PACKAGE
// ============================================

function selectPackage(pkg, index, category) {
    selectedPackage = {
        ...pkg,
        category: category,
        index: index
    };

    // Update visual selection
    document.querySelectorAll('.package-card').forEach(card => {
        card.classList.remove('selected');
    });
    event.currentTarget.classList.add('selected');

    // Add animation
    event.currentTarget.style.animation = 'none';
    setTimeout(() => {
        event.currentTarget.style.animation = '';
    }, 10);

    updateSummary();
}

// ============================================
// PAYMENT SELECTION
// ============================================

function selectPayment(payment) {
    selectedPayment = payment;

    // Update active payment card
    document.querySelectorAll('.payment-card').forEach(card => {
        card.classList.remove('active');
    });
    document.querySelector(`[data-payment="${payment}"]`).classList.add('active');

    // Update payment detail display
    document.querySelectorAll('.payment-detail').forEach(detail => {
        detail.classList.remove('active');
    });

    if (payment === 'upi') {
        document.getElementById('upiDetail').classList.add('active');
    }

    updateSummary();
}

// ============================================
// COPY TO CLIPBOARD
// ============================================

function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        alert('UPI ID copied to clipboard!');
    }).catch(err => {
        console.error('Failed to copy:', err);
        alert('Failed to copy');
    });
}

// ============================================
// GENERATE PAYMENT ID
// ============================================

function generatePaymentId() {
    const timestamp = Date.now().toString().slice(-6);
    const random = Math.floor(Math.random() * 10000).toString().padStart(6, '0');
    const paymentId = `#ASP-2026-${random}`;
    document.getElementById('paymentId').textContent = paymentId;
}

// ============================================
// UPDATE SUMMARY
// ============================================

function updateSummary() {
    const gameId = document.getElementById('gameId').value || '-';
    const serverId = document.getElementById('serverId').value || '-';
    const mobileNumber = document.getElementById('mobileNumber').value || '-';

    let packSummary = 'Select a pack';
    let priceSummary = '₹0';

    if (selectedPackage) {
        if (selectedPackage.category === 'special') {
            packSummary = selectedPackage.label;
        } else if (selectedPackage.category === 'bonus') {
            packSummary = `${selectedPackage.gems}💎 (${selectedPackage.bonus})`;
        } else {
            packSummary = `${selectedPackage.gems}💎`;
        }
        priceSummary = `₹${selectedPackage.price}`;
    }

    document.getElementById('summaryPack').textContent = packSummary;
    document.getElementById('summaryPrice').textContent = priceSummary;
    document.getElementById('summaryPayment').textContent = selectedPayment === 'upi' ? 'UPI / QR Code' : 'WhatsApp';
    document.getElementById('totalAmount').textContent = priceSummary;

    // Enable/disable checkout button
    const checkoutBtn = document.getElementById('checkoutBtn');
    if (selectedPackage && gameId !== '-' && serverId !== '-' && mobileNumber !== '-') {
        checkoutBtn.disabled = false;
        checkoutBtn.style.opacity = '1';
        checkoutBtn.style.cursor = 'pointer';
    } else {
        checkoutBtn.disabled = true;
        checkoutBtn.style.opacity = '0.6';
        checkoutBtn.style.cursor = 'not-allowed';
    }
}

// ============================================
// PROCEED TO PAYMENT
// ============================================

function proceedToPayment() {
    // Validate form
    const gameId = document.getElementById('gameId').value;
    const serverId = document.getElementById('serverId').value;
    const mobileNumber = document.getElementById('mobileNumber').value;

    if (!gameId || !serverId || !mobileNumber) {
        alert('Please fill in all account details');
        return;
    }

    if (!selectedPackage) {
        alert('Please select a package');
        return;
    }

    // Prepare order details
    let packName = '';
    if (selectedPackage.category === 'special') {
        packName = selectedPackage.label;
    } else if (selectedPackage.category === 'bonus') {
        packName = `${selectedPackage.gems}💎 (${selectedPackage.bonus})`;
    } else {
        packName = `${selectedPackage.gems}💎`;
    }

    const amount = selectedPackage.price;
    const paymentId = document.getElementById('paymentId').textContent;

    // Create WhatsApp message
    const message = `
*🎮 ASPIRANTS.SHOP - TOP-UP REQUEST*

📋 *Order Details:*
• USER ID: ${gameId}
• SERVER ID: ${serverId}
• SELECTED PACK: ${packName}
• AMOUNT PAID: ₹${amount}
• PAYMENT ID: ${paymentId}
• MOBILE: ${mobileNumber}

💳 Payment Method: ${selectedPayment === 'upi' ? 'UPI / QR Code' : 'Direct Contact'}

⏳ Please confirm this order.
    `.trim();

    // Encode message for WhatsApp URL
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/919862277104?text=${encodedMessage}`;

    // Show confirmation dialog
    const confirmed = confirm(`Order Summary:\n\nPack: ${packName}\nAmount: ₹${amount}\n\nClick OK to proceed to WhatsApp`);

    if (confirmed) {
        // Redirect to WhatsApp
        window.open(whatsappUrl, '_blank');
        
        // Show success message
        showSuccessMessage();
    }
}

// ============================================
// SUCCESS MESSAGE
// ============================================

function showSuccessMessage() {
    // Create toast notification
    const toast = document.createElement('div');
    toast.style.cssText = `
        position: fixed;
        bottom: 100px;
        right: 30px;
        background: linear-gradient(135deg, #25d366, #20c944);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 15px rgba(37, 211, 102, 0.4);
        z-index: 1000;
        animation: slideIn 0.3s ease;
        font-weight: 500;
    `;
    toast.textContent = '✓ Redirecting to WhatsApp...';
    document.body.appendChild(toast);

    setTimeout(() => {
        toast.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// ============================================
// MENU BUTTON (Mobile)
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    const menuBtn = document.getElementById('menuBtn');
    if (menuBtn) {
        menuBtn.addEventListener('click', function() {
            // Add menu toggle logic if needed
            console.log('Menu clicked');
        });
    }
});

// ============================================
// SMOOTH SCROLL BEHAVIOR
// ============================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ============================================
// FORM VALIDATION
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('accountForm');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            proceedToPayment();
        });
    }
});

// ============================================
// AUTO-UPDATE SUMMARY ON INPUT
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    const inputs = document.querySelectorAll('.account-form input');
    inputs.forEach(input => {
        input.addEventListener('input', updateSummary);
        input.addEventListener('blur', updateSummary);
    });
});

// ============================================
// ANIMATE ELEMENTS ON SCROLL
// ============================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'slideIn 0.6s ease forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.package-card, .trust-card, .payment-card').forEach(el => {
        observer.observe(el);
    });
});

// ============================================
// RESPONSIVE CATEGORY SCROLL
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    const categoryCards = document.querySelector('.category-cards');
    if (categoryCards) {
        let isDown = false;
        let startX;
        let scrollLeft;

        categoryCards.addEventListener('mousedown', (e) => {
            isDown = true;
            startX = e.pageX - categoryCards.offsetLeft;
            scrollLeft = categoryCards.scrollLeft;
        });

        categoryCards.addEventListener('mouseleave', () => {
            isDown = false;
        });

        categoryCards.addEventListener('mouseup', () => {
            isDown = false;
        });

        categoryCards.addEventListener('mousemove', (e) => {
            if (!isDown) return;
            e.preventDefault();
            const x = e.pageX - categoryCards.offsetLeft;
            const walk = (x - startX) * 1;
            categoryCards.scrollLeft = scrollLeft - walk;
        });
    }
});

// ============================================
// KEYBOARD SHORTCUTS
// ============================================

document.addEventListener('keydown', function(e) {
    // Ctrl/Cmd + Enter to proceed
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        proceedToPayment();
    }
});

// ============================================
// MOBILE TOUCH HANDLING
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    let touchStartX = 0;
    let touchEndX = 0;

    function handleSwipe() {
        if (touchEndX < touchStartX - 50) {
            // Swiped left
            console.log('Swiped left');
        }
        if (touchEndX > touchStartX + 50) {
            // Swiped right
            console.log('Swiped right');
        }
    }

    document.addEventListener('touchstart', e => {
        touchStartX = e.changedTouches[0].screenX;
    }, false);

    document.addEventListener('touchend', e => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, false);
});

// ============================================
// PREVENT DOUBLE SUBMISSION
// ============================================

let isSubmitting = false;

function proceedToPaymentSafe() {
    if (isSubmitting) return;
    isSubmitting = true;

    proceedToPayment();

    // Reset after 3 seconds
    setTimeout(() => {
        isSubmitting = false;
    }, 3000);
}

// ============================================
// SESSION STORAGE FOR FORM DATA
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    // Load saved form data
    const savedGameId = sessionStorage.getItem('gameId');
    const savedServerId = sessionStorage.getItem('serverId');
    const savedMobileNumber = sessionStorage.getItem('mobileNumber');

    if (savedGameId) document.getElementById('gameId').value = savedGameId;
    if (savedServerId) document.getElementById('serverId').value = savedServerId;
    if (savedMobileNumber) document.getElementById('mobileNumber').value = savedMobileNumber;

    // Save form data on input
    document.getElementById('gameId').addEventListener('change', function() {
        sessionStorage.setItem('gameId', this.value);
    });

    document.getElementById('serverId').addEventListener('change', function() {
        sessionStorage.setItem('serverId', this.value);
    });

    document.getElementById('mobileNumber').addEventListener('change', function() {
        sessionStorage.setItem('mobileNumber', this.value);
    });
});

console.log('ASPIRANTS. SHOP - Premium Gaming Top-Ups Platform Loaded Successfully ✓');