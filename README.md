# Swara Nafade Portfolio

A modern, responsive portfolio website built with React and Tailwind CSS.

## Project Structure

```
Swara-Nafade Portfolio/
├── app/
│   └── frontend/
│       ├── public/
│       │   ├── index.html
│       │   └── manifest.json
│       ├── src/
│       │   ├── components/
│       │   │   ├── About.jsx
│       │   │   ├── Contact.jsx
│       │   │   ├── Experience.jsx
│       │   │   ├── Hero.jsx
│       │   │   └── Projects.jsx
│       │   ├── data/
│       │   │   └── mock.js
│       │   ├── App.js
│       │   ├── index.js
│       │   └── index.css
│       ├── package.json
│       ├── tailwind.config.js
│       └── postcss.config.js
└── README.md
```

## Features

- **Hero Section**: Profile image with gradient effects
- **About Section**: Personal information and stats
- **Experience Section**: Professional experience and achievements
- **Projects Section**: Portfolio projects with images and descriptions
- **Contact Section**: Contact form and social links
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Modern UI**: Clean, professional design with smooth animations

## Technologies Used

- React 18
- Tailwind CSS
- Lucide React (Icons)
- HTML5/CSS3
- JavaScript (ES6+)

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Navigate to the frontend directory:
   ```bash
   cd app/frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

### Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm eject` - Ejects from Create React App (one-way operation)

## Customization

### Adding New Projects

Edit `src/data/mock.js` to add new projects to your portfolio.

### Styling

The project uses Tailwind CSS for styling. You can customize the design by:
- Modifying `tailwind.config.js` for theme customization
- Editing component files to change layouts and styles
- Updating `src/index.css` for global styles

### Components

Each section is a separate React component:
- `Hero.jsx` - Landing section with profile image
- `About.jsx` - About section (currently empty)
- `Experience.jsx` - Experience and stats section
- `Projects.jsx` - Portfolio projects display
- `Contact.jsx` - Contact form and social links

## Deployment

To deploy this project:

1. Build the production version:
   ```bash
   npm run build
   ```

2. Deploy the `build` folder to your hosting service of choice (Netlify, Vercel, GitHub Pages, etc.)

## License

This project is open source and available under the [MIT License](LICENSE).
