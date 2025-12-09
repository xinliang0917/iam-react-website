# IAM React Website

This is the official website for the International Association of Memory (IAM), built with React and Vite. The website provides information about memory sports, championships, events, rankings, and training resources.

## Table of Contents

- [Project Overview](#project-overview)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Key Features](#key-features)
- [Installation](#installation)
- [Running the Application](#running-the-application)
- [Building for Production](#building-for-production)
- [Development Guidelines](#development-guidelines)
- [License](#license)

## Project Overview

The IAM React Website is designed to showcase the activities and resources of the International Association of Memory. It includes:

- Information about the organization and its mission
- Details about upcoming and past memory championships
- News and updates from the memory sports community
- Training resources for memory athletes
- Event calendar for memory competitions and workshops
- Statistics and world rankings for memory athletes
- Score calculator for championship events

## Technology Stack

- **Frontend Framework**: React 19.1.1
- **Build Tool**: Vite 7.1.7
- **Routing**: React Router DOM 7.9.4
- **Styling**: CSS (Plain CSS with CSS Variables)
- **Development Tools**: ESLint
- **Package Manager**: npm

## Project Structure

```
src/
├── assets/              # Static assets (images, logos)
├── pages/               # Main page components
│   ├── Championships.jsx  # Championships information
│   ├── Events.jsx         # Events and competitions
│   ├── News.jsx           # News and updates
│   ├── Statistics.jsx     # Statistics main page with subnav
│   ├── Training.jsx       # Training resources
│   └── statistics/        # Statistics subpages
│       ├── Competitions.jsx      # Competition listings
│       ├── Competitors.jsx       # Competitor profiles
│       ├── NationalRankings.jsx  # National rankings
│       ├── Records.jsx           # World records
│       ├── ScoreCalculator.jsx   # Championship score calculator
│       └── WorldRankings.jsx     # World rankings
├── App.css              # Global styles
├── App.jsx              # Main application component with routing
├── index.css            # Base styles
└── main.jsx             # Application entry point
```

## Key Features

### 1. Navigation
- Responsive navigation bar with dropdown menu for mobile devices
- Sub-navigation for Statistics page
- Active link highlighting

### 2. Pages
- **Home**: Introduction to IAM, upcoming events, and key information
- **Championships**: World Memory Championship details and history
- **News**: Latest updates and articles from the memory sports community
- **Training**: Training resources and practice tools
- **Events**: Calendar of upcoming competitions and workshops
- **Statistics**: Comprehensive statistics section with multiple subpages
  - World Rankings
  - National Rankings
  - Records
  - Competitors
  - Competitions
  - Score Calculator

### 3. Design
- Modern, clean UI with consistent styling
- Responsive design for all screen sizes
- Professional color scheme with IAM branding
- Smooth animations and transitions

### 4. Functionality
- Dynamic content rendering
- Interactive forms and inputs
- Score calculation for championship events
- Filtering and sorting capabilities
- Responsive layouts

## Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd iam-react-website
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

## Running the Application

### Development Mode

To start the development server with hot module replacement:

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Production Build

To build the application for production:

```bash
npm run build
```

The build output will be in the `dist/` directory.

### Preview Production Build

To preview the production build locally:

```bash
npm run preview
```

## Development Guidelines

### Code Style

- Use ES6+ syntax
- Follow React best practices
- Use functional components with hooks
- Keep components small and focused
- Use meaningful variable and component names
- Write descriptive comments in English

### Linting

To run ESLint checks:

```bash
npm run lint
```

### Git Workflow

- Create feature branches for new features
- Write clear commit messages
- Pull request process for code review

## Building for Production

The production build is optimized for performance:

- Minified HTML, CSS, and JavaScript
- Code splitting for faster initial load times
- Optimized asset loading
- Generated source maps for debugging

## Deployment

The application can be deployed to any static hosting service, such as:
- Vercel
- Netlify
- GitHub Pages
- AWS S3 with CloudFront

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## Contact

For questions or inquiries about the IAM React Website, please contact the development team at [info@iam-memory.org](mailto:info@iam-memory.org).

---

**International Association of Memory**

*The Home of Memory Sports*