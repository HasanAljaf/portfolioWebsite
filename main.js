/* Nav Bar Hamburger Menu Functionality */
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        
        // Optional: Animate the hamburger into an 'X'
        menuToggle.classList.toggle('is-active');
    });

    // Close menu when a link is clicked
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });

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
            formStatus.textContent = 'Something went wrong. Please try again, or reach me on LinkedIn.';
        } finally {
            submitButton.disabled = false;
            submitButton.textContent = buttonText;
        }
    });
