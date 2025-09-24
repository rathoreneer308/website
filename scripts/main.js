// This file contains JavaScript functionality for the portfolio.
// You can add interactive elements or animations here.

document.addEventListener('DOMContentLoaded', () => {
    const contactButton = document.getElementById('contact-button');
    const contactInfo = document.getElementById('contact-info');

    contactButton.addEventListener('click', () => {
        contactInfo.classList.toggle('visible');
    });
});