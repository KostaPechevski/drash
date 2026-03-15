# 🎨 Drash - Visual Artist Portfolio

![Drash Portfolio Screenshot](screenshot.png)

A premium, dark-themed personal brand website for Drash, a multidisciplinary visual artist based in Skopje. Features a sophisticated black and gold aesthetic showcasing work across tattoo, murals, illustration, and merch.

## ✨ Features

### Design
- **Dark Premium Aesthetic**: Black dominant background with metallic gold accents
- **Bold Typography**: Cinzel display font for headings, Inter for body text
- **High Contrast Layout**: Elegant spacing and dramatic visual hierarchy
- **Subtle Animations**: Smooth fade-in effects and scroll reveals
- **Underground Vibe**: Artistic, confident, and professional

### Functionality
- **Bilingual Support**: EN / MK language toggle with full content translation
- **Dynamic Portfolio**: JavaScript automatically loads portfolio images
- **Smooth Scroll Navigation**: Seamless section transitions
- **Mobile Responsive**: Mobile-first design, fully responsive across all devices
- **Multi-Service Structure**: Clear presentation of tattoo, murals, illustration, and merch
- **Interactive Elements**: Hover effects with gold accents throughout
- **Scroll Animations**: Elements reveal on scroll with fade-up effect

### Sections
1. **Navigation Bar**: Logo, Instagram icon, menu links (Home, Services, Work, Contact), language toggle, mobile hamburger
2. **Hero Section**: Full-screen with artist background image, name, tagline, and dual CTAs
3. **Intro Section**: Brief multidisciplinary artist introduction with gold dividers
4. **Services Section**: 4-column grid showcasing Tattoo, Murals, Illustration, and Merch
5. **Featured Work**: Dynamically loaded portfolio grid (3-column responsive)
6. **CTA Section**: Strong call-to-action for commissions and collaborations
7. **Contact/Location**: Contact info and embedded Google Maps
8. **Footer**: Navigation links, social media, address, and copyright

## 🚀 Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- No build tools or dependencies required

### Quick Start
Simply open `index.html` in your browser - that's it!

### Local Development (Optional)
For a better development experience, use a local server:

```bash
# Python (if installed)
python -m http.server 8000

# Node.js (if installed)
npx serve

# Or just open index.html directly
```

### File Structure
```
drash/
├── index.html          # Main HTML structure
├── styles.css          # All styling and responsive design
├── script.js           # JavaScript functionality
├── logo.jpg            # Studio logo
├── images/
│   ├── drash.jpeg      # Hero background image
│   ├── drash-about.jpg # About section artist photo
│   └── portfolio/      # Portfolio images (1.jpg, 2.jpg, 3.jpg...)
└── README.md           # This file
```

## 📸 Adding New Portfolio Images

**Super Easy - Just 3 Steps:**

### 1. Name Your Images Sequentially
```
1.jpg
2.jpg
3.jpg
4.jpg
... and so on
```

### 2. Add Them to `images/portfolio/` Folder

### 3. Update the Count in `script.js`
Open `script.js` and find this line (around line 227):
```javascript
const totalImages = 9; // ⚠️ CHANGE THIS NUMBER when adding/removing images
```
Change `9` to your total number of images.

### 4. Refresh Your Browser
Done! Your new images will appear automatically.

**Settings You Can Change:**
```javascript
const visibleCount = 6; // Number of images to show initially (default: 6)
```

## 🎨 Customization

### Colors
Edit CSS variables in `styles.css`:
```css
:root {
    --bg-primary: #0c0c0c;      /* Main background */
    --gold: #d4af37;             /* Gold accent color */
    --text-primary: #ffffff;     /* Main text color */
}
```

### Content
- **Portfolio images**: Add numbered images to `images/portfolio/` (see above)
- **Update contact info**: Edit phone and address in `index.html` contact section
- **Modify translations**: Edit the `translations` object in `script.js`

### Typography
Change fonts by updating Google Fonts import in `index.html`:
```html
<link href="https://fonts.googleapis.com/css2?family=YOUR-FONT&display=swap" rel="stylesheet">
```

## 📱 Responsive Breakpoints

- **Desktop**: 1200px+
- **Tablet**: 768px - 992px
- **Mobile**: < 768px

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🚀 Deployment

### Static Hosting (Recommended)
Upload all files to any static hosting platform:

**Free Options:**
- **GitHub Pages**: Push to GitHub, enable Pages in settings
- **Netlify**: Drag & drop your folder or connect to Git
- **Vercel**: Deploy via CLI or connect to Git
- **Surge.sh**: Simple CLI deployment

**Shared Hosting:**
- Upload via FTP/SFTP
- Works on any hosting (no server-side code needed)

### No Backend Needed!
This is a pure static site - no PHP, Node.js, or databases required.

## 📍 Location & Contact

**Address:**
- **EN:** Blvd. Partizanski Odredi 82, Skopje 1000 (TC Antiko, Karposh 4)
- **MK:** Бул. Партизански Одреди 82, Скопје 1000 (ТЦ Антико, Карпош 4)

**Instagram:** [@drash.tattoo.studio](https://www.instagram.com/drash.tattoo.studio)

The site features an embedded Google Maps showing the exact studio location.

## 🎯 Performance

- **Vanilla JavaScript**: No framework overhead
- **Lazy Loading**: Portfolio images use native lazy loading
- **Optimized CSS**: Minimal animations for smooth performance
- **Mobile-First**: Optimized for all screen sizes
- **Lightweight**: Fast loading times

## 📄 License

All rights reserved © 2026 Drash Tattoo Studio

## 🤝 Support

For customization or technical support, contact the developer.

---

**Built with precision. Designed with passion.**
