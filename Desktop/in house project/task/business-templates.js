// Sensokart Business Templates System
// Easily adapt the platform to different business types

const BusinessTemplates = {
    // Default template (current Sensokart)
    measurement: {
        name: "Measurement & Testing",
        config: {
            company: {
                name: "Sensokart",
                tagline: "Precision Measurement Solutions",
                email: "info@sensokart.com",
                phone: "+91 9876543210",
                whatsapp: "+91 9876543211",
                address: "123 Business Avenue, Mumbai, Maharashtra 400001, India",
                careersEmail: "careers@sensokart.com"
            },
            categories: [
                { id: "pressure", name: "Pressure Measurement", icon: "fas fa-tachometer-alt" },
                { id: "temperature", name: "Temperature Sensors", icon: "fas fa-thermometer-half" },
                { id: "humidity", name: "Humidity Meters", icon: "fas fa-tint" },
                { id: "calibration", name: "Calibration Tools", icon: "fas fa-cogs" }
            ],
            services: [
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
            ]
        },
        theme: "default"
    },
    
    // Electronics template
    electronics: {
        name: "Electronics & Gadgets",
        config: {
            company: {
                name: "ElectroMart",
                tagline: "Your Electronics Destination",
                email: "info@electromart.com",
                phone: "+91 9876543210",
                whatsapp: "+91 9876543211",
                address: "456 Tech Street, Bangalore, Karnataka 560001, India",
                careersEmail: "careers@electromart.com"
            },
            categories: [
                { id: "mobiles", name: "Mobile Phones", icon: "fas fa-mobile-alt" },
                { id: "laptops", name: "Laptops & Computers", icon: "fas fa-laptop" },
                { id: "accessories", name: "Accessories", icon: "fas fa-headphones" },
                { id: "appliances", name: "Home Appliances", icon: "fas fa-blender" }
            ],
            services: [
                { 
                    icon: "fas fa-truck", 
                    title: "Fast Delivery", 
                    description: "Quick and reliable delivery to your doorstep." 
                },
                { 
                    icon: "fas fa-shield-alt", 
                    title: "1 Year Warranty", 
                    description: "All products come with manufacturer warranty." 
                },
                { 
                    icon: "fas fa-exchange-alt", 
                    title: "Easy Returns", 
                    description: "Hassle-free returns within 30 days." 
                },
                { 
                    icon: "fas fa-headset", 
                    title: "24/7 Support", 
                    description: "Expert support whenever you need it." 
                }
            ]
        },
        theme: "minimal"
    },
    
    // Fashion template
    fashion: {
        name: "Fashion & Apparel",
        config: {
            company: {
                name: "StyleHub",
                tagline: "Fashion for Everyone",
                email: "info@stylehub.com",
                phone: "+91 9876543210",
                whatsapp: "+91 9876543211",
                address: "789 Fashion Avenue, Delhi, India 110001",
                careersEmail: "careers@stylehub.com"
            },
            categories: [
                { id: "mens", name: "Men's Fashion", icon: "fas fa-male" },
                { id: "womens", name: "Women's Fashion", icon: "fas fa-female" },
                { id: "kids", name: "Kids Wear", icon: "fas fa-child" },
                { id: "accessories", name: "Accessories", icon: "fas fa-gem" }
            ],
            services: [
                { 
                    icon: "fas fa-tshirt", 
                    title: "Latest Trends", 
                    description: "Stay updated with the latest fashion trends." 
                },
                { 
                    icon: "fas fa-ruler-combined", 
                    title: "Perfect Fit", 
                    description: "Detailed size guides for perfect fit." 
                },
                { 
                    icon: "fas fa-sync", 
                    title: "Easy Exchanges", 
                    description: "Exchange for different size or color." 
                },
                { 
                    icon: "fas fa-percent", 
                    title: "Regular Offers", 
                    description: "Exciting discounts and seasonal offers." 
                }
            ]
        },
        theme: "luxury"
    },
    
    // Food & Grocery template
    grocery: {
        name: "Food & Grocery",
        config: {
            company: {
                name: "FreshBasket",
                tagline: "Fresh Groceries Delivered",
                email: "info@freshbasket.com",
                phone: "+91 9876543210",
                whatsapp: "+91 9876543211",
                address: "101 Market Road, Chennai, Tamil Nadu 600001, India",
                careersEmail: "careers@freshbasket.com"
            },
            categories: [
                { id: "fruits", name: "Fresh Fruits", icon: "fas fa-apple-alt" },
                { id: "vegetables", name: "Fresh Vegetables", icon: "fas fa-carrot" },
                { id: "dairy", name: "Dairy & Bakery", icon: "fas fa-cheese" },
                { id: "beverages", name: "Beverages", icon: "fas fa-wine-bottle" }
            ],
            services: [
                { 
                    icon: "fas fa-leaf", 
                    title: "100% Fresh", 
                    description: "Fresh produce delivered daily." 
                },
                { 
                    icon: "fas fa-truck", 
                    title: "Fast Delivery", 
                    description: "Delivery within 2 hours of ordering." 
                },
                { 
                    icon: "fas fa-rupee-sign", 
                    title: "Best Prices", 
                    description: "Competitive prices with regular offers." 
                },
                { 
                    icon: "fas fa-recycle", 
                    title: "Eco-Friendly", 
                    description: "Reusable packaging and eco-friendly delivery." 
                }
            ]
        },
        theme: "minimal"
    }
};

// Apply business template
function applyBusinessTemplate(templateName) {
    const template = BusinessTemplates[templateName] || BusinessTemplates.measurement;
    
    // Update configuration
    if (window.SensokartConfig) {
        // Merge template config with existing config
        Object.keys(template.config).forEach(key => {
            if (typeof template.config[key] === 'object' && template.config[key] !== null) {
                // For objects, merge properties
                Object.keys(template.config[key]).forEach(subKey => {
                    window.SensokartConfig[key][subKey] = template.config[key][subKey];
                });
            } else {
                // For primitive values, replace directly
                window.SensokartConfig[key] = template.config[key];
            }
        });
    }
    
    // Apply theme
    if (window.applyTheme) {
        applyTheme(template.theme);
    }
    
    // Save to localStorage
    localStorage.setItem('sensokart-business-template', templateName);
    
    console.log(`Business template "${template.name}" applied`);
    return template;
}

// Get current business template
function getCurrentBusinessTemplate() {
    return localStorage.getItem('sensokart-business-template') || 'measurement';
}

// Initialize business template on page load
document.addEventListener('DOMContentLoaded', function() {
    const savedTemplate = getCurrentBusinessTemplate();
    applyBusinessTemplate(savedTemplate);
});

// Export templates
window.BusinessTemplates = BusinessTemplates;
window.applyBusinessTemplate = applyBusinessTemplate;
window.getCurrentBusinessTemplate = getCurrentBusinessTemplate;