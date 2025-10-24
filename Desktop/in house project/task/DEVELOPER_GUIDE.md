# Sensokart Developer Guide

This guide explains how to easily modify and extend the Sensokart ecommerce platform.

## Project Structure

```
task/
├── index.html          # Homepage
├── about.html          # About page
├── contact.html        # Contact page
├── careers.html        # Careers page
├── policies.html       # Policies page
├── categories.html     # Product categories page
├── subcategory.html    # Product subcategory page
├── admin*.html         # Admin panel pages
├── styles.css          # Main stylesheet
├── script.js           # Main JavaScript functionality
├── config.js           # Configuration settings
├── utils.js            # Utility functions
└── README.md           # Project overview
```

## Easy Modification Points

### 1. Configuration (`config.js`)

All configurable settings are in `config.js`. To modify:

```javascript
// Company Information
config.company.name = "Your Company Name";
config.company.email = "your@email.com";

// Social Media
config.social.facebook = "https://facebook.com/yourpage";

// Google Services
config.google.analyticsId = "YOUR-GA4-ID";

// Business Template
config.businessTemplate = "electronics"; // measurement, electronics, fashion, grocery
```

### 2. Business Templates (`business-templates.js`)

Predefined business templates for different industries:

- `measurement` - Measurement & Testing (default)
- `electronics` - Electronics & Gadgets
- `fashion` - Fashion & Apparel
- `grocery` - Food & Grocery

To apply a template:
```javascript
applyBusinessTemplate("electronics");
```

### 3. Styling (`styles.css`)

Follow the existing pattern for consistent design:

- Use gradient backgrounds for sections
- Apply 20px border-radius for rounded corners
- Add soft shadows with `box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);`
- Implement smooth hover transitions

### 3. Functionality (`utils.js`)

Reusable functions are available:

```javascript
// Show notifications
NotificationUtils.show("Message", "success");

// DOM manipulation
const element = DOMUtils.get("#selector");
DOMUtils.on(element, "click", handler);

// Form validation
if (FormUtils.validateRequired("form-id")) { ... }

// Analytics tracking
AnalyticsUtils.trackEvent("Category", "Action", "Label");
```

## Adding New Features

### 1. New Page
1. Copy an existing HTML page as template
2. Update the content sections
3. Add to navigation in header
4. Link in footer if needed

### 2. New Product Category
1. Update `categories.html` with new category
2. Create subcategory page or update links
3. Add to admin category management

### 3. New Admin Section
1. Copy an existing admin page
2. Update functionality
3. Add to admin navigation
4. Implement required JavaScript

## Google Services Integration

### Google Analytics
Update `config.js` with your GA4 Measurement ID:
```javascript
config.google.analyticsId = "G-XXXXXXXXXX";
```

### Google Maps
Update `config.js` with your API key:
```javascript
config.google.mapsApiKey = "YOUR_API_KEY";
```

### Google Translate
Supported languages can be modified in `config.js`:
```javascript
config.google.translateLanguages = "en,es,fr,de,it,pt,ru,zh,ja,ko";
```

## Customization Examples

### Changing Colors
Update color variables in `styles.css`:
```css
.btn.primary {
    background: linear-gradient(120deg, #your-color 0%, #your-dark-color 100%);
}
```

### Adding New Notification Type
In `utils.js`, extend the notification function:
```javascript
case 'custom':
    notification.style.backgroundColor = '#your-color';
    break;
```

### Modifying Chat Responses
Update in `config.js`:
```javascript
config.chat.responses = [
    "Your custom response 1",
    "Your custom response 2"
];
```

## Best Practices

1. **Consistency**: Follow existing code patterns
2. **Modularity**: Use utility functions instead of duplicating code
3. **Configuration**: Put customizable values in `config.js`
4. **Documentation**: Comment new features
5. **Testing**: Test on different screen sizes
6. **Performance**: Optimize images and minimize HTTP requests

## Deployment

1. Update Google service IDs in `config.js`
2. Test all functionality locally
3. Upload all files to your web server
4. Verify all links work correctly

## Support

For issues or questions:
- Check browser console for errors
- Ensure all files are uploaded
- Verify Google API keys are correct
- Confirm file permissions are set correctly