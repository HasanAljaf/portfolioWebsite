/* Nav bar: hamburger menu */
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

function setMenuOpen(open) {
    navLinks.classList.toggle('active', open);
    menuToggle.classList.toggle('is-active', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}

function isMenuOpen() {
    return navLinks.classList.contains('active');
}

menuToggle.addEventListener('click', () => {
    setMenuOpen(!isMenuOpen());
});

// Close the menu when a nav link is clicked
navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMenuOpen(false));
});

// Close the menu with Escape and return focus to the menu button
document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isMenuOpen()) {
        setMenuOpen(false);
        menuToggle.focus();
    }
});


/* Footer: current year */
document.getElementById('year').textContent = new Date().getFullYear();


/* Contact form: submit with fetch and show the result inline */
const contactForm = document.querySelector('.contact-form');
const submitButton = document.getElementById('form-submit');
const formStatus = document.getElementById('form-status');

contactForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const buttonText = submitButton.textContent;
    submitButton.disabled = true;
    submitButton.textContent = 'Sending…';
    formStatus.textContent = '';

    try {
        const response = await fetch(contactForm.action, {
            method: 'POST',
            body: new FormData(contactForm),
            headers: { Accept: 'application/json' },
        });
        if (!response.ok) throw new Error(`Formspree returned ${response.status}`);

        contactForm.reset();
        formStatus.textContent = "Thanks! Your message is on its way. I'll get back to you soon.";
    } catch (error) {
        // Keep what the person typed so they can try again
        formStatus.textContent = 'Something went wrong. Please try again, or reach me on LinkedIn.';
    } finally {
        submitButton.disabled = false;
        submitButton.textContent = buttonText;
    }
});
