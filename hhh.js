document.addEventListener('DOMContentLoaded', function() {
    // Project Filtering
    const filterButtons = document.querySelectorAll('.filter-buttons button');
    const projectCards = document.querySelectorAll('.project-card');
    const searchInput = document.getElementById('project-search');
    
    // Sample project data (would normally come from API)
    const projectsData = {
      "wuye-brochure": {
        title: "Wuye Brochure",
        location: "Wuye, Abuja",
        status: "Completed",
        year: "2023",
        size: "5,000 sq.ft",
        description: "Luxury residential complex featuring modern architecture with 20 units of 4-bedroom duplexes and premium amenities.",
        features: ["Swimming pool", "24/7 Security", "Landscaped gardens", "Underground parking"],
        images: ["wuye.png", "wuye-2.jpg", "wuye-3.jpg"]
      },
      "harmony-residence": {
        title: "Ellah's Court",
        location: "Katampe, Abuja",
        status: "Ongoing",
        year: "2024 (Est.)",
        size: "3,500 sq.ft",
        description: "Exclusive gated community with contemporary designs and eco-friendly features.",
        features: ["Solar power", "Smart home systems", "Community center", "Jogging trails"],
        images: ["katampe.png", "katampe-2.jpg"]
      }
    };
  
    // Filter projects
    filterButtons.forEach(button => {
      button.addEventListener('click', () => {
        // Update active button
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        
        const filter = button.dataset.filter;
        
        projectCards.forEach(card => {
          const matchesLocation = filter === 'all' || card.dataset.location === filter || card.dataset.status === filter;
          card.style.display = matchesLocation ? 'block' : 'none';
        });
      });
    });
  
    // Search functionality
    searchInput.addEventListener('input', () => {
      const searchTerm = searchInput.value.toLowerCase();
      
      projectCards.forEach(card => {
        const title = card.querySelector('h3').textContent.toLowerCase();
        const location = card.querySelector('.location').textContent.toLowerCase();
        const matchesSearch = title.includes(searchTerm) || location.includes(searchTerm);
        
        // Only show if matches search AND current filter
        const currentFilter = document.querySelector('.filter-buttons button.active').dataset.filter;
        const matchesFilter = currentFilter === 'all' || 
                             card.dataset.location === currentFilter || 
                             card.dataset.status === currentFilter;
        
        card.style.display = (matchesSearch && matchesFilter) ? 'block' : 'none';
      });
    });
  
    // Modal functionality
    const modal = document.getElementById('project-modal');
    const modalContent = document.querySelector('.modal-body');
    const quickViewButtons = document.querySelectorAll('.quick-view');
    
    quickViewButtons.forEach(button => {
      button.addEventListener('click', () => {
        const projectId = button.dataset.project.toLowerCase().replace(/\s+/g, '-');
        const project = projectsData[projectId];
        
        if (project) {
          modalContent.innerHTML = `
            <div class="modal-gallery">
              <div class="main-image">
                <img src="../assets/images/projects/residential/${project.images[0]}" alt="${project.title}">
              </div>
              <div class="thumbnail-container">
                ${project.images.map(img => `
                  <img src="../assets/images/projects/residential/${img}" alt="${project.title}">
                `).join('')}
              </div>
            </div>
            <div class="modal-details">
              <h2>${project.title}</h2>
              <div class="project-meta">
                <span><svg viewBox="0 0 24 24" width="16" height="16"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg> ${project.location}</span>
                <span><svg viewBox="0 0 24 24" width="16" height="16"><path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11z"/></svg> ${project.year}</span>
                <span><svg viewBox="0 0 24 24" width="16" height="16"><path d="M3 5v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2zm16 14H5V5h14v14z"/></svg> ${project.size}</span>
              </div>
              <div class="project-status ${project.status.toLowerCase()}">${project.status}</div>
              <p>${project.description}</p>
              <h3>Features</h3>
              <ul class="features-list">
                ${project.features.map(feature => `<li>${feature}</li>`).join('')}
              </ul>
              <a href="../contact.html" class="btn btn-primary">Request Details</a>
            </div>
          `;
          
          // Initialize gallery functionality
          const thumbnails = document.querySelectorAll('.thumbnail-container img');
          const mainImage = document.querySelector('.main-image img');
          
          thumbnails.forEach(thumb => {
            thumb.addEventListener('click', () => {
              mainImage.src = thumb.src;
            });
          });
          
          modal.style.display = 'flex';
          document.body.style.overflow = 'hidden';
        }
      });
    });
  
    // Close modal
    document.querySelector('.modal-close').addEventListener('click', () => {
      modal.style.display = 'none';
      document.body.style.overflow = 'auto';
    });
  
    // Close when clicking outside modal
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
      }
    });
  
    // Pagination (simplified - would normally fetch data)
    const paginationButtons = document.querySelectorAll('.pagination button');
    
    paginationButtons.forEach(button => {
      if (!button.classList.contains('page')) return;
      
      button.addEventListener('click', () => {
        document.querySelector('.pagination .active').classList.remove('active');
        button.classList.add('active');
        // In real implementation, would fetch new page data here
      });
    });
  });