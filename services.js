/**
 * Services Page Interactions
 * - Animated process steps
 * - Service card interactions
 */

document.addEventListener('DOMContentLoaded', function() {
    // Animate process steps on scroll
    const processSteps = document.querySelectorAll('.process-step');
    
    if (processSteps.length) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.1 });
      
      processSteps.forEach(step => observer.observe(step));
    }
    
    // Add click handler to service "Learn More" buttons
    const serviceButtons = document.querySelectorAll('.service-card .btn');
    
    serviceButtons.forEach(button => {
      button.addEventListener('click', function(e) {
        e.preventDefault();
        const serviceTitle = this.closest('.service-card').querySelector('h3').textContent;
        
        // In a real implementation, this would track which service the user is interested in
        console.log('User interested in:', serviceTitle);
        
        // Redirect to contact page
        window.location.href = 'contact.html?service=' + encodeURIComponent(serviceTitle);
      });
    });
  });