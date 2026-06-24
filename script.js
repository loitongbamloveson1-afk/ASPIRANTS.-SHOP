/* ============================================
   ASPIRANTS. SHOP - JavaScript Functions
   ============================================ */

const packages = {
    small: [
        { gems: 3, price: 10 },
        { gems: 5, price: 15 },
        { gems: 11, price: 20 },
        { gems: 22, price: 38 },
        { gems: 44, price: 73 },
        { gems: 56, price: 85 },
        { gems: 86, price: 126 },
        { gems: 112, price: 167 },
        { gems: 172, price: 252 },
        { gems: 257, price: 361 },
        { gems: 343, price: 497 },
        { gems: 429, price: 632 }
    ],
    medium: [
        { gems: 514, price: 749 },
        { gems: 600, price: 873 },
        { gems: 706, price: 1020 },
        { gems: 878, price: 1275 }
    ],
    large: [
        { gems: 963, price: 1395 },
        { gems: 1135, price: 1645 },
        { gems: 2195, price: 3185 },
        { gems: 2901, price: 4195 }
    ]
};

let selectedPackage = null;
let selectedPayment = 'upi';

document.addEventListener('DOMContentLoaded', function() {
    initializeEventListeners();
    renderPackages();
});

function initializeEventListeners() {
    document.querySelectorAll('.payment-card').forEach(card => {
        card.addEventListener('click', function() {
            selectPayment(this.dataset.payment);
        });
    });

    document.querySelectorAll('.account-form input').forEach(input => {
        input.addEventListener('change', updateSummary);
        input.addEventListener('input', updateSummary);
    });
}

function renderPackages() {
    const packageGrid = document.getElementById('packageGrid');
    packageGrid.innerHTML = '';

    const allPackages = [...packages.small, ...packages.medium, ...packages.large];
    const popularIndices = [0, 3, 8, 9];

    allPackages.forEach((pkg, index) => {
        const card = document.createElement('div');
        card.className = 'package-card';
        card.onclick = () => selectPackage(pkg);

        let badgeHtml = '';
        if (popularIndices.includes(index % packages.small.length)) {
            badgeHtml = '<div class="package-badge">Popular</div>';
        }

        card.innerHTML = `
            ${badgeHtml}
            <div class="package-gems">${pkg.gems} 💎</div>
            <div class="package-price">₹${pkg.price}</div>
        `;

        packageGrid.appendChild(card);
    });
}

function selectPackage(pkg) {
    selectedPackage = pkg;

    document.querySelectorAll('.package-card').forEach(card => {
        card.classList.remove('selected');
    });
    event.currentTarget.classList.add('selected');

    updateSummary();
}

function selectPayment(payment) {
    selectedPayment = payment;

    document.querySelectorAll('.payment-card').forEach(card => {
        card.classList.remove('active');
    });
    document.querySelector(`[data-payment="${payment}"]`).classList.add('active');

    document.querySelectorAll('.payment-detail').forEach(detail => {
        detail.classList.remove('active');
    });

    if (payment === 'upi') {
        document.getElementById('upiDetail').classList.add('active');
    }

    updateSummary();
}

function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        alert('UPI ID copied to clipboard!');
    }).catch(() => {
        alert('Failed to copy');
    });
}

function updateSummary() {
    const gameId = document.getElementById('gameId').value;
    const serverId = document.getElementById('serverId').value;
    const mobileNumber = document.getElementById('mobileNumber').value || '';

    let packSummary = '—';
    let priceSummary = '—';

    if (selectedPackage) {
        packSummary = `${selectedPackage.gems}💎`;
        priceSummary = `₹${selectedPackage.price}`;
    }

    document.getElementById('summaryPack').textContent = packSummary;
    document.getElementById('summaryPrice').textContent = priceSummary;
    document.getElementById('summaryPayment').textContent = selectedPayment === 'upi' ? 'UPI / QR' : 'Wallet Transfer';

    const checkoutBtn = document.getElementById('checkoutBtn');
    if (selectedPackage && gameId && serverId && mobileNumber) {
        checkoutBtn.disabled = false;
        checkoutBtn.style.background = 'linear-gradient(135deg, #0066ff, #00d4ff)';
        checkoutBtn.style.color = 'white';
        checkoutBtn.style.cursor = 'pointer';
    } else {
        checkoutBtn.disabled = true;
        checkoutBtn.style.background = '#e8e8e8';
        checkoutBtn.style.color = '#999';
        checkoutBtn.style.cursor = 'not-allowed';
    }
}

function proceedToPayment() {
    const gameId = document.getElementById('gameId').value;
    const serverId = document.getElementById('serverId').value;
    const mobileNumber = document.getElementById('mobileNumber').value;
    const transactionId = document.getElementById('transactionId').value || 'Pending';

    if (!gameId || !serverId || !mobileNumber || !selectedPackage) {
        alert('Please fill in all details and select a package');
        return;
    }

    const message = `
🎮 ASPIRANTS.SHOP - TOP-UP REQUEST

📋 Order Details:
• USER ID: ${gameId}
• SERVER ID: ${serverId}
• SELECTED PACK: ${selectedPackage.gems}💎 - ₹${selectedPackage.price}
• AMOUNT PAID: ₹${selectedPackage.price}
• MOBILE: ${mobileNumber}
• TRANSACTION ID: ${transactionId}

⏳ Please confirm this order.
    `.trim();

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/919862277104?text=${encodedMessage}`;

    const confirmed = confirm(`Confirm Order?\n\nPack: ${selectedPackage.gems}💎\nAmount: ₹${selectedPackage.price}\n\nClick OK to proceed to WhatsApp`);

    if (confirmed) {
        window.open(whatsappUrl, '_blank');
        showSuccessMessage();
    }
}

function showSuccessMessage() {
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
        font-weight: 600;
        font-size: 0.95rem;
    `;
    toast.textContent = '✓ Redirecting to WhatsApp...';
    document.body.appendChild(toast);

    setTimeout(() => {
        toast.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Form auto-save
document.addEventListener('DOMContentLoaded', function() {
    const savedGameId = sessionStorage.getItem('gameId');
    const savedServerId = sessionStorage.getItem('serverId');
    const savedMobileNumber = sessionStorage.getItem('mobileNumber');

    if (savedGameId) document.getElementById('gameId').value = savedGameId;
    if (savedServerId) document.getElementById('serverId').value = savedServerId;
    if (savedMobileNumber) document.getElementById('mobileNumber').value = savedMobileNumber;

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

console.log('ASPIRANTS. SHOP - Gaming Platform Loaded ✓');