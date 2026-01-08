/* ===== MOBILE MENU ===== */
const menuIcon = document.querySelector('#menu-icon');
const navbar = document.querySelector('.navbar');

if (menuIcon && navbar) {
    menuIcon.onclick = () => {
        navbar.classList.toggle('active');
    };

    window.addEventListener('scroll', () => {
        navbar.classList.remove('active');
    });
}

/* ===== DARK / LIGHT MODE ===== */
const themeToggle = document.querySelector('#theme-toggle');

if (themeToggle) {
    themeToggle.onclick = () => {
        document.body.classList.toggle('light-mode');
        themeToggle.classList.toggle('bx-sun');
    };
}

/* ===== CONTACT FORM SUCCESS MESSAGE ===== */
const contactForm = document.querySelector('#contact-form');
const successMessage = document.querySelector('#success-message');

if (contactForm && successMessage) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const formData = new FormData(contactForm);

        await fetch(contactForm.action, {
            method: 'POST',
            body: formData,
            headers: {
                'Accept': 'application/json'
            }
        });

        contactForm.reset();
        contactForm.style.display = 'none';
        successMessage.style.display = 'block';
    });
}
