<img src="brand/logo-mark.svg" alt="Mihikalicious logo" width="96">

# Mihikalicious Portfolio

A modern, elegant portfolio website for Mihikalicious - Melbourne Mum showcasing family lifestyle content, brand collaborations, and creative work.

**Live Site**: [mihikalicious.co](https://mihikalicious.co)

## ✨ Features

- **Modern Design**: Neutral portfolio layout set in Familjen Grotesk
- **Reusable**: All personal content, colours and metadata live in one file, `src/data/site.js`
- **Responsive Layout**: Fully responsive across all devices (desktop, tablet, mobile)
- **Logo**: An "m" that is also two sisters side by side, used in the menu, footer, browser tab and phone icons
- **Work Showcase**: Brand reels that open with sound, and a wall of labelled product photos
- **Brand Collaborations**: Logo grid of brand partnerships
- **Rate Card**: Professional pricing for 6 content creation services
- **Contact Form**: Integrated contact form with Web3Forms API
- **Google Analytics**: Track visitor engagement and conversions
- **SEO Optimized**: Meta tags, Open Graph, and Twitter Card support
- **GitHub Pages Deployment**: Automated CI/CD deployment via GitHub Actions
- **Performance Optimized**: Code splitting, lazy loading, and minification

## 🚀 Quick Start

### Prerequisites

- **Node.js**: 24.x (set in `.nvmrc`, so `nvm use` picks it up)
- **npm**: 9.x or higher
- **Git**: Latest version

### Installation

1. **Clone the repository**:
```bash
git clone https://github.com/yourusername/mihikalicious.git
cd mihikalicious
```

2. **Install dependencies**:
```bash
npm install
```

3. **Start development server**:
```bash
npm run dev
```

The website will be available at `http://localhost:5173`

4. **Build for production**:
```bash
npm run build
```

5. **Preview production build**:
```bash
npm run preview
```

## 📁 Project Structure

```
mihikalicious/
├── .github/
│   ├── dependabot.yml          # Monthly package and action updates
│   └── workflows/
│       └── deploy.yml          # Checks pull requests, publishes main
├── brand/                      # Logo files for social profiles and documents
├── public/
│   ├── .nojekyll               # GitHub Pages configuration
│   ├── CNAME                   # Custom domain configuration
│   ├── favicon.svg             # Logo mark, also used in the menu and footer
│   ├── icon-*.png              # Phone icons, with apple-touch-icon.png
│   └── og-image.jpg            # Image shown when the site is shared
├── src/
│   ├── assets/
│   │   └── images/
│   │       ├── profilepic.jpg  # Hero photo original (site uses the -800/-1400 .webp copies)
│   │       ├── aboutme.jpg     # About photo original (site uses the -800/-1400 .webp copies)
│   │       ├── brands/         # Brand logos
│   │       └── work/           # Reels and photos
│   ├── data/
│   │   ├── site.js             # All site content, colours and metadata
│   │   └── derived.js          # Menu, image lookup and links built from site.js
│   ├── components/
│   │   ├── Navbar.jsx          # Fixed navigation bar
│   │   ├── Navbar.css
│   │   ├── Hero.jsx            # Opening section with reels
│   │   ├── Hero.css
│   │   ├── About.jsx           # About me section
│   │   ├── About.css
│   │   ├── Gallery.jsx         # Photo wall
│   │   ├── Gallery.css
│   │   ├── Brands.jsx          # Brand collaborations
│   │   ├── Brands.css
│   │   ├── Reasons.jsx         # Why brands work with us
│   │   ├── Reasons.css
│   │   ├── Photo.jsx           # Image in two sizes
│   │   ├── RateCard.jsx        # Pricing information
│   │   ├── RateCard.css
│   │   ├── Contact.jsx         # Contact form
│   │   ├── Contact.css
│   │   ├── Footer.jsx          # Footer with credits
│   │   └── Footer.css
│   ├── hooks/
│   │   └── useAnalytics.js     # Google Analytics integration
│   ├── App.jsx                 # Main app component
│   ├── main.jsx                # React entry point
│   ├── index.css               # Global styles & CSS variables
│   └── fit-screen.css          # One section per screen on desktop
├── .gitignore                  # Git ignore rules
├── .nvmrc                      # Node version
├── CUSTOM_DOMAIN_SETUP.md      # Custom domain setup guide
├── DEPLOYMENT_READY.md         # Deployment checklist
├── GOOGLE_ANALYTICS_SETUP.md   # Analytics guide
├── eslint.config.js            # ESLint configuration
├── index.html                  # HTML template
├── package.json                # Dependencies & scripts
├── vite.config.js              # Vite configuration
└── README.md                   # This file
```

## 🛠️ Tech Stack

### Frontend
- **React**: 19 - UI library
- **Vite**: 8 - Build tool & dev server
- **React Icons**: 4.12.0 - Icon library

### Styling
- **CSS3**: Modern CSS with custom properties
- **Google Fonts**: Familjen Grotesk
- **Responsive Design**: Mobile-first approach

### Integrations
- **Web3Forms**: Contact form API
- **Google Analytics 4**: User tracking & analytics

### Development
- **ESLint**: Code linting
- **Git**: Version control
- **GitHub Actions**: CI/CD pipeline

### Deployment
- **GitHub Pages**: Static site hosting
- **Custom Domain**: Optional CNAME support

## 📝 Configuration

### Site Content and Settings

Everything is set in `src/data/site.js`, including the Google Analytics ID (`meta.googleAnalyticsId`). The site needs no environment variables or GitHub secrets.

### Vite Configuration

The `vite.config.js` includes:
- Base path configuration for GitHub Pages
- Code splitting for optimized loading
- Filling in `index.html` and the phone icon manifest from `src/data/site.js`

## 🚀 Deployment

### Custom Domain Setup

This site is configured to use the custom domain **mihikalicious.co**.

**DNS Configuration Required**:

Add these A records at your domain registrar:

```
Type: A, Name: @, Value: 185.199.108.153
Type: A, Name: @, Value: 185.199.109.153
Type: A, Name: @, Value: 185.199.110.153
Type: A, Name: @, Value: 185.199.111.153
```

**GitHub Pages Settings**:
1. Go to Settings → Pages and set **Source** to **GitHub Actions**
2. Custom domain: `mihikalicious.co`
3. Enable "Enforce HTTPS" after DNS verification

See [CUSTOM_DOMAIN_SETUP.md](CUSTOM_DOMAIN_SETUP.md) for detailed instructions.

### Automatic Deployment

[deploy.yml](.github/workflows/deploy.yml) runs in these cases:

- **Pull request to `main`**: checks that the site builds. Nothing is published
- **Push to `main`**: builds and publishes.
- **By hand**: Actions → Build and deploy → Run workflow

Dependabot opens monthly pull requests for package and action updates.

**Deployment Process**:

1. **Push to Main**:
   ```bash
   git add .
   git commit -m "Update website"
   git push origin main
   ```

2. **GitHub Actions** builds and deploys automatically

3. **Access Your Site**:
   - Primary: `https://mihikalicious.co`
   - GitHub Pages: `https://yourusername.github.io/repo-name/` (redirects to custom domain)

### Manual Build

```bash
# Build the project
npm run build

# Preview production build locally
npm run preview

# The dist/ folder contains the production build
```

## 📱 Website Sections

1. **Hero** - headline for brands and a row of looping reels. Clicking one opens the full video with sound
2. **Brands** - logo grid, ending in a "Your brand next?" link
3. **Work** - labelled photos, with a link to Instagram
4. **Why brands work with us** - reasons
5. **About** - story beside a portrait
6. **Rates** - services and prices. Choosing one starts the contact message
7. **Contact** - contact details and a Web3Forms form
8. **Footer** - copyright, Instagram link and optional creator credit

On landscape screens at least 1000 x 640px, each section fills one screen and scrolling snaps between them. This lives in `src/fit-screen.css`; remove its import from `src/main.jsx` to turn it off.

## 🎨 Customization

### Using this site for someone else

1. Edit `src/data/site.js`: name, headline, reels, photos, reasons, story, brands, rates, contact details, colours, page title and analytics ID. An empty `brands` or `rates` list removes that section and its menu link
2. Replace the photos and logos in `src/assets/images`
3. Replace the logo (`public/favicon.svg`, also shown in the menu and footer), `public/apple-touch-icon.png`, the three `public/icon-*.png` files and `public/og-image.jpg`
4. Change the domain in **Settings → Pages → Custom domain**

The font is loaded in `index.html` and assigned in `src/index.css`.

### Images & Media

**Profile and About Images**: `src/assets/images/profilepic-*.webp` and `aboutme-*.webp`
- To replace a photo, export it as WebP at 800px and 1400px wide using the same file names

**Reels**: `src/assets/images/work/`, three files per reel. With [ffmpeg](https://ffmpeg.org) and a vertical video:
```bash
# Full video, opened on click
ffmpeg -i source.mp4 -vf scale=540:-2 -c:v libx264 -crf 28 -pix_fmt yuv420p -c:a aac -b:a 96k -movflags +faststart name.mp4
# Silent 7 second loop starting at 14s
ffmpeg -ss 14 -t 7 -i source.mp4 -an -vf "scale=400:-2,fps=24" -c:v libx264 -crf 30 -pix_fmt yuv420p -movflags +faststart name-preview.mp4
# First frame of the loop
ffmpeg -i name-preview.mp4 -frames:v 1 -q:v 5 name-poster.jpg
```

**Work Photos**: `src/assets/images/work/*.webp`, listed under `photos` in `src/data/site.js`. `size: 'large'` or `'tall'` makes a tile bigger; the grid has no gaps when the tiles add up to a multiple of 4 (large counts as 4, tall as 2)

**Link Preview Image**: `public/og-image.jpg` (1200x630px)

**Brand Logos**: `src/assets/images/brands/*.png`
- Format: PNG. If the file has a coloured background, set the matching `tile` colour in `src/data/site.js`
- Recommended: 400x400px, square

**Favicon**: `public/favicon.svg`
- Current: The logo mark. Files for other uses, such as social profiles, are in `brand/`
- Customize the SVG to change colors or letter

## 📊 Analytics & Tracking

### Google Analytics 4 Integration

The site includes comprehensive GA4 tracking via `src/hooks/useAnalytics.js`.

**Events Tracked**:
- **Page Views**: Automatic on load
- **Section Views**: When user scrolls to each section
- **Reels**: When someone opens a full reel, with the brand name
- **External Links**: Instagram clicks in Work and Contact
- **Form Submissions**: Contact form success/failure
- **User Engagement**: Time on page, scroll depth

**Setup**:
1. Create a GA4 property at [analytics.google.com](https://analytics.google.com)
2. Get your Measurement ID (format: G-XXXXXXXXXX)
3. Set it as `googleAnalyticsId` under `meta` in `src/data/site.js`. An empty value (`''`) turns analytics off
4. Analytics will automatically initialize on page load

**Custom Events**:
```javascript
import { trackEvent } from './hooks/useAnalytics'

// Track custom events
trackEvent('button_click', { button_name: 'CTA' })
```

## 🔧 Development

### Available Scripts

```bash
# Start development server (http://localhost:5173)
npm run dev

# Build for production (outputs to dist/)
npm run build

# Preview production build locally
npm run preview

# Lint code (if ESLint is configured)
npm run lint
```

### Development Tips

**Hot Module Replacement (HMR)**:
- Changes to React components update instantly
- CSS changes apply without page reload

**Browser DevTools**:
- React DevTools extension recommended
- Check Console for any errors or warnings

**Performance**:
- Images are lazy-loaded in Gallery
- Code splitting for vendor and icons
- Minification and tree-shaking in production

**Debugging**:
- Source maps disabled in production for security
- Enable in `vite.config.js` if needed: `sourcemap: true`

### Code Structure Best Practices

- **Components**: One component per file
- **Styles**: Co-located CSS files with components
- **Assets**: Organized by type (images, videos)
- **Hooks**: Reusable logic in custom hooks
- **Constants**: Define in component or separate file

## 🐛 Troubleshooting

### Common Issues

**Issue**: Videos not playing
- **Solution**: Ensure videos are in MP4 format with H.264 codec
- Check the `reels` file names in `src/data/site.js`

**Issue**: Images not loading
- **Solution**: Verify image paths are correct
- Images in `src/assets` need to be imported
- Images in `public/` are referenced with `/filename`

**Issue**: Deployment fails
- **Solution**: Check GitHub Actions logs
- Verify `base` path in `vite.config.js` matches repo name
- Ensure all dependencies are in `package.json`

**Issue**: Styles not applying
- **Solution**: Check CSS import order in components
- Verify CSS variables are defined in `index.css`
- Clear browser cache

**Issue**: Analytics not tracking
- **Solution**: Verify `googleAnalyticsId` in `src/data/site.js`
- Check browser console for GA errors
- Ensure ad blockers are disabled for testing

### Getting Help

- Check [Vite Documentation](https://vitejs.dev/)
- Check [React Documentation](https://react.dev/)
- Review GitHub Issues in this repository

## 🚀 Performance

### Optimization Features

- **Code Splitting**: Vendor and icons in separate chunks
- **Lazy Loading**: Images load as they enter viewport
- **Minification**: CSS and JS minified in production
- **Tree Shaking**: Unused code removed
- **Asset Optimization**: Images and videos optimized
- **Caching**: Static assets cached by browser

### Performance Metrics

- **First Contentful Paint**: < 1.5s
- **Time to Interactive**: < 3.5s
- **Lighthouse Score**: 90+ (Performance, Accessibility, Best Practices, SEO)

### Tips for Better Performance

1. Compress images before uploading (use TinyPNG, ImageOptim)
2. Keep videos under 10MB each
3. Use WebP format for images (with JPG fallback)
4. Minimize custom fonts (currently using 2 font families)
5. Enable CDN for faster global delivery

## 📄 License

This project is private and proprietary.

© 2026 Mihikalicious. All rights reserved.

## 👤 Contact & Support

### Mihikalicious

- **Email**: [pinaki.kashyap1988@gmail.com](mailto:pinaki.kashyap1988@gmail.com)
- **Instagram**: [@mihikalicious](https://www.instagram.com/mihikalicious/)
- **Location**: Melbourne, Australia

### Website Creator

- **Portfolio**: [anuragvaidhya.com](https://anuragvaidhya.com)
- **GitHub**: [@anuragvaidhya](https://github.com/anuragvaidhya)

## 🙏 Acknowledgments

### Design & Inspiration
- Modern portfolio design principles
- Minimalist UI/UX patterns
- Elegant typography combinations

### Technologies & Tools
- [React](https://react.dev/) - UI library
- [Vite](https://vitejs.dev/) - Build tool
- [React Icons](https://react-icons.github.io/react-icons/) - Icon library
- [Google Fonts](https://fonts.google.com/) - Familjen Grotesk
- [Web3Forms](https://web3forms.com/) - Contact form API
- [Google Analytics](https://analytics.google.com/) - Analytics platform
- [GitHub Pages](https://pages.github.com/) - Hosting platform

### Special Thanks
- Design inspiration from modern content creator portfolios
- Community feedback and suggestions
- Open source contributors

## 📚 Additional Resources

- [Vite Documentation](https://vitejs.dev/guide/)
- [React Documentation](https://react.dev/learn)
- [CSS Custom Properties Guide](https://developer.mozilla.org/en-US/docs/Web/CSS/Using_CSS_custom_properties)
- [GitHub Pages Documentation](https://docs.github.com/en/pages)
- [Google Analytics 4 Guide](https://support.google.com/analytics/answer/10089681)

## 🔄 Version History

### v1.0.0 (Current)
- ✅ Initial release
- ✅ 7 main sections (Hero, About, Gallery, Brands, Rates, Contact, Footer)
- ✅ Responsive design for all devices
- ✅ Google Analytics integration
- ✅ Custom favicon with "M" logo
- ✅ GitHub Actions deployment
- ✅ Web3Forms contact integration
- ✅ Video gallery with 4 videos + 8 photos
- ✅ 10 brand collaborations showcase
- ✅ SEO optimized with meta tags

---

**Made with ❤️ by [anuragvaidhya.com](https://anuragvaidhya.com)**

*Last Updated: February 2026*
