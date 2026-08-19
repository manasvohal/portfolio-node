# My CS Portfolio

A responsive and modern portfolio website built with React, styled-components, and Font Awesome. This portfolio showcases my education, experience, and projects.

## Features

- Responsive design that works on all devices
- Light/Dark mode toggle
- Animated CSS elements
- Project showcase with links to GitHub repositories
- Experience and education sections
- Skills display

## Prerequisites

- Node.js (v16 or higher)
- npm (v8 or higher)

## Getting Started

1. Clone this repository
   ```bash
   git clone https://github.com/yourusername/CSPortfolio.git
   cd CSPortfolio
   ```

2. Install dependencies
   ```bash
   npm install
   ```

3. Start the development server
   ```bash
   npm run dev
   ```

4. Open your browser and visit `http://localhost:5173`

## Customization

### Personal Information

Update the following files to add your personal information:

1. `src/components/Home.jsx` - Update your name, title, and introduction
2. `src/components/About.jsx` - Add your education, bio, and skills
3. `src/components/Experience.jsx` - Add your work experience
4. `src/components/Projects.jsx` - Add your projects with links to GitHub
5. `src/components/Footer.jsx` - Update social media links

### Profile Picture

1. Add your profile picture to the `public` directory
2. Update the image path in `src/components/About.jsx`

### Project Images

1. Add project images to the `public` directory
2. Update the image paths in `src/components/Projects.jsx`

## Building for Production

```bash
npm run build
```

This will create a `dist` directory with your production-ready website.

## Deploying to Netlify

1. Create a Netlify account if you don't have one
2. Connect your GitHub repository to Netlify
3. Configure the build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
4. Deploy!

Alternatively, you can deploy manually:

```bash
npm install -g netlify-cli
netlify deploy
```

## Technologies Used

- React
- React Router
- styled-components
- Font Awesome
- Vite

## License

MIT
