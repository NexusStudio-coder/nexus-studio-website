// This file contains the JavaScript code for the website.
// It includes functionality for interactivity, event handling, and dynamic content loading.

document.addEventListener('DOMContentLoaded', () => {
    // Initialize the navigation toggle for mobile view
    const burger = document.querySelector('.burger');
    const nav = document.querySelector('.nav');

    if (burger) {
        burger.addEventListener('click', () => {
            nav.classList.toggle('is-open');
            burger.classList.toggle('is-active');
        });
    }

    // Smooth scrolling for anchor links
    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Load content dynamically from JSON file
    fetch('./data/content.json')
        .then(response => response.json())
        .then(data => {
            // Example of populating a section with data
            const contentSection = document.querySelector('.content-section');
            if (contentSection) {
                contentSection.innerHTML = data.content.map(item => `
                    <div class="content-item">
                        <h3>${item.title}</h3>
                        <p>${item.description}</p>
                    </div>
                `).join('');
            }
        })
        .catch(error => console.error('Error loading content:', error));
});