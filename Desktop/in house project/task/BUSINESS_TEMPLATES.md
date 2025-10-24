# Business Templates Guide

The Sensokart platform now supports multiple business templates that can be easily switched to adapt the platform to different industries.

## Available Templates

### 1. Measurement & Testing (Default)
- **Template ID**: `measurement`
- **Industry**: Precision measurement instruments
- **Features**: Pressure gauges, temperature sensors, calibration tools
- **Theme**: Default blue theme

### 2. Electronics & Gadgets
- **Template ID**: `electronics`
- **Industry**: Consumer electronics and gadgets
- **Features**: Mobile phones, laptops, accessories
- **Theme**: Minimal theme with purple gradient

### 3. Fashion & Apparel
- **Template ID**: `fashion`
- **Industry**: Clothing and fashion accessories
- **Features**: Men's, women's, and kids wear
- **Theme**: Luxury theme with pink gradient

### 4. Food & Grocery
- **Template ID**: `grocery`
- **Industry**: Food delivery and grocery services
- **Features**: Fresh fruits, vegetables, dairy products
- **Theme**: Minimal theme with blue gradient

## How to Switch Templates

### Method 1: Visual Setup Tool
1. Click the gear icon (⚙️) in the bottom left corner of any page
2. Select your desired business template from the dropdown
3. Click "Save Configuration"
4. The page will reload with the new template applied

### Method 2: Direct Configuration
Update the `config.js` file:
```javascript
config.businessTemplate = "electronics"; // measurement, electronics, fashion, grocery
```

### Method 3: Programmatic Switching
Use the JavaScript API:
```javascript
applyBusinessTemplate("fashion");
```

## Customizing Templates

Each template can be further customized by modifying the `business-templates.js` file:

```javascript
const BusinessTemplates = {
    // Add new template
    mybusiness: {
        name: "My Business Type",
        config: {
            company: {
                name: "My Company",
                tagline: "My Company Tagline"
                // ... other company info
            },
            categories: [
                // Define your business categories
            ],
            services: [
                // Define your business services
            ]
        },
        theme: "luxury" // default, dark, minimal, luxury
    }
};
```

## Adding New Templates

1. Open `business-templates.js`
2. Add a new template object with your business details
3. Define categories and services specific to your business
4. Choose an appropriate theme
5. Save the file

## Template Components

Each template defines:
- **Company Information**: Name, tagline, contact details
- **Product Categories**: Industry-specific categories with icons
- **Services**: Business-specific services offered
- **Theme**: Visual theme that matches the industry

## Best Practices

1. **Consistency**: Keep category and service descriptions consistent with your industry
2. **Relevance**: Only include categories and services relevant to your business
3. **Branding**: Update company information to match your brand
4. **Visuals**: Use appropriate placeholder images for your industry
5. **Testing**: Test all templates to ensure proper functionality

## Support

For issues or questions about business templates:
- Check browser console for errors
- Ensure all template files are uploaded
- Verify template IDs match in configuration
- Confirm file permissions are set correctly