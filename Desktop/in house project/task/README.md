# Sensokart - Ecommerce Platform

A complete ecommerce platform for precision measurement and testing solutions.

## Features

### User Modules
- Search for products
- Update product quantities
- Send enquiries via WhatsApp and Email
- Share products on social media, WhatsApp, and Email
- Contact the company through the contact page

### Admin Modules
- Define categories and subcategories
- Manage brands
- Add/edit products with all details
- View and manage product enquiries
- View and manage contact messages
- Add/edit website pages

## Pages Included

1. **Homepage** - [index.html](index.html)
2. **About Us** - [about.html](about.html)
3. **Product Categories** - [categories.html](categories.html)
4. **Contact Us** - [contact.html](contact.html)
5. **Careers** - [careers.html](careers.html)
6. **Policies** - [policies.html](policies.html)
7. **Admin Login** - [admin-login.html](admin-login.html)
8. **Admin Dashboard** - [admin.html](admin.html)
9. **Admin Categories** - [admin-categories.html](admin-categories.html)
10. **Admin Products** - [admin-products.html](admin-products.html)
11. **Admin Enquiries** - [admin-enquiries.html](admin-enquiries.html)
12. **Admin Contact Messages** - [admin-contact.html](admin-contact.html)
13. **Admin Pages** - [admin-pages.html](admin-pages.html)

## How to Run

1. Navigate to the project directory
2. Start a local server:
   ```bash
   python -m http.server 8000
   ```
3. Open your browser and go to `http://localhost:8000`

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Font Awesome Icons

## Interactive Features

- Product search functionality
- Add to cart simulation
- WhatsApp and Email sharing
- Contact form submission
- Product quantity adjustment
- Enquiry submission via WhatsApp or Email
- Admin panel for managing the entire platform

## Admin Credentials

- Username: `admin`
- Password: `admin123`

## Customization

To customize the platform:
1. Update the content in HTML files
2. Modify styles in [styles.css](styles.css)
3. Enhance functionality in [script.js](script.js)
4. Use the visual setup tool (click the gear icon in the bottom left)
5. Switch between business templates for different industries

## Business Templates

The platform supports multiple business templates that can be easily switched:

- **Measurement & Testing** (default) - For precision measurement instruments
- **Electronics & Gadgets** - For electronic products and gadgets
- **Fashion & Apparel** - For clothing and fashion accessories
- **Food & Grocery** - For food delivery and grocery services

Use the setup tool to switch between templates or modify `config.js` directly.

## Notes

This is a frontend-only implementation. In a production environment, you would need to integrate with a backend server for:
- User authentication
- Database management
- Payment processing
- Email sending
- Real-time updates

## Author

Sensokart Team

## License

This project is for demonstration purposes only.