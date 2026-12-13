// ResumeForge JavaScript

console.log("Welcome to ResumeForge!");

// Smooth navigation
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', function() {
        console.log("Navigation clicked:", this.textContent);
    });
});

// Template selection
const templateLinks = document.querySelectorAll('.template-card a');

templateLinks.forEach(link => {
    link.addEventListener('click', function() {
        console.log("Selected template:", this.href);
    });
});