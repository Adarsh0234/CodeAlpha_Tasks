# Personal Portfolio — Adarsh Kumar Tiwary

A modern, interactive personal portfolio website showcasing skills, projects, and experience. Built with HTML, CSS, and JavaScript, featuring an animated network background, responsive design, and smooth user interactions.

## Features

### 🎨 Visual Design
- **Dark Theme**: Elegant dark blue gradient background with glassmorphism effects
- **Animated Network Background**: Interactive particle system with connecting nodes that respond to mouse movement
- **Responsive Design**: Fully responsive layout that adapts to all screen sizes
- **Modern Typography**: Clean, professional typography using system fonts
- **Smooth Animations**: Polished transitions and hover effects throughout

### 📱 Navigation & UX
- **Fixed Navigation**: Sticky header with smooth scroll navigation
- **Mobile Menu**: Hamburger menu for mobile devices with slide-in animation
- **One-Page Design**: Single-page application with smooth scrolling between sections
- **Social Integration**: Direct links to LinkedIn, GitHub, Twitter, Telegram, and Instagram

### 📋 Content Sections

#### Hero Section
- **Personal Introduction**: Name, title, and brief description
- **Call-to-Action**: "About Me" button with smooth scroll
- **Social Links**: Professional social media presence
- **Profile Image**: Avatar display with modern styling

#### About Section
- **Personal Bio**: Background and passion for coding
- **Contact Information**: Email and location
- **Resume Link**: Direct download/access to resume
- **Professional Photo**: Profile image display

#### Skills Section
- **Technology Stack**: Visual representation of technical skills
- **Icon Integration**: Devicon icons for each technology
- **Skill Categories**: Frontend, backend, and development tools

**Skills Include:**
- **Frontend**: HTML5, CSS3, JavaScript, TailwindCSS, Bootstrap
- **Backend**: Java, MySQL, C
- **Tools**: Git, GitHub

#### Education Section
- **Academic Background**: B.Tech in Electronics and Communication Engineering
- **Institution Details**: Techno Main Salt Lake (MAKAUT)
- **Previous Education**: HSC Science with Computer Science
- **Timeline Display**: Visual representation of educational journey

#### Projects Section
- **Project Showcase**: Featured projects with descriptions
- **Technology Tags**: Tech stack used for each project
- **Live Demos**: Direct links to deployed projects
- **Source Code**: GitHub repository links

**Featured Project:**
- **Netflix Clone**: Frontend replica built with HTML, CSS, and JavaScript

#### Contact Section
- **Footer Information**: Contact details and social links
- **Quick Navigation**: Footer links to all sections
- **Professional Summary**: Tagline and call-to-action

## Technologies Used

- **HTML5**: Semantic markup and structure
- **CSS3**: Advanced styling with flexbox, grid, animations, and backdrop filters
- **JavaScript (ES6+)**: Interactive features and DOM manipulation
- **Font Awesome**: Icon library for social links and UI elements
- **Canvas API**: Animated network background implementation

## Project Structure

```
CodeAlpha_MyPortfolio/
├── index.html          # Main HTML structure
├── style.css          # Styling and responsive design
├── script.js          # Interactive functionality
├── img.jpeg           # Profile avatar
├── img2.jpg           # Profile photo
├── college.jpg        # College image
├── school.jpg         # School image
├── CLONE.jpg          # Project screenshot
└── README.md          # Project documentation
```

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Other modern browsers with ES6+ support

## Features in Detail

### Network Animation
- **Particle System**: 50 animated nodes with random movement
- **Dynamic Connections**: Lines connect nearby nodes with opacity based on distance
- **Mouse Interaction**: Nodes are repelled by mouse cursor
- **Performance Optimized**: Smooth 60fps animation using requestAnimationFrame

### Responsive Navigation
- **Desktop Navigation**: Horizontal menu with active state indicators
- **Mobile Navigation**: Collapsible hamburger menu
- **Smooth Scrolling**: Animated scroll to sections
- **Active Section Tracking**: Navigation highlights current section

### Social Integration
- **LinkedIn**: Professional networking profile
- **GitHub**: Code repositories and contributions
- **Twitter/X**: Social media presence
- **Telegram**: Direct messaging
- **Instagram**: Personal/social content
- **Email**: Direct contact link

## Customization

### Personal Information
Update the following in `index.html`:
- Name and title in hero section
- About text and contact details
- Social media URLs
- Resume link
- Education information

### Skills
Modify the skills section in `index.html`:
- Add/remove skill cards
- Update technology icons (use Devicon URLs)
- Change skill names

### Projects
Add new projects to the projects section:
```html
<div class="project-card">
    <div class="project-image">
        <img src="project-image.jpg" alt="Project Name" />
    </div>
    <div class="project-content">
        <h2>Project Name</h2>
        <p>Project description</p>
        <div class="project-tech">
            <span>Tech1</span>
            <span>Tech2</span>
        </div>
        <div class="project-links">
            <a href="demo-url" class="project-btn" target="_blank">
                <i class="fas fa-link"></i> Live Demo
            </a>
            <a href="github-url" class="project-btn" target="_blank">
                <i class="fab fa-github"></i> Source Code
            </a>
        </div>
    </div>
</div>
```

### Styling Customization
Key CSS variables for theming (in `:root`):
- Background gradients
- Color schemes
- Font families
- Spacing and sizing

### Animation Settings
Modify network animation in `script.js`:
- `nodeCount`: Number of particles (default: 50)
- `maxDistance`: Maximum connection distance (default: 150)
- Colors and sizes in the `createNodes()` method

## Development

### Local Development
1. Clone or download the project files
2. Open `index.html` in a modern web browser
3. No build process required - pure HTML/CSS/JS

### File Structure Best Practices
- Keep images in the root directory or organized subfolders
- Update image paths in HTML if moving files
- Ensure all external links (social media, projects) are valid

### Performance Optimization
- Images are optimized for web delivery
- Canvas animation is GPU-accelerated
- Minimal external dependencies (only Font Awesome)

## About the Developer

**Adarsh Kumar Tiwary** is a B.Tech student in Electronics and Communication Engineering at Techno Main Salt Lake (MAKAUT). Passionate about coding and application development, he focuses on learning new technologies and building meaningful projects.

- **Location**: Kolkata, India
- **Email**: adarshkumartiwary8@gmail.com
- **Phone**: +91 6299028132
- **LinkedIn**: [Adarsh Kumar Tiwary](https://www.linkedin.com/in/adarsh-kumar-tiwary-4045253b1/)
- **GitHub**: [Adarsh0234](https://github.com/Adarsh0234)

## License

This project is open source and available under the MIT License. Feel free to use it as a template for your own portfolio.</content>
<parameter name="filePath">c:\New folder\college\CodeAlpha_MyPortfolio\README.md