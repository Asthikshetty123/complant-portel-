// Function to populate categories dynamically
function populateCategories() {
    const categoriesGrid = DOMUtils.get('#categoriesGrid');
    if (!categoriesGrid) return;
    
    // Clear existing content
    categoriesGrid.innerHTML = '';
    
    // Get categories from config or use default
    const categories = window.SensokartConfig?.categories || [
        { id: "pressure", name: "Pressure Measurement", icon: "fas fa-tachometer-alt" },
        { id: "temperature", name: "Temperature Sensors", icon: "fas fa-thermometer-half" },
        { id: "humidity", name: "Humidity Meters", icon: "fas fa-tint" },
        { id: "calibration", name: "Calibration Tools", icon: "fas fa-cogs" }
    ];
    
    // Create category cards
    categories.forEach(category => {
        const categoryCard = DOMUtils.createElement('div', { class: 'category-card' });
        categoryCard.innerHTML = `
            <div class="category-image">
                <img src="https://placehold.co/300x200" alt="${category.name}">
                <div class="overlay">
                    <a href="subcategory.html?category=${category.id}" class="btn secondary">View Products</a>
                </div>
            </div>
            <div class="category-info">
                <h3>${category.name}</h3>
                <p>High-quality ${category.name.toLowerCase()} products</p>
            </div>
        `;
        categoriesGrid.appendChild(categoryCard);
    });
}

// Function to populate services dynamically
function populateServices() {
    const servicesGrid = DOMUtils.get('#servicesGrid');
    if (!servicesGrid) return;
    
    // Clear existing content
    servicesGrid.innerHTML = '';
    
    // Get services from config or use default
    const services = window.SensokartConfig?.services || [
        { 
            icon: "fas fa-box", 
            title: "Product Supply & Sourcing", 
            description: "Reliable instruments for pressure, vacuum, temperature, humidity, and environmental measurement." 
        },
        { 
            icon: "fas fa-cogs", 
            title: "Custom Solutions & Consultation", 
            description: "Personalized guidance to match your specific needs." 
        },
        { 
            icon: "fas fa-tools", 
            title: "Calibration & Verification", 
            description: "Partnered with certified labs to ensure precision." 
        },
        { 
            icon: "fas fa-headset", 
            title: "After-Sales Support", 
            description: "Warranty handling, troubleshooting, and spare parts." 
        }
    ];
    
    // Create service cards
    services.forEach(service => {
        const serviceCard = DOMUtils.createElement('div', { class: 'service-card' });
        serviceCard.innerHTML = `
            <i class="${service.icon}"></i>
            <h3>${service.title}</h3>
            <p>${service.description}</p>
        `;
        servicesGrid.appendChild(serviceCard);
    });
}

// Function to apply business-specific styles
function applyBusinessStyles() {
    const businessTemplate = window.SensokartConfig?.businessTemplate || 'measurement';
    document.body.className = `business-${businessTemplate}`;
    
    // Update company name and tagline
    const companyNameElement = DOMUtils.get('#companyName');
    const companyTaglineElement = DOMUtils.get('#companyTagline');
    
    if (companyNameElement && window.SensokartConfig?.company?.name) {
        companyNameElement.textContent = window.SensokartConfig.company.name;
    }
    
    if (companyTaglineElement && window.SensokartConfig?.company?.tagline) {
        companyTaglineElement.textContent = window.SensokartConfig.company.tagline;
    }
    
    // Update page title
    if (window.SensokartConfig?.company?.name) {
        document.title = `${window.SensokartConfig.company.name} - ${window.SensokartConfig.company.tagline || 'Ecommerce Platform'}`;
    }
    
    // Update hero content based on business template
    const heroTitleElement = DOMUtils.get('#heroTitle');
    const heroSubtitleElement = DOMUtils.get('#heroSubtitle');
    
    if (heroTitleElement) {
        switch(businessTemplate) {
            case 'electronics':
                heroTitleElement.textContent = 'Latest Electronics & Gadgets';
                break;
            case 'fashion':
                heroTitleElement.textContent = 'Trendy Fashion for Everyone';
                break;
            case 'grocery':
                heroTitleElement.textContent = 'Fresh Groceries Delivered to Your Doorstep';
                break;
            default: // measurement
                heroTitleElement.textContent = 'Precision Measurement & Testing Solutions';
        }
    }
    
    if (heroSubtitleElement) {
        switch(businessTemplate) {
            case 'electronics':
                heroSubtitleElement.textContent = 'Cutting-edge gadgets and electronics for your lifestyle';
                break;
            case 'fashion':
                heroSubtitleElement.textContent = 'Stylish clothing and accessories for men, women, and kids';
                break;
            case 'grocery':
                heroSubtitleElement.textContent = 'Fresh produce and essentials delivered fast';
                break;
            default: // measurement
                heroSubtitleElement.textContent = 'Trusted instruments for industrial, laboratory, educational, and commercial needs';
        }
    }
}

// Cart functionality
let cartCount = 0;

// Function to update cart count
function updateCartCount() {
    const cartCountElement = DOMUtils.get('.cart-count');
    if (cartCountElement) cartCountElement.textContent = cartCount;
}

// Function to add item to cart
function addToCart() {
    cartCount++;
    updateCartCount();
    NotificationUtils.show('Item added to cart!', 'success');
    AnalyticsUtils.trackEvent('Cart', 'Add to Cart', 'Product');
}

// Product search functionality
function searchProducts() {
    const searchInput = DOMUtils.get('.search-bar input');
    if (!searchInput) return;
    
    const searchTerm = searchInput.value.toLowerCase();
    if (searchTerm.trim() === '') {
        NotificationUtils.show('Please enter a search term', 'warning');
        return;
    }
    NotificationUtils.show(`Searching for: ${searchTerm}`, 'success');
    AnalyticsUtils.trackEvent('Search', 'Product Search', searchTerm);
    // In a real implementation, this would filter products
}

// Enquiry functionality
function sendEnquiry(productName) {
    const phoneNumber = '+919876543210'; // Company phone number
    const message = `I'm interested in ${productName}. Please provide more details.`;
    
    // WhatsApp sharing
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
}

// Share product functionality
function shareProduct(productName) {
    if (navigator.share) {
        navigator.share({
            title: 'Check out this product',
            text: `Look at this amazing product: ${productName}`,
            url: window.location.href
        }).catch(console.error);
    } else {
        // Fallback for browsers that don't support Web Share API
        const emailSubject = encodeURIComponent('Check out this product');
        const emailBody = encodeURIComponent(`Look at this amazing product: ${productName}\n${window.location.href}`);
        window.location.href = `mailto:?subject=${emailSubject}&body=${emailBody}`;
    }
}

// Contact form submission
function submitContactForm() {
    if (!FormUtils.validateRequired('contact-form')) return;
    
    const name = DOMUtils.get('#name').value;
    const email = DOMUtils.get('#email').value;
    const message = DOMUtils.get('#message').value;
    
    // In a real implementation, this would send the data to a server
    NotificationUtils.show('Thank you for your message! We will contact you soon.', 'success');
    AnalyticsUtils.trackEvent('Contact', 'Form Submit', 'Contact Form');
    FormUtils.reset('contact-form');
}

// Deprecated: Use NotificationUtils.show() instead
function showNotification(message, type = 'info') {
    NotificationUtils.show(message, type);
}

// Google Translate functionality
function googleTranslateElementInit() {
    if (typeof google !== 'undefined' && google.translate) {
        new google.translate.TranslateElement({
            pageLanguage: 'en',
            includedLanguages: 'en,hi,ta,te,kn,ml,mr,gu,bn,pa,or,as,ur,sd,ne,si,th,lo,my,km',
            layout: google.translate.TranslateElement.InlineLayout.SIMPLE
        }, 'google_translate_element');
    }
}

// Google Maps integration
function initGoogleMaps() {
    // This would initialize Google Maps if we had a map on the page
    // For now, we'll just show a notification
    console.log('Google Maps initialized');
}

// Deprecated: Use AnalyticsUtils.trackEvent() instead
function trackEvent(category, action, label) {
    AnalyticsUtils.trackEvent(category, action, label);
}

// Hero slider functionality
function initHeroSlider() {
    const slides = document.querySelectorAll('.slide');
    let currentSlide = 0;
    
    function showSlide(index) {
        slides.forEach(slide => slide.classList.remove('active'));
        slides[index].classList.add('active');
    }
    
    function nextSlide() {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    }
    
    // Change slide every 5 seconds
    setInterval(nextSlide, 5000);
}

// Event Listeners
document.addEventListener('DOMContentLoaded', function() {
    // Populate categories dynamically
    populateCategories();
    
    // Populate services dynamically
    populateServices();
    
    // Apply business-specific styles
    applyBusinessStyles();
    
    // Search button event
    const searchButton = document.querySelector('.search-bar button');
    if (searchButton) {
        searchButton.addEventListener('click', searchProducts);
    }
    
    // Search input enter key event
    const searchInput = document.querySelector('.search-bar input');
    if (searchInput) {
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                searchProducts();
            }
        });
    }
    
    // Initialize cart count
    updateCartCount();
    
    // Add event listeners to all enquiry buttons
    const enquiryButtons = document.querySelectorAll('[onclick^="enquiryProduct"]');
    enquiryButtons.forEach(button => {
        button.addEventListener('click', function() {
            const productName = this.getAttribute('onclick').match(/'([^']+)'/)[1];
            enquiryProduct(productName);
        });
    });
    
    // Initialize hero slider
    initHeroSlider();
    
    // Dropdown functionality
    const dropdowns = document.querySelectorAll('.dropdown');
    dropdowns.forEach(dropdown => {
        dropdown.addEventListener('mouseenter', function() {
            this.querySelector('.dropdown-menu').style.display = 'block';
        });
        dropdown.addEventListener('mouseleave', function() {
            this.querySelector('.dropdown-menu').style.display = 'none';
        });
    });
    
    // Newsletter form submission
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('input[type="email"]').value;
            showNotification(`Thank you for subscribing with ${email}! You'll receive our updates soon.`);
            this.reset();
        });
    }
});

// Function to handle product quantity updates
function updateQuantity(productId, change) {
    const quantityElement = document.getElementById(`quantity-${productId}`);
    let quantity = parseInt(quantityElement.textContent);
    
    quantity += change;
    
    if (quantity < 1) {
        quantity = 1;
    }
    
    quantityElement.textContent = quantity;
}

// Function to send enquiry for a product
function enquiryProduct(productName) {
    const quantityElement = document.getElementById(`quantity-${productName.replace(/\s+/g, '-').toLowerCase()}`) || 
                          document.querySelector('.product-quantity .quantity-value');
    const quantity = quantityElement ? quantityElement.textContent : 1;
    
    const phoneNumber = '+919876543210';
    const message = `I'm interested in ${productName}. Quantity: ${quantity}. Please provide more details and quotation.`;
    
    // WhatsApp enquiry
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    
    // Email enquiry
    const emailSubject = encodeURIComponent('Product Enquiry');
    const emailBody = encodeURIComponent(message);
    const emailUrl = `mailto:info@sensokart.com?subject=${emailSubject}&body=${emailBody}`;
    
    // Show options to user
    showNotification(`Enquiry for ${productName} (Qty: ${quantity})`);
    
    // Create enquiry options
    const choice = confirm(`Send enquiry for ${productName} (Qty: ${quantity})?\n\nOK for WhatsApp, Cancel for Email`);
    
    if (choice) {
        window.open(whatsappUrl, '_blank');
    } else {
        window.location.href = emailUrl;
    }
}

// Function to apply for a job
function applyForJob(jobTitle) {
    const email = 'careers@sensokart.com';
    const subject = encodeURIComponent(`Application for ${jobTitle}`);
    const body = encodeURIComponent(`Dear Hiring Manager,

I am writing to apply for the position of ${jobTitle} at Sensokart.

Please find my resume attached.

Best regards,
[Your Name]`);
    
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
}

// Live Chat functionality
function toggleChat() {
    const chatBody = document.getElementById('chatBody');
    chatBody.classList.toggle('active');
}

function sendMessage() {
    const input = document.getElementById('chatInput');
    const message = input.value.trim();
    
    if (message) {
        // Add user message
        addMessage(message, 'sent');
        input.value = '';
        
        // Simulate bot response after a delay
        setTimeout(() => {
            const responses = [
                "Thank you for your message! Our team will get back to you shortly.",
                "We've received your enquiry. One of our specialists will contact you soon.",
                "Thanks for reaching out! We'll respond within 24 hours.",
                "Your message has been received. We appreciate your interest in our products."
            ];
            const randomResponse = responses[Math.floor(Math.random() * responses.length)];
            addMessage(randomResponse, 'received');
        }, 1000);
        
        // Track event in Google Analytics
        trackEvent('Chat', 'Message Sent', message.substring(0, 50));
    }
}

function handleChatInput(event) {
    if (event.key === 'Enter') {
        sendMessage();
    }
}

function addMessage(text, type) {
    const messagesContainer = document.querySelector('.chat-messages');
    const messageDiv = document.createElement('div');
    messageDiv.classList.add('message', type);
    
    const now = new Date();
    const timeString = now.getHours() + ':' + (now.getMinutes() < 10 ? '0' : '') + now.getMinutes();
    
    messageDiv.innerHTML = `
        <div class="message-text">${text}</div>
        <div class="message-time">${timeString}</div>
    `;
    
    messagesContainer.appendChild(messageDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

// Initialize chat with welcome message
document.addEventListener('DOMContentLoaded', function() {
    // Apply business template if available
    if (window.applyBusinessTemplate && window.SensokartConfig) {
        applyBusinessTemplate(window.SensokartConfig.businessTemplate || 'measurement');
    }
    
    setTimeout(() => {
        addMessage("Hello! Welcome to Sensokart. How can I help you today?", 'received');
    }, 2000);
});