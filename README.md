# Modern Restaurant Website 🍽️

A beautiful, modern landing page for a restaurant built with React, Vite, and TailwindCSS. Perfect for finding real clients and showcasing your culinary offerings.

![Restaurant Landing Page](https://img.shields.io/badge/React-18.3.1-blue)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4.4-38B2AC)
![Vite](https://img.shields.io/badge/Vite-5.3.1-646CFF)

## ✨ Features

- **Hero Section** - Elegant branding with 5-star rating, call-to-action buttons, and impressive statistics
- **Menu Cards** - Organized menu categories (Pasta, Pizza, Wines, Desserts) with items and prices
- **Gallery** - Beautiful image grid with hover effects showing category and title
- **Location Map** - Embedded Google Maps with address, opening hours, and contact information
- **Contact Form** - Professional contact form with name, email, phone, and message fields
- **WhatsApp Integration** - Direct WhatsApp chat button with pre-filled reservation message
- **Responsive Design** - Fully responsive layout that works on all devices
- **Modern UI** - Clean, modern design with smooth animations and transitions

## 🚀 Tech Stack

- **React 18** - Modern React with hooks
- **Vite** - Lightning-fast build tool and dev server
- **TailwindCSS** - Utility-first CSS framework
- **Lucide React** - Beautiful icon library
- **Google Fonts** - Playfair Display & Inter fonts

## 📦 Installation

1. Clone the repository:
```bash
git clone https://github.com/KHAIRIBO/modern-restaurant-website.git
cd modern-restaurant-website
```

2. Install dependencies:
```bash
npm install
```

## 🛠️ Development

Start the development server:
```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) to view it in your browser.

## 🏗️ Build

Build for production:
```bash
npm run build
```

Preview production build:
```bash
npm run preview
```

## 📝 Customization

### Change Restaurant Details

Edit the following files to customize for your restaurant:

- **src/components/Hero.jsx** - Update hero section content
- **src/components/Menu.jsx** - Modify menu items and prices
- **src/components/Gallery.jsx** - Replace gallery images
- **src/components/Location.jsx** - Update address, hours, and map location
- **src/components/Contact.jsx** - Change contact information and WhatsApp number

### Customize Colors

Edit `tailwind.config.js` to change the color scheme:

```javascript
theme: {
  extend: {
    colors: {
      primary: '#D97706',  // Main brand color
      secondary: '#1F2937', // Secondary color
      accent: '#FEF3C7',    // Accent color
    },
  },
}
```

## 📱 Features Breakdown

### Hero Section
- Restaurant name and tagline
- 5-star rating display
- Call-to-action buttons (View Menu, Reserve Table)
- Statistics (Years Experience, Signature Dishes, Happy Customers)

### Menu Section
- 4 menu categories with icons
- Each category has 3 items with descriptions and prices
- Hover effects on menu cards

### Gallery Section
- 6-image responsive grid
- Hover overlay with category and title
- Smooth zoom effect on hover

### Location Section
- Address with MapPin icon
- Opening hours with Clock icon
- Phone number with Phone icon
- Embedded Google Maps

### Contact Section
- WhatsApp button with direct chat link
- Email button with mailto link
- Contact form with validation
- Footer with copyright

## 🌐 Deployment

This project can be easily deployed to:

- **Vercel** - `vercel deploy`
- **Netlify** - Connect your GitHub repository
- **GitHub Pages** - Use GitHub Actions for automatic deployment

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 📧 Contact

For questions or support, please open an issue on GitHub or contact via the form on the website.

---

Built with ❤️ using React and TailwindCSS 
