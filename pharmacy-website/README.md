# MediCare - Online Pharmacy Website

A comprehensive web-based platform for ordering medicines online with features including product browsing, search functionality, shopping cart, and order management.

## Features

### Core Functionality
- **Product Browsing**: Browse medicines by categories
- **Search Functionality**: Search by medicine name, category, or symptoms
- **Shopping Cart**: Add/remove items with quantity management
- **User Authentication**: Login/register system with local storage
- **Responsive Design**: Mobile-friendly interface

### Product Features
- **Medicine Catalog**: Complete list of available medicines
- **Categories**: Pain Relief, Antibiotics, Allergy, Diabetes, Vitamins
- **Prescription Indicators**: Clear indication of prescription requirements
- **Product Details**: Price, description, and usage information

### User Experience
- **Fast Search**: Real-time search results
- **Cart Persistence**: Cart items saved in local storage
- **Order Summary**: Detailed pricing with shipping costs
- **Professional Design**: Medical-themed clean interface

## File Structure

```
pharmacy-website/
├── index.html              # Homepage with featured products
├── products.html           # All medicines with filters
├── cart.html              # Shopping cart page
├── login.html             # User login page
├── register.html          # User registration page
├── checkout.html          # Order checkout page
├── css/
│   └── styles.css         # Main stylesheet
├── js/
│   ├── app.js            # Main application logic
│   ├── products.js       # Product data and cart functionality
│   └── auth.js           # Authentication system
└── README.md             # This file
```

## Getting Started

1. **Open the Website**: Simply open `index.html` in your web browser
2. **Browse Products**: Visit `products.html` to see all available medicines
3. **Add to Cart**: Click "Add to Cart" on any product
4. **View Cart**: Click the cart icon to view your items
5. **Checkout**: Proceed to checkout when ready to order

## Technical Details

### Technologies Used
- **HTML5**: Semantic markup
- **CSS3**: Responsive design with Flexbox and Grid
- **JavaScript**: ES6+ features, local storage
- **Font Awesome**: Icons for better UX

### Browser Support
- Chrome (recommended)
- Firefox
- Safari
- Edge

### Local Storage Structure
- `cart`: Array of cart items
- `currentUser`: Logged-in user information
- `users`: Registered users database

## Features in Detail

### Search System
- Real-time search as you type
- Search by medicine name, category, or description
- URL-based search parameters

### Cart Management
- Add/remove items
- Update quantities
- Persistent storage
- Price calculations

### User System
- Registration with email validation
- Login/logout functionality
- User profile management

## Future Enhancements
- Payment gateway integration
- Real-time inventory management
- Prescription upload functionality
- Order tracking system
- Admin panel for medicine management
- Email notifications
- Mobile app version

## Usage Instructions

1. **Homepage**: Browse featured medicines and categories
2. **Products Page**: Use filters to find specific medicines
3. **Cart Page**: Review items and proceed to checkout
4. **Login**: Create account or login to place orders

## Security Notes
- All data stored locally in browser
- No actual payment processing
- For demonstration purposes only

## Support
For any issues or questions, please contact support@medicare.com
