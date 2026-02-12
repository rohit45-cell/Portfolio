import React, { useState, useEffect, useRef } from 'react';
import './App.css';

const App = () => {
  // State Management
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  
  // Refs for sections
  const sectionsRef = useRef({});
  const navRef = useRef(null);

  // Check for mobile on resize
  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth <= 768;
      setIsMobile(mobile);
      if (!mobile) setIsSidebarOpen(false);
    };
    
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Active section detection
  useEffect(() => {
    const handleScroll = () => {
      // Show/hide back to top
      setShowBackToTop(window.scrollY > 300);
      
      // Update active nav section
      const scrollPosition = window.scrollY + 100;
      const sections = Object.values(sectionsRef.current);
      
      sections.forEach(section => {
        if (!section) return;
        
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (scrollPosition >= sectionTop && 
            scrollPosition < sectionTop + sectionHeight) {
          setActiveSection(section.id);
        }
      });
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Intersection Observer for animations
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
        }
      });
    }, observerOptions);
    
    Object.values(sectionsRef.current).forEach(section => {
      if (section) observer.observe(section);
    });
    
    return () => observer.disconnect();
  }, []);

  // Event Handlers
  const handleNavClick = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      const offset = isMobile ? 60 : 80;
      const topPosition = section.offsetTop - offset;
      
      window.scrollTo({
        top: topPosition,
        behavior: 'smooth'
      });
    }
    setIsSidebarOpen(false);
  };

  const scrollToTop = () => {
    window.scrollTo({ 
      top: 0, 
      behavior: 'smooth'
    });
  };

  // Navigation Items
  const navItems = [
    { id: 'home', label: 'Home', icon: '🏠' },
    { id: 'about', label: 'About', icon: '👨‍💻' },
    { id: 'skills', label: 'Skills', icon: '⚡' },
    { id: 'projects', label: 'Projects', icon: '🚀' },
    { id: 'experience', label: 'Experience', icon: '💼' },
    { id: 'contact', label: 'Contact', icon: '📞' }
  ];

  // Social Links
  const socialLinks = [
    { 
      name: 'GitHub', 
      icon: '🐙', 
      url: 'https://github.com/rohit45-cell',
      color: '#333'
    },
    { 
      name: 'LinkedIn', 
      icon: '💼', 
      url: 'https://linkedin.com/in/ganesh-murugan-b86674295',
      color: '#0077B5'
    },
    { 
      name: 'Email', 
      icon: '📧', 
      url: 'mailto:ganeshmuruga2005@gmail.com',
      color: '#D44638'
    }
  ];

  // Skills Data
  const skillsData = [
    { name: 'Python', level: 90, icon: '🐍' },
    { name: 'Django', level: 85, icon: '⚙️' },
    { name: 'React', level: 80, icon: '⚛️' },
    { name: 'JavaScript', level: 85, icon: '📜' },
    { name: 'MySQL', level: 75, icon: '🗄️' },
    { name: 'MongoDB', level: 70, icon: '🍃' },
    { name: 'HTML/CSS', level: 95, icon: '🎨' },
    { name: 'Git', level: 85, icon: '📊' }
  ];

  // Projects Data
  const projectsData = [
    {
      title: 'Banking Management System',
      description: 'A secure banking platform with user authentication, account management, and transaction processing.',
      technologies: ['React', 'Django', 'MySQL', 'JWT'],
      github: '#',
      live: '#',
      imageColor: '#0066cc'
    },
    {
      title: 'Expense Tracker',
      description: 'Personal finance management application with expense categorization and analytics.',
      technologies: ['React', 'Django REST', 'MongoDB'],
      github: '#',
      live: '#',
      imageColor: '#00cc66'
    },
    {
      title: 'E-Commerce Platform',
      description: 'Full-featured online shopping platform with product catalog and checkout.',
      technologies: ['React', 'Django', 'Stripe API'],
      github: '#',
      live: '#',
      imageColor: '#ff6600'
    }
  ];

  return (
    <>
      {/* Navigation */}
      <nav ref={navRef} className="navbar">
        <div className="nav-container">
          <div className="logo" onClick={() => handleNavClick('home')}>
            <span className="logo-text">GM</span>
          </div>
          
          {/* Desktop Navigation */}
          <div className="nav-links">
            {navItems.map(item => (
              <button
                key={item.id}
                className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
                onClick={() => handleNavClick(item.id)}
              >
                <span className="nav-icon">{item.icon}</span>
                <span className="nav-label">{item.label}</span>
              </button>
            ))}
          </div>
          
          {/* Mobile Menu Button */}
          <button 
            className={`hamburger ${isSidebarOpen ? 'active' : ''}`}
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </nav>

      {/* Mobile Sidebar */}
      <div className={`sidebar ${isSidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-content">
          {navItems.map(item => (
            <button
              key={item.id}
              className={`sidebar-link ${activeSection === item.id ? 'active' : ''}`}
              onClick={() => handleNavClick(item.id)}
            >
              <span className="sidebar-icon">{item.icon}</span>
              <span className="sidebar-label">{item.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Hero Section */}
      <section 
        id="home" 
        ref={el => sectionsRef.current.home = el}
        className="section hero-section"
      >
        <div className="container">
          <div className={`hero-content ${isMobile ? 'mobile' : ''}`}>
            {/* Left Column - Text Content (Desktop) / Top (Mobile) */}
            <div className={`hero-text ${isMobile ? 'mobile' : ''}`}>
              <div className="hero-badge">
                <span className="badge-text">Python Full Stack Developer</span>
              </div>
              
              <h1 className="hero-title">
                Ganesh <span className="highlight">M</span>
              </h1>
              
              <p className="hero-subtitle">
                Crafting scalable web applications with Django & React. 
                Passionate about clean code, performance optimization, 
                and exceptional user experiences.
              </p>
              
              <div className="hero-buttons">
                <button 
                  className="btn btn-primary"
                  onClick={() => handleNavClick('contact')}
                >
                  <span className="btn-icon">💼</span>
                  <span className="btn-text">Hire Me</span>
                </button>
                
                <a 
                  href="mailto:ganeshmuruga2005@gmail.com"
                  className="btn btn-secondary"
                >
                  <span className="btn-icon">📧</span>
                  <span className="btn-text">Email Me</span>
                </a>
              </div>
              
              <div className="hero-social">
                {socialLinks.map(social => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-link"
                    style={{ '--social-color': social.color }}
                  >
                    <span className="social-icon">{social.icon}</span>
                  </a>
                ))}
              </div>
            </div>
            
            {/* Right Column - Profile Image (Desktop) / Bottom (Mobile) */}
            <div className={`hero-image ${isMobile ? 'mobile' : ''}`}>
              <div className="profile-container">
                <div className="profile-image-wrapper">
                  <div className="neon-border"></div>
                  <img
                    src="/profile.png"
                    alt="Ganesh M - Python Developer"
                    className="profile-image"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextElementSibling.style.display = 'flex';
                    }}
                  />
                  <div className="profile-fallback">
                    <span className="fallback-text">GM</span>
                  </div>
                </div>
                
                <div className="location-info">
                  <span className="location-icon">📍</span>
                  <span className="location-text">Electronic City, Bengaluru</span>
                </div>
                
                <div className="contact-info">
                  <p className="contact-item">
                    <span className="contact-icon">📱</span>
                    <span className="contact-text">+91 98430 71313</span>
                  </p>
                  <p className="contact-item">
                    <span className="contact-icon">✉️</span>
                    <span className="contact-text">ganeshmuruga2005@gmail.com</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section 
        id="about" 
        ref={el => sectionsRef.current.about = el}
        className="section about-section"
      >
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">
              <span className="title-icon">👨‍💻</span>
              About Me
            </h2>
            <div className="title-line"></div>
          </div>
          
          <div className="about-content">
            <div className="about-card">
              <p className="about-text">
                I'm a <span className="highlight-text">Python Full Stack Developer</span> with practical experience 
                in developing web applications using Django, Django REST Framework, and React JS. 
                Strong knowledge of Object-Oriented Programming (OOP), RESTful APIs, and database integration.
              </p>
              
              <p className="about-text">
                Focused on building <span className="highlight-text">secure, scalable, and maintainable applications</span> 
                aligned with Agile development standards. Currently seeking opportunities to contribute 
                to innovative projects and grow as a professional developer.
              </p>
              
              <div className="about-stats">
                <div className="stat-item">
                  <span className="stat-number">2+</span>
                  <span className="stat-label">Years Experience</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">15+</span>
                  <span className="stat-label">Projects Completed</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">100%</span>
                  <span className="stat-label">Client Satisfaction</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section 
        id="skills" 
        ref={el => sectionsRef.current.skills = el}
        className="section skills-section"
      >
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">
              <span className="title-icon">⚡</span>
              Technical Skills
            </h2>
            <div className="title-line"></div>
          </div>
          
          <div className="skills-grid">
            {skillsData.map((skill, index) => (
              <div key={index} className="skill-card">
                <div className="skill-header">
                  <span className="skill-icon">{skill.icon}</span>
                  <span className="skill-name">{skill.name}</span>
                </div>
                <div className="skill-level">
                  <div className="level-bar">
                    <div 
                      className="level-fill" 
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                  <span className="level-percent">{skill.level}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section 
        id="projects" 
        ref={el => sectionsRef.current.projects = el}
        className="section projects-section"
      >
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">
              <span className="title-icon">🚀</span>
              Featured Projects
            </h2>
            <div className="title-line"></div>
          </div>
          
          <div className="projects-grid">
            {projectsData.map((project, index) => (
              <div key={index} className="project-card">
                <div 
                  className="project-image"
                  style={{ backgroundColor: `${project.imageColor}20` }}
                >
                  <div 
                    className="project-icon"
                    style={{ backgroundColor: project.imageColor }}
                  >
                    {project.technologies[0].charAt(0)}
                  </div>
                </div>
                
                <div className="project-content">
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-description">{project.description}</p>
                  
                  <div className="project-tech">
                    {project.technologies.map((tech, idx) => (
                      <span key={idx} className="tech-tag">{tech}</span>
                    ))}
                  </div>
                  
                  <div className="project-links">
                    <a href={project.github} className="project-link" target="_blank" rel="noopener noreferrer">
                      <span className="link-icon">📂</span>
                      <span className="link-text">Code</span>
                    </a>
                    <a href={project.live} className="project-link" target="_blank" rel="noopener noreferrer">
                      <span className="link-icon">🌐</span>
                      <span className="link-text">Live Demo</span>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section 
        id="experience" 
        ref={el => sectionsRef.current.experience = el}
        className="section experience-section"
      >
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">
              <span className="title-icon">💼</span>
              Experience
            </h2>
            <div className="title-line"></div>
          </div>
          
          <div className="experience-timeline">
            <div className="timeline-item">
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <div className="timeline-header">
                  <h3 className="timeline-title">Software Development Intern</h3>
                  <span className="timeline-period">Jul 2025 – Nov 2025</span>
                </div>
                <div className="timeline-company">BDreamz Global Solutions Pvt. Ltd.</div>
                <div className="timeline-location">📍 Bengaluru, India</div>
                
                <ul className="timeline-responsibilities">
                  <li>Developed Django backend modules using OOP principles</li>
                  <li>Built RESTful APIs using Django REST Framework</li>
                  <li>Integrated MySQL and MongoDB databases</li>
                  <li>Collaborated in Agile development cycles</li>
                  <li>Optimized database queries improving performance by 30%</li>
                </ul>
                
                <div className="timeline-tech">
                  {['Django', 'Python', 'REST APIs', 'MySQL', 'MongoDB'].map((tech, idx) => (
                    <span key={idx} className="tech-badge">{tech}</span>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="timeline-item">
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <div className="timeline-header">
                  <h3 className="timeline-title">Full Stack Developer Training</h3>
                  <span className="timeline-period">2023 – 2024</span>
                </div>
                <div className="timeline-company">NASSCOM & IIT Industry Program</div>
                <div className="timeline-location">📍 Remote</div>
                
                <ul className="timeline-responsibilities">
                  <li>Completed intensive Python Full Stack Development program</li>
                  <li>Built multiple full-stack applications with Django & React</li>
                  <li>Learned industry best practices and modern web development</li>
                  <li>Participated in team projects and code reviews</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section 
        id="contact" 
        ref={el => sectionsRef.current.contact = el}
        className="section contact-section"
      >
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">
              <span className="title-icon">📞</span>
              Get In Touch
            </h2>
            <div className="title-line"></div>
          </div>
          
          <div className="contact-content">
            <div className="contact-info">
              <div className="contact-item">
                <div className="contact-icon">📧</div>
                <div>
                  <h4>Email</h4>
                  <p>ganeshmuruga2005@gmail.com</p>
                </div>
              </div>
              
              <div className="contact-item">
                <div className="contact-icon">📱</div>
                <div>
                  <h4>Phone</h4>
                  <p>+91 98430 71313</p>
                </div>
              </div>
              
              <div className="contact-item">
                <div className="contact-icon">📍</div>
                <div>
                  <h4>Location</h4>
                  <p>Electronic City, Bengaluru, India</p>
                </div>
              </div>
              
              <div className="contact-item">
                <div className="contact-icon">💼</div>
                <div>
                  <h4>Open to Work</h4>
                  <p>Full-time • Internships • Freelance</p>
                </div>
              </div>
            </div>
            
            <div className="contact-form">
              <form className="form">
                <div className="form-group">
                  <input type="text" placeholder="Your Name" className="form-input" />
                </div>
                <div className="form-group">
                  <input type="email" placeholder="Your Email" className="form-input" />
                </div>
                <div className="form-group">
                  <textarea placeholder="Your Message" rows="4" className="form-textarea"></textarea>
                </div>
                <button type="submit" className="btn btn-primary">
                  <span className="btn-icon">🚀</span>
                  <span className="btn-text">Send Message</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-logo">GM</div>
            <p className="footer-text">
              Python Full Stack Developer specializing in Django & React.
            </p>
            
            <div className="footer-social">
              {socialLinks.map(social => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-social-link"
                >
                  <span className="footer-social-icon">{social.icon}</span>
                </a>
              ))}
            </div>
            
            <div className="footer-links">
              {navItems.map(item => (
                <button
                  key={item.id}
                  className="footer-link"
                  onClick={() => handleNavClick(item.id)}
                >
                  {item.label}
                </button>
              ))}
            </div>
            
            <p className="footer-copyright">
              © {new Date().getFullYear()} Ganesh M. All rights reserved.
            </p>
          </div>
        </div>
      </footer>

      {/* Back to Top Button */}
      <button
        className={`back-to-top ${showBackToTop ? 'visible' : ''}`}
        onClick={scrollToTop}
        aria-label="Back to top"
      >
        ↑
      </button>
    </>
  );
};

export default App;