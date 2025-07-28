# Personal Portfolio Website

A modern, responsive portfolio website built with HTML, CSS, and JavaScript. Features a clean design, smooth animations, and mobile-friendly layout.

## 🚀 Features

- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Modern UI**: Clean and professional design with smooth animations
- **Interactive Elements**: Hover effects, smooth scrolling, and dynamic content
- **Contact Form**: Functional contact form with validation
- **Mobile Navigation**: Hamburger menu for mobile devices
- **Scroll Animations**: Elements animate as they come into view
- **Typing Effect**: Animated text in the hero section
- **Modular Architecture**: Component-based structure for easy maintenance

## 📁 File Structure

```
portfolio/
├── index.html              # Main portfolio website (clean & modular)
├── portfolio-viewer.html    # Alternative portfolio viewer
├── navigation.html          # Navigation component (reusable)
├── styles.css              # Main CSS styles
├── script.js               # Main JavaScript functionality
├── README.md               # This file
├── assets/                 # Project assets folder
│   ├── images/             # Image files (photos, screenshots, etc.)
│   │   └── kristine-lopez-photo.jpg
│   ├── icons/              # Custom icons and logos
│   └── documents/          # PDFs, resumes, certificates, etc.
├── components/             # Modular component files
│   ├── about.html          # About section component
│   ├── skills.html         # Skills section component
│   ├── projects.html       # Projects section component
│   ├── contact.html        # Contact section component
│   └── footer.html         # Footer component
├── styles/                 # CSS component files
│   └── navigation.css      # Navigation-specific styles
└── scripts/                # JavaScript component files
    ├── navigation.js       # Navigation functionality
    └── component-loader.js # Component loading system
```

## 🏗️ Modular Architecture

The portfolio uses a modular component-based architecture for better maintainability and debugging:

### Component System
- **`components/`**: Individual HTML components for each section
- **`scripts/component-loader.js`**: Dynamic component loading system
- **`styles/navigation.css`**: Navigation-specific styles with debug features
- **`scripts/navigation.js`**: Navigation functionality with debugging capabilities

### Benefits of Modular Structure
- **Separation of Concerns**: Each component has its own files
- **Reusability**: Components can be used across multiple pages
- **Easier Debugging**: Isolated styles and functionality
- **Maintainability**: Changes to components don't affect others
- **Scalability**: Easy to add new components
- **Clean Main File**: Index.html is now much cleaner and focused
- **Dynamic Loading**: Components load asynchronously for better performance

## 🎨 Customization Guide

### 1. Personal Information

Update the following in `index.html`:

- **Name**: Replace "Your Name" throughout the file
- **Title**: Change "Full Stack Developer & Designer" to your profession
- **Description**: Update the hero description to match your background
- **About Section**: Modify the about text to reflect your experience
- **Contact Information**: Update email, phone, and location

### 2. Component Customization

Each component can be customized independently:

- **About**: Edit `components/about.html` for personal information and stats
- **Skills**: Modify `components/skills.html` to update your skills and technologies
- **Projects**: Update `components/projects.html` with your project details
- **Contact**: Edit `components/contact.html` for contact information and form
- **Footer**: Modify `components/footer.html` for footer content

### 3. Assets Organization

The project includes an organized assets folder structure:

- **`assets/images/`**: Place your profile photo and project screenshots here
  - Profile photo should be named `kristine-lopez-photo.jpg`
  - Project images can be added for each project card
- **`assets/icons/`**: Store custom icons, logos, or favicon files
- **`assets/documents/`**: Add resumes, certificates, or other PDF documents

**Note**: Make sure to update image paths in HTML files if you change file names or add new images.

### 4. Skills & Technologies

In the skills section, modify the skill items to match your expertise:

```html
<div class="skill-items">
    <div class="skill-item">Your Skill 1</div>
    <div class="skill-item">Your Skill 2</div>
    <!-- Add more skills -->
</div>
```

### 5. Projects

Replace the sample projects with your own:

```html
<div class="project-card">
    <div class="project-image">
        <!-- Add your project image or keep placeholder -->
    </div>
    <div class="project-content">
        <h3>Your Project Name</h3>
        <p>Project description...</p>
        <div class="project-tech">
            <span>Technology 1</span>
            <span>Technology 2</span>
        </div>
        <div class="project-links">
            <a href="your-github-link" class="project-link">
                <i class="fab fa-github"></i> Code
            </a>
            <a href="your-live-link" class="project-link">
                <i class="fas fa-external-link-alt"></i> Live
            </a>
        </div>
    </div>
</div>
```

### 6. Statistics

Update the statistics in the about section:

```html
<div class="about-stats">
    <div class="stat">
        <h3>Your Number</h3>
        <p>Years Experience</p>
    </div>
    <!-- Add more stats -->
</div>
```

### 7. Social Links

Update the social media links in the contact section:

```html
<div class="social-links">
    <a href="your-github" class="social-link">
        <i class="fab fa-github"></i>
    </a>
    <a href="your-linkedin" class="social-link">
        <i class="fab fa-linkedin"></i>
    </a>
    <!-- Add more social links -->
</div>
```

### 8. Colors & Styling

To customize colors, edit the CSS variables in `styles.css`:

- Primary color: `#2563eb` (blue)
- Secondary color: `#fbbf24` (yellow)
- Background gradients: Modify the `linear-gradient` values
- Text colors: Update color values throughout the CSS

## 🚀 Getting Started

1. **Clone or download** the files to your local machine
2. **Customize** the content as described above
3. **Open** `index.html` in your web browser to preview
4. **Deploy** to your preferred hosting service

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## 🛠️ Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with Flexbox and Grid
- **JavaScript (ES6+)**: Interactive functionality
- **Font Awesome**: Icons
- **Google Fonts**: Inter font family

## 📧 Contact Form

The contact form includes:
- Form validation
- Success/error notifications
- Responsive design

**Note**: The form currently shows a success message but doesn't actually send emails. To make it functional, you'll need to:
1. Set up a backend service (Node.js, PHP, etc.)
2. Configure email sending (Nodemailer, SendGrid, etc.)
3. Update the form action and method

## 🎯 SEO Optimization

The portfolio is optimized for search engines with:
- Semantic HTML structure
- Meta tags
- Proper heading hierarchy
- Alt text for images (when added)

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Feel free to fork this project and customize it for your needs. If you make improvements, consider sharing them with the community!

---

**Happy coding! 🎉**