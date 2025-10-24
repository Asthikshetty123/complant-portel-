// Sensokart Utility Functions
// Reusable helper functions for the entire application

// DOM Utilities
const DOMUtils = {
    // Get element by selector
    get: (selector) => document.querySelector(selector),
    
    // Get all elements by selector
    getAll: (selector) => document.querySelectorAll(selector),
    
    // Create element with attributes
    createElement: (tag, attributes = {}, text = '') => {
        const element = document.createElement(tag);
        Object.keys(attributes).forEach(key => {
            element.setAttribute(key, attributes[key]);
        });
        if (text) element.textContent = text;
        return element;
    },
    
    // Add event listener
    on: (element, event, handler) => {
        if (element) element.addEventListener(event, handler);
    },
    
    // Add event listener to multiple elements
    onAll: (selector, event, handler) => {
        DOMUtils.getAll(selector).forEach(element => {
            DOMUtils.on(element, event, handler);
        });
    }
};

// Notification Utilities
const NotificationUtils = {
    // Show notification with type
    show: (message, type = 'info') => {
        // Remove existing notifications
        const existing = DOMUtils.get('.notification');
        if (existing) existing.remove();
        
        // Create notification element
        const notification = DOMUtils.createElement('div', {
            class: `notification notification-${type}`
        });
        
        notification.textContent = message;
        
        // Apply styles
        Object.assign(notification.style, {
            position: 'fixed',
            bottom: '20px',
            right: '20px',
            color: 'white',
            padding: '15px 20px',
            borderRadius: '5px',
            zIndex: '1000',
            boxShadow: '0 2px 10px rgba(0,0,0,0.2)',
            opacity: '0',
            transition: 'opacity 0.3s',
            maxWidth: '300px'
        });
        
        // Set color based on type
        switch(type) {
            case 'success':
                notification.style.backgroundColor = '#28a745';
                break;
            case 'error':
                notification.style.backgroundColor = '#dc3545';
                break;
            case 'warning':
                notification.style.backgroundColor = '#ffc107';
                notification.style.color = '#212529';
                break;
            default:
                notification.style.backgroundColor = '#007bff';
        }
        
        // Add to document
        document.body.appendChild(notification);
        
        // Fade in
        setTimeout(() => {
            notification.style.opacity = '1';
        }, 10);
        
        // Remove after duration
        setTimeout(() => {
            notification.style.opacity = '0';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }
};

// Form Utilities
const FormUtils = {
    // Validate required fields
    validateRequired: (formId) => {
        const form = DOMUtils.get(`#${formId}`);
        if (!form) return false;
        
        const requiredFields = form.querySelectorAll('[required]');
        for (let field of requiredFields) {
            if (!field.value.trim()) {
                NotificationUtils.show(`Please fill in the ${field.name || field.id} field`, 'warning');
                field.focus();
                return false;
            }
        }
        return true;
    },
    
    // Reset form
    reset: (formId) => {
        const form = DOMUtils.get(`#${formId}`);
        if (form) form.reset();
    }
};

// Analytics Utilities
const AnalyticsUtils = {
    // Track event
    trackEvent: (category, action, label) => {
        if (typeof gtag !== 'undefined') {
            gtag('event', action, {
                'event_category': category,
                'event_label': label
            });
        }
    },
    
    // Track page view
    trackPageView: (page) => {
        if (typeof gtag !== 'undefined') {
            gtag('config', window.SensokartConfig?.google?.analyticsId || 'GA_MEASUREMENT_ID', {
                'page_path': page
            });
        }
    }
};

// Chat Utilities
const ChatUtils = {
    // Add message to chat
    addMessage: (text, type) => {
        const messagesContainer = DOMUtils.get('.chat-messages');
        if (!messagesContainer) return;
        
        const messageDiv = DOMUtils.createElement('div', {
            class: `message ${type}`
        });
        
        const now = new Date();
        const timeString = `${now.getHours()}:${now.getMinutes() < 10 ? '0' : ''}${now.getMinutes()}`;
        
        messageDiv.innerHTML = `
            <div class="message-text">${text}</div>
            <div class="message-time">${timeString}</div>
        `;
        
        messagesContainer.appendChild(messageDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    },
    
    // Get random response
    getRandomResponse: () => {
        const responses = window.SensokartConfig?.chat?.responses || [
            "Thank you for your message! Our team will get back to you shortly.",
            "We've received your enquiry. One of our specialists will contact you soon.",
            "Thanks for reaching out! We'll respond within 24 hours.",
            "Your message has been received. We appreciate your interest in our products."
        ];
        return responses[Math.floor(Math.random() * responses.length)];
    }
};

// Export utilities
window.DOMUtils = DOMUtils;
window.NotificationUtils = NotificationUtils;
window.FormUtils = FormUtils;
window.AnalyticsUtils = AnalyticsUtils;
window.ChatUtils = ChatUtils;