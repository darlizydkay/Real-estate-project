// DOM Ready Function
document.addEventListener('DOMContentLoaded', function() {
    // Mobile Menu Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const mainNav = document.querySelector('.main-nav');
    
    if (menuToggle && mainNav) {
        menuToggle.addEventListener('click', function() {
            this.classList.toggle('active');
            mainNav.classList.toggle('active');
            document.body.classList.toggle('no-scroll');
        });
    }
    
    // Dark/Light Mode Toggle
    const themeToggle = document.querySelector('.theme-toggle');
    const html = document.documentElement;
    
    if (themeToggle) {
        // Check for saved theme preference
        const savedTheme = localStorage.getItem('theme') || 'light';
        html.setAttribute('data-theme', savedTheme);
        
        themeToggle.addEventListener('click', function() {
            const currentTheme = html.getAttribute('data-theme');
            const newTheme = currentTheme === 'light' ? 'dark' : 'light';
            
            html.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            
            // Update ARIA label
            this.setAttribute('aria-label', 
                newTheme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
        });
    }
    
    // Smooth Scrolling for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 100,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                if (mainNav && mainNav.classList.contains('active')) {
                    menuToggle.classList.remove('active');
                    mainNav.classList.remove('active');
                    document.body.classList.remove('no-scroll');
                }
            }
        });
    });
    
    // Project Quick View Modal
    const projectModal = document.getElementById('project-modal');
    const viewProjectButtons = document.querySelectorAll('.view-project');
    const modalClose = document.querySelector('.modal-close');
    
    if (projectModal && viewProjectButtons.length && modalClose) {
        // Load project data (in a real site, this would be AJAX)
        const projects = {
            'villa-maritime': {
                title: 'Villa Maritime',
                location: 'Lagos, Nigeria',
                year: '2023',
                type: 'Residential',
                area: '5,000 sq.ft',
                description: 'This luxury beachfront residence combines modern aesthetics with tropical influences. The design features floor-to-ceiling windows that maximize ocean views while maintaining privacy through strategic landscaping.',
                images: [
                    'assets/images/projects/villa-maritime-1.jpg',
                    'assets/images/projects/villa-maritime-2.jpg',
                    'assets/images/projects/villa-maritime-3.jpg'
                ],
                features: [
                    'Infinity pool with ocean view',
                    'Sustainable materials throughout',
                    'Smart home automation system',
                    'Private beach access'
                ]
            },
            // Other projects...
        };
        
        // Open modal with project data
        viewProjectButtons.forEach(button => {
            button.addEventListener('click', function() {
                const projectId = this.getAttribute('data-project');
                const project = projects[projectId];
                
                if (project) {
                    const modalBody = projectModal.querySelector('.modal-body');
                    
                    // Create HTML for project
                    modalBody.innerHTML = `
                        <div class="project-modal-content">
                            <div class="project-gallery">
                                ${project.images.map(img => `
                                    <div class="gallery-item">
                                        <img src="${img}" alt="${project.title}" loading="lazy">
                                    </div>
                                `).join('')}
                            </div>
                            
                            <div class="project-details">
                                <h2>${project.title}</h2>
                                <div class="project-meta">
                                    <div>
                                        <strong>Location:</strong>
                                        <span>${project.location}</span>
                                    </div>
                                    <div>
                                        <strong>Year:</strong>
                                        <span>${project.year}</span>
                                    </div>
                                    <div>
                                        <strong>Type:</strong>
                                        <span>${project.type}</span>
                                    </div>
                                    <div>
                                        <strong>Area:</strong>
                                        <span>${project.area}</span>
                                    </div>
                                </div>
                                
                                <div class="project-description">
                                    <h3>Project Overview</h3>
                                    <p>${project.description}</p>
                                </div>
                                
                                <div class="project-features">
                                    <h3>Key Features</h3>
                                    <ul>
                                        ${project.features.map(feature => `
                                            <li>${feature}</li>
                                        `).join('')}
                                    </ul>
                                </div>
                                
                                <a href="projects/${projectId}.html" class="btn btn-primary">View Full Project</a>
                            </div>
                        </div>
                    `;
                    
                    // Initialize gallery slider (would use a library like Swiper in production)
                    initProjectGallery();
                    
                    // Show modal
                    projectModal.classList.add('active');
                    document.body.classList.add('no-scroll');
                }
            });
        });
        
        // Close modal
        modalClose.addEventListener('click', function() {
            projectModal.classList.remove('active');
            document.body.classList.remove('no-scroll');
        });
        
        // Close when clicking outside content
        projectModal.addEventListener('click', function(e) {
            if (e.target === this) {
                projectModal.classList.remove('active');
                document.body.classList.remove('no-scroll');
            }
        });
    }
    
    // Initialize animations
    initAnimations();
    
    // Lazy load images
    lazyLoadImages();
});

// Animation Controller
function initAnimations() {
    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Elements to animate
    document.querySelectorAll('.animate-on-scroll').forEach(el => {
        observer.observe(el);
    });
    
    // Parallax effect for hero background
    const parallaxBg = document.querySelector('.parallax-bg');
    if (parallaxBg) {
        window.addEventListener('scroll', function() {
            const scrollPosition = window.pageYOffset;
            parallaxBg.style.transform = `translateY(${scrollPosition * 0.5}px)`;
        });
    }
}

// Lazy Load Images
function lazyLoadImages() {
    const lazyImages = [].slice.call(document.querySelectorAll('img[loading="lazy"]'));
    
    if ('IntersectionObserver' in window) {
        const lazyImageObserver = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    const lazyImage = entry.target;
                    lazyImage.src = lazyImage.dataset.src;
                    lazyImage.classList.remove('lazy');
                    lazyImageObserver.unobserve(lazyImage);
                }
            });
        });
        
        lazyImages.forEach(function(lazyImage) {
            lazyImageObserver.observe(lazyImage);
        });
    }
}

// Project Gallery Slider
function initProjectGallery() {
    // In a production site, we'd use a library like Swiper.js
    // This is a simplified version for demonstration
    
    const gallery = document.querySelector('.project-gallery');
    if (!gallery) return;
    
    let currentIndex = 0;
    const items = gallery.querySelectorAll('.gallery-item');
    const totalItems = items.length;
    
    // Show first item
    items[0].classList.add('active');
    
    // Simple auto-advance
    const interval = setInterval(() => {
        items[currentIndex].classList.remove('active');
        currentIndex = (currentIndex + 1) % totalItems;
        items[currentIndex].classList.add('active');
    }, 5000);
    
    // Cleanup when modal closes
    document.querySelector('.modal-close').addEventListener('click', () => {
        clearInterval(interval);
    });
}