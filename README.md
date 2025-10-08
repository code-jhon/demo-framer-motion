# Framer Motion Profile Demo

A modern, responsive profile page built with React, Vite, and Framer Motion, featuring smooth animations and an elegant dark theme.

🔗 **Repository**: [https://github.com/code-jhon/demo-framer-motion](https://github.com/code-jhon/demo-framer-motion)

## 📺 Live Demo

View the live application: [Demo Framer Motion Profile](https://demo-framer-motion.vercel.app) *(Deploy to see live URL)*

## 🚀 Project Overview

This is an interactive profile page showcasing advanced Framer Motion animations with a professional design. The page features a coin-flip animation effect on the profile image, smooth page transitions, and a carefully curated color palette for optimal visual appeal.

## 🛠️ Technologies Used

- **React 19.1.1** - Modern React with latest features
- **Framer Motion 12.23.22** - Advanced animations and interactions
- **Vite 7.1.7** - Fast build tool and development server
- **CSS3** - Custom styling with CSS variables
- **ESLint** - Code quality and consistency

## 🎨 Design Features

### Color Palette
The design uses a sophisticated color scheme from [ColorHunt](https://colorhunt.co/palette/21344854779294b4c1ecefca):
- **Dark Navy**: `#213448` - Primary background and text
- **Medium Blue**: `#547792` - UI elements and accents
- **Light Blue**: `#94B4C1` - Secondary backgrounds
- **Light Cream**: `#ECEFCA` - Text on dark backgrounds

### Key Features
- 🎯 **Responsive Design** - Optimized for all device sizes (480px, 768px, 1024px, 1440px)
- 🌙 **Dark Theme** - Modern dark background with excellent contrast
- 🎭 **Coin Flip Animation** - Interactive profile image with 3D rotation effect
- ⚡ **Smooth Transitions** - Staggered animations and spring physics
- 📱 **Mobile-First** - Progressive enhancement approach
- ♿ **Accessible** - Proper contrast ratios and semantic HTML

## 🏗️ Project Structure

```
framer-motion-demo/
├── public/
│   ├── profile.jpeg          # Profile image
│   └── vite.svg
├── src/
│   ├── App.jsx               # Main application component
│   ├── App.css               # Base application styles
│   ├── ProfilePage.jsx       # Main profile component with animations
│   ├── ProfilePage.css       # Profile page styles with responsive design
│   ├── index.css             # Global styles and CSS variables
│   └── main.jsx              # Application entry point
├── package.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone git@github.com:code-jhon/demo-framer-motion.git
cd demo-framer-motion
```

2. **Install dependencies**
```bash
npm install
# or
yarn install
```

3. **Start development server**
```bash
npm run dev
# or
yarn dev
```

4. **Open your browser**
Navigate to `http://localhost:5173` to view the application.

### Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint for code quality

## 🌐 Building for Production

### Build Process

1. **Create production build**
```bash
npm run build
```

This generates optimized files in the `dist/` directory with:
- Minified JavaScript and CSS
- Optimized assets
- Tree-shaking for smaller bundle size

2. **Preview production build locally**
```bash
npm run preview
```

### Deployment Options

#### Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# For production deployment
vercel --prod
```

#### Netlify
1. Connect your repository to Netlify
2. Set build command: `npm run build`
3. Set publish directory: `dist`
4. Deploy automatically on git push

#### GitHub Pages
```bash
# Install gh-pages
npm install --save-dev gh-pages

# Add to package.json scripts:
"deploy": "npm run build && gh-pages -d dist"

# Deploy
npm run deploy
```

#### Other Static Hosting
The `dist/` folder can be deployed to any static hosting service:
- AWS S3 + CloudFront
- Firebase Hosting
- Surge.sh
- Railway
- Render

## 🎯 Animation Details

### Framer Motion Implementations

1. **Hero Section Animations**
   - Profile image scales with spring physics
   - Coin flip animation using `rotateY` transforms
   - Staggered text animations

2. **Content Sections**
   - Scroll-triggered animations with `whileInView`
   - Staggered children animations
   - Hover effects with scale and shadow changes

3. **Interactive Elements**
   - Skill tags with hover transformations
   - Card hover effects with elevation
   - Button interactions with micro-animations

## 📱 Responsive Breakpoints

- **Mobile**: `< 480px`
- **Tablet**: `480px - 768px`
- **Desktop**: `768px - 1024px`
- **Large Desktop**: `1024px - 1440px`
- **Extra Large**: `> 1440px`

## 🔧 Customization

### Modifying Colors
Update CSS variables in `src/index.css`:
```css
:root {
  --color-primary: #547792;
  --color-secondary: #94B4C1;
  --color-light: #ECEFCA;
  --color-dark: #213448;
}
```

### Adding New Animations
Extend animations in `src/ProfilePage.jsx` using Framer Motion:
```jsx
<motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ duration: 0.5 }}
>
  Your content
</motion.div>
```

## 📈 Performance Optimizations

- Vite's fast HMR for development
- Tree-shaking for smaller bundles
- Optimized images and assets
- CSS variables for consistent theming
- Minimal re-renders with proper React patterns

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/new-feature`
3. Commit changes: `git commit -am 'Add new feature'`
4. Push to branch: `git push origin feature/new-feature`
5. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
