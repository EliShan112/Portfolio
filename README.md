# Full-Stack Developer Portfolio Website

A modern, responsive portfolio website built with React showcasing full-stack web development skills and projects.

## Features

- **Responsive Design**: Fully responsive layout that works on desktop, tablet, and mobile devices
- **Modern UI**: Beautiful dark theme with purple accent colors and smooth animations
- **Navigation**: Sticky navigation bar with smooth scrolling
- **Hero Section**: Eye-catching landing section with code animation
- **About Section**: Professional bio with statistics
- **Skills Section**: Organized by categories (Frontend, Backend, Databases, Tools & DevOps)
- **Projects Showcase**: Grid layout showcasing featured projects with descriptions and technologies
- **Contact Form**: Functional contact form for inquiries
- **Contact Information**: Email, phone, location, and social media links
- **Footer**: Copyrights and quick navigation

## Tech Stack

- **Frontend Framework**: React 18
- **Styling**: CSS3 with modern features (CSS Grid, Flexbox, Gradients)
- **Routing**: React Router DOM
- **HTTP Client**: Axios
- **Build Tool**: Create React App

## Project Structure

```
frontend/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Navigation.js
│   │   ├── Navigation.css
│   │   ├── Hero.js
│   │   ├── Hero.css
│   │   ├── About.js
│   │   ├── About.css
│   │   ├── Skills.js
│   │   ├── Skills.css
│   │   ├── Projects.js
│   │   ├── Projects.css
│   │   ├── Contact.js
│   │   ├── Contact.css
│   │   ├── Footer.js
│   │   └── Footer.css
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
├── package.json
├── README.md
└── .gitignore
```

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd frontend
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm start
```

The site will open at `http://localhost:3000`

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm eject` - Ejects from Create React App (one-way operation)

## Customization

### Update Personal Information

Edit the components to include your personal details:

1. **Navigation** - Update logo text
2. **Hero** - Update headline and description
3. **About** - Add your bio and update stats
4. **Skills** - Update your skills and technologies
5. **Projects** - Replace with your own projects
6. **Contact** - Update contact information and social links
7. **Footer** - Update copyright and credits

### Styling

All styling is done with CSS3. You can customize colors by modifying the color variables used throughout the CSS files:

- Primary Color: `#512da8` (Purple)
- Secondary Color: `#9c27b0` (Light Purple)
- Background: `#0f0f0f` (Dark)
- Text: `#e0e0e0` (Light Gray)

## Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Connect your GitHub repository to Vercel
3. Vercel will automatically build and deploy

### Deploy to Netlify

1. Build the project:

```bash
npm run build
```

2. Deploy the `build` folder to Netlify

### Deploy to GitHub Pages

Update `package.json`:

```json
"homepage": "https://yourusername.github.io/portfolio"
```

Then build and deploy:

```bash
npm run build
gh-pages -d build
```

## Performance Optimization

- Lazy loading components
- CSS optimizations with gradients and transforms
- Smooth scrolling behavior
- Optimized animations with CSS transforms

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Future Enhancements

- [ ] Add blog section
- [ ] Integrate backend API for form submissions
- [ ] Add dark/light theme toggle
- [ ] Add animations library (Framer Motion)
- [ ] Implement smooth scroll library
- [ ] Add testimonials section
- [ ] Add certifications section
- [ ] Implement scroll spy for navigation

## License

This project is open source and available under the MIT License.

## Author

Full-Stack Developer

## Contact

For questions or collaboration opportunities, reach out through:

- Email: contact@example.com
- Phone: +1 (234) 567-890
- GitHub: [github.com/yourprofile](https://github.com)
- LinkedIn: [linkedin.com/in/yourprofile](https://linkedin.com)
