// Sensokart Configuration File
// This file contains all configurable settings for easy modification

const config = {
    // Company Information
    company: {
        name: "Sensokart",
        tagline: "Precision Measurement Solutions",
        email: "info@sensokart.com",
        phone: "+91 9876543210",
        whatsapp: "+91 9876543211",
        address: "123 Business Avenue, Mumbai, Maharashtra 400001, India",
        careersEmail: "careers@sensokart.com"
    },
    
    // Social Media Links
    social: {
        facebook: "#",
        twitter: "#",
        instagram: "#",
        linkedin: "#",
        whatsapp: "#"
    },
    
    // Google Services
    google: {
        analyticsId: "GA_MEASUREMENT_ID", // Replace with your actual GA4 Measurement ID
        mapsApiKey: "YOUR_API_KEY", // Replace with your actual Google Maps API key
        translateLanguages: "en,hi,ta,te,kn,ml,mr,gu,bn,pa,or,as,ur,sd,ne,si,th,lo,my,km"
    },
    
    // Shopping Cart
    cart: {
        enabled: true,
        maxItems: 99
    },
    
    // Notification Settings
    notifications: {
        duration: 3000, // milliseconds
        position: {
            bottom: "20px",
            right: "20px"
        }
    },
    
    // Chat Widget
    chat: {
        enabled: true,
        welcomeDelay: 2000, // milliseconds
        responseDelay: 1000, // milliseconds
        responses: [
            "Thank you for your message! Our team will get back to you shortly.",
            "We've received your enquiry. One of our specialists will contact you soon.",
            "Thanks for reaching out! We'll respond within 24 hours.",
            "Your message has been received. We appreciate your interest in our products."
        ]
    },
    
    // Product Settings
    products: {
        defaultQuantity: 1,
        minQuantity: 1,
        maxQuantity: 99
    },
    
    // Business Template
    businessTemplate: "measurement"
};

// Export configuration
if (typeof module !== 'undefined' && module.exports) {
    module.exports = config;
} else {
    window.SensokartConfig = config;
}