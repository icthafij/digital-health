// Simple script to handle interactions
document.addEventListener('DOMContentLoaded', () => {
    
    // Mobile Menu Toggle (Basic implementation)
    const toggle = document.querySelector('.mobile-menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if(toggle) {
        toggle.addEventListener('click', () => {
            alert("This is a prototype. In the WordPress theme, this will open the mobile drawer menu.");
        });
    }

    // Search Bar Interaction
    const searchBtn = document.querySelector('.search-box button');
    if(searchBtn) {
        searchBtn.addEventListener('click', () => {
            const query = document.querySelector('.search-box input').value;
            if(query) {
                alert(`Searching for: ${query}\n(This will hook into WP Search)`);
            }
        });
    }

    // Smooth Scroll for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
});