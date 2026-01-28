# The Golden Fork - Premium Restaurant Website

An elegant, dark-themed fine dining restaurant website built for **The Golden Fork**. This single-page application features a luxury aesthetic, interactive menu, and a functional reservation management system.

## ✨ Features

- **Luxury Branding**: Charcoal and Gold color palette with premium typography.
- **Dynamic Menu**: Categorized menu viewing (Appetizers, Mains, Wines) with smooth tab transitions.
- **Reservation System**: High-fidelity booking form and simulation.
- **Image Gallery**: Visual showcase using high-quality Unsplash assets.
- **Fully Responsive**: Optimized for desktop, tablet, and mobile viewing.
- **Framer Motion Animations**: Sophisticated scroll entrances and hover effects.

## 🛠️ Tech Stack

- **Framework**: React 18+
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Build Tool**: Vite

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or newer)
- npm or yarn

### Installation

1. Install dependencies:
    `npm install`

2. Start the development server:
    `npm run dev`

3. Build for production:
    `npm run build`

## 📁 Project Structure

- `src/components/`: Modular UI components (Hero, Navbar, Menu, etc.)
- `src/constants/data.js`: Centralized data store for menu items, gallery images, and contact details.
- `src/index.css`: Global styles including custom fonts and Tailwind directives.
- `tailwind.config.js`: Custom theme configurations for gold-toned branding.

## 🎨 Theme Customization

To change the gold accent color or charcoal background, update the `theme.extend.colors` section in `tailwind.config.js`.

To update menu items or pricing, simply modify the objects in `src/constants/data.js`.

## 📝 Usage Notes

- **Reservations**: The booking form is currently a frontend-only simulation with validation and success states.
- **Images**: All images are served via Unsplash CDN and are optimized for fast loading.
- **Fonts**: Uses "Playfair Display" for headers and "Inter" for body text via Google Fonts.
