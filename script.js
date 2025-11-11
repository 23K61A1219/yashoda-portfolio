// Smooth scrolling for navigation links
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        target.scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Toggle details for buttons
document.querySelectorAll('.toggle-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const targetId = this.getAttribute('data-target');
        const targetElement = document.getElementById(targetId);
        if (targetElement.classList.contains('hidden')) {
            targetElement.classList.remove('hidden');
            this.textContent = 'Hide Details';
        } else {
            targetElement.classList.add('hidden');
            this.textContent = 'Show Details';
        }
    });
});

// Simple contact form handler (logs to console; replace with actual backend)
document.getElementById('contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Thank you for your message! (This is a demo; integrate with a service like EmailJS for real sending.)');
    // Example: Use EmailJS or fetch to send data
});