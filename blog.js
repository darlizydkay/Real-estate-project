
document.addEventListener('DOMContentLoaded', function() {
    // Category Filtering
    const categoryLinks = document.querySelectorAll('.category-list a');
    const blogPosts = document.querySelectorAll('.blog-post');
    
    categoryLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Update active category
            categoryLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
            
            const category = this.dataset.category;
            
            // Filter posts
            blogPosts.forEach(post => {
                if (category === 'all' || post.dataset.category === category) {
                    post.style.display = 'block';
                } else {
                    post.style.display = 'none';
                }
            });
        });
    });
    
    // Search Functionality
    const searchInput = document.getElementById('blog-search');
    
    searchInput.addEventListener('input', function() {
        const searchTerm = this.value.toLowerCase();
        
        blogPosts.forEach(post => {
            const title = post.querySelector('h2 a, h3 a').textContent.toLowerCase();
            const excerpt = post.querySelector('.excerpt').textContent.toLowerCase();
            
            if (title.includes(searchTerm) || excerpt.includes(searchTerm)) {
                post.style.display = 'block';
            } else {
                post.style.display = 'none';
            }
        });
    });
    
    // Newsletter Form Submission
    const newsletterForm = document.getElementById('newsletter-form');
    
    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const email = document.getElementById('newsletter-email').value;
        
        // Here you would typically send to your backend
        console.log('Subscribed email:', email);
        
        // Show success message
        alert('Thank you for subscribing to our newsletter!');
        this.reset();
    });
    
    // Pagination (simulated)
    const paginationLinks = document.querySelectorAll('.pagination a:not(.prev, .next)');
    
    paginationLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // In a real implementation, this would load new content
            paginationLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
            
            // Scroll to top of posts
            document.querySelector('.blog-main').scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
    
    // Featured Post Animation
    const featuredPost = document.querySelector('.blog-post.featured');
    
    if (featuredPost) {
        featuredPost.addEventListener('mouseenter', function() {
            this.querySelector('.post-image img').style.transform = 'scale(1.03)';
        });
        
        featuredPost.addEventListener('mouseleave', function() {
            this.querySelector('.post-image img').style.transform = 'scale(1)';
        });
    }
});