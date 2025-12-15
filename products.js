import { WAYL_API_KEY, WAYL_API_BASE, WEBHOOK_URL, WEBHOOK_SECRET, REDIRECT_URL } from './wayl-config.js';


// Sample products data
const products = [
    {
        id: 'product-1',
        name: 'Premium Digital Course',
        description: 'Complete course on web development with advanced techniques and best practices. Includes video tutorials, code examples, and downloadable resources.',
        price: 1000, // IQD
        image: '📚'
    },
    {
        id: 'product-2',
        name: 'Design Template Pack',
        description: 'Professional design templates for websites and applications. Includes 50+ high-quality templates with source files.',
        price: 30000, // IQD
        image: '🎨'
    },
    {
        id: 'product-3',
        name: 'E-book Collection',
        description: 'Comprehensive collection of e-books covering programming, design, and business topics. Over 100 books in PDF format.',
        price: 25000, // IQD
        image: '📖'
    }
];

let productsContainer;
let messageDiv;

function initialize() {
    productsContainer = document.getElementById('products');
    messageDiv = document.getElementById('message');
    
    if (!productsContainer) {
        return;
    }
    
    displayProducts();
    checkPaymentSuccess();
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initialize);
} else {
    initialize();
}

function displayProducts() {
    if (!productsContainer) return;
    
    productsContainer.innerHTML = '';
    
    if (!products || products.length === 0) {
        productsContainer.innerHTML = '<p style="color: #b0b0b0; text-align: center; padding: 2rem;">No products available.</p>';
        return;
    }
    
    products.forEach((product) => {
        const isPurchased = isProductPurchased(product.id);
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        
        productCard.innerHTML = `
            <div class="product-image">${product.image}</div>
            <div class="product-title">${product.name}</div>
            <div class="product-description">${product.description}</div>
            <div class="product-price">${formatPrice(product.price)} IQD</div>
            <button 
                class="buy-btn ${isPurchased ? 'download-btn' : ''}" 
                data-product-id="${product.id}"
                ${isPurchased ? 'onclick="downloadProduct(\'' + product.id + '\')"' : 'onclick="handleBuyNow(\'' + product.id + '\')"'}
            >
                ${isPurchased ? 'Download' : 'Buy Now'}
            </button>
        `;
        
        productsContainer.appendChild(productCard);
    });
}

function formatPrice(price) {
    return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

// Call Wayl API directly (for testing only - API_KEY will be visible in browser)
async function createPaymentLinkViaAPI(requestBody) {
    const response = await fetch(`${WAYL_API_BASE}/api/v1/links`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'X-WAYL-AUTHENTICATION': WAYL_API_KEY
        },
        body: JSON.stringify(requestBody)
    });
    
    if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    return data.data?.url || data.url;
}

function isProductPurchased(productId) {
    const purchased = localStorage.getItem('purchasedProducts');
    if (!purchased) return false;
    const purchasedArray = JSON.parse(purchased);
    return purchasedArray.includes(productId);
}

function markProductAsPurchased(productId) {
    const purchased = localStorage.getItem('purchasedProducts');
    const purchasedArray = purchased ? JSON.parse(purchased) : [];
    if (!purchasedArray.includes(productId)) {
        purchasedArray.push(productId);
        localStorage.setItem('purchasedProducts', JSON.stringify(purchasedArray));
    }
}



async function handleBuyNow(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const button = document.querySelector(`[data-product-id="${productId}"]`);
    if (!button) return;
    
    button.disabled = true;
    button.textContent = 'Processing...';
    showMessage('Creating payment link...', 'info');
    
    try {
        const referenceId = `ref-${productId}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
        
        const requestBody = {
            referenceId: referenceId,
            total: product.price,
            currency: 'IQD',
            lineItem: [{
                label: product.name,
                amount: product.price,
                type: 'increase',
                image: `https://via.placeholder.com/400x300/4a9eff/ffffff?text=${encodeURIComponent(product.name)}`
            }],
            webhookUrl: WEBHOOK_URL,
            webhookSecret: WEBHOOK_SECRET,
            redirectionUrl: REDIRECT_URL,
            customParameter: productId
        };
        
        sessionStorage.setItem('pendingPayment', JSON.stringify({
            referenceId: referenceId,
            productId: productId,
            timestamp: Date.now()
        }));
        
        // Call backend API (which uses wayl-api.js internally)
        const paymentUrl = await createPaymentLinkViaAPI(requestBody);
        
        if (paymentUrl) {
            window.location.href = paymentUrl;
        } else {
            throw new Error('Payment URL not found in response');
        }
    } catch (error) {
        button.disabled = false;
        button.textContent = 'Buy Now';
        showMessage('Failed to create payment link. Please try again.', 'error');
    }
}

function downloadProduct(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const content = `Product: ${product.name}\nPrice: ${product.price} IQD\nDescription: ${product.description}\n\nThank you for your purchase!`;
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${product.name.replace(/\s+/g, '_')}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showMessage(`Downloading ${product.name}...`, 'success');
}

function checkPaymentSuccess() {
    const urlParams = new URLSearchParams(window.location.search);
    const referenceId = urlParams.get('referenceId');
    const orderid = urlParams.get('orderid');
    
    if (urlParams.get('success') === 'true' || referenceId || orderid) {
        const pendingPayment = sessionStorage.getItem('pendingPayment');
        if (pendingPayment) {
            const payment = JSON.parse(pendingPayment);
            markProductAsPurchased(payment.productId);
            showMessage('Payment successful! Thank you for your purchase.', 'success');
            displayProducts();
        }
        window.history.replaceState({}, document.title, window.location.pathname);
    }
}

function showMessage(text, type = 'info') {
    if (!messageDiv) return;
    messageDiv.textContent = text;
    messageDiv.className = `message ${type}`;
    messageDiv.style.display = 'block';
    setTimeout(() => {
        messageDiv.style.display = 'none';
    }, 5000);
}

window.handleBuyNow = handleBuyNow;
window.downloadProduct = downloadProduct;

