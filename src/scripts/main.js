// This file contains JavaScript functionality for the portfolio project.
// It may handle interactive elements, such as smooth scrolling, form validation, or dynamic content loading.

document.addEventListener('DOMContentLoaded', function() {
    // Smooth scrolling for internal links
    const links = document.querySelectorAll('a[href^="#"]');
    for (const link of links) {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            targetElement.scrollIntoView({ behavior: 'smooth' });
        });
    }

    // Form validation example (if applicable)
    const form = document.querySelector('form');
    if (form) {
        form.addEventListener('submit', function(e) {
            const emailInput = form.querySelector('input[type="email"]');
            if (!emailInput.value) {
                e.preventDefault();
                alert('Please enter a valid email address.');
            }
        });
    }

    // Simple script for future interactivity (e.g., theme switch, dynamic sections)
    console.log("Portfolio loaded!");
});