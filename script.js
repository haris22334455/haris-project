document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================
       1. MOBILE HAMBURGER MENU TOGGLE
       ========================================== */
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            // Toggle the 'show' class on the menu
            navMenu.classList.toggle('show');

            // Change hamburger icon to an 'X' when open
            if (navMenu.classList.contains('show')) {
                hamburger.innerHTML = '✕';
            } else {
                hamburger.innerHTML = '☰';
            }
        });
    }

    /* ==========================================
       2. HERO IMAGE SLIDER
       ========================================== */
    const heroSection = document.querySelector('.hero');
    const dots = document.querySelectorAll('.slider-dots .dot');

    // Array of placeholder images for the slider
    const images = [
        'background img/1.png',
        'background img/1742407797090.jpg',
        'background img/IMG20220801102450Slider-scaled.jpg',
        'background img/pic_1683553852.jpg'
    ];

    let currentIndex = 0;
    let sliderInterval;

    function changeSlide(index) {
        // Update the background image with a smooth fade effect
        heroSection.style.transition = 'background-image 0.5s ease-in-out';
        heroSection.style.backgroundImage = `url('${images[index]}')`;

        // Remove 'active' class from all dots, add to the current one
        dots.forEach(dot => dot.classList.remove('active'));
        dots[index].classList.add('active');

        currentIndex = index;
    }

    function nextSlide() {
        let newIndex = currentIndex + 1;
        if (newIndex >= images.length) newIndex = 0;
        changeSlide(newIndex);
    }

    // Start automatic sliding
    function startSlider() {
        sliderInterval = setInterval(nextSlide, 5000); // Changes every 5 seconds
    }

    // Stop sliding (used when a user manually clicks a dot)
    function stopSlider() {
        clearInterval(sliderInterval);
    }

    // Add click events to the pagination dots
    if (heroSection && dots.length > 0) {
        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                stopSlider(); // Pause auto-play
                changeSlide(index); // Jump to clicked slide
                startSlider(); // Resume auto-play
            });
        });

        // Preload images so they don't blink when loading for the first time
        images.forEach(imgUrl => {
            const img = new Image();
            img.src = imgUrl;
        });

        startSlider(); // Initialize the slider
    }
});
document.addEventListener('DOMContentLoaded', () => {

    // ... (Aap ka pehle wala mobile menu aur slider ka code yahan hoga) ...

    /* ==========================================
       3. NUMBER COUNTER ANIMATION (HIGHLIGHTS)
       ========================================== */
    const stats = document.querySelectorAll('.stat-number');
    const highlightsSection = document.querySelector('.highlights-section');

    // Step 1: Har number ka actual value save karein aur usay 0 kar dein
    stats.forEach(stat => {
        // Asal number ko data-target attribute mein save kar rahe hain
        const target = parseInt(stat.innerText);
        stat.setAttribute('data-target', target);
        stat.innerText = '0'; // Initial text ko 0 kar diya
    });

    // Step 2: Number ko 0 se target tak animate karne ka function
    const animateCounter = (stat) => {
        const target = +stat.getAttribute('data-target');
        const speed = 100; // Speed control karne ke liye (Bara number = slow animation)

        const updateCount = () => {
            const current = +stat.innerText;
            // Increment calculate kar rahe hain ta ke sab numbers taqreeban aik sath khatam hon
            const increment = target / speed;

            if (current < target) {
                stat.innerText = Math.ceil(current + increment);
                setTimeout(updateCount, 20); // Har 20ms baad update karega
            } else {
                stat.innerText = target; // Make sure exact number par stop ho
            }
        };

        updateCount();
    };

    // Step 3: Intersection Observer banayen ta ke scroll karne par animation chale
    if (highlightsSection && stats.length > 0) {
        const observerOptions = {
            root: null,
            threshold: 0.5 // Jab 50% section screen par nazar aaye tab trigger ho
        };

        const statsObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // Jab section screen par aa jaye to har number par animation chala dein
                    const statElements = entry.target.querySelectorAll('.stat-number');
                    statElements.forEach(animateCounter);

                    // Animation aik dafa chalne ke baad observer ko stop kar dein
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        statsObserver.observe(highlightsSection);
    }

    /* ==========================================
       4. CONTACT FORM MODAL & VALIDATION
       ========================================== */
    const contactForm = document.getElementById('contactForm');
    const contactSection = document.getElementById('contact');
    const openContactBtn = document.getElementById('openContactBtn');
    const closeContactBtn = document.getElementById('closeContactBtn');
    const formSuccess = document.getElementById('formSuccess');

    // Open Modal
    if (openContactBtn && contactSection) {
        openContactBtn.addEventListener('click', (e) => {
            e.preventDefault();
            contactSection.classList.add('show');
        });
    }

    // Close Modal
    if (closeContactBtn && contactSection) {
        closeContactBtn.addEventListener('click', () => {
            contactSection.classList.remove('show');
            formSuccess.style.display = 'none'; // hide success message on close
        });
    }

    // Close when clicking outside
    if (contactSection) {
        window.addEventListener('click', (e) => {
            if (e.target === contactSection) {
                contactSection.classList.remove('show');
                formSuccess.style.display = 'none';
            }
        });
    }

    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault(); // Prevent default submission either way

            let isValid = true;

            // Get fields
            const nameField = document.getElementById('name');
            const emailField = document.getElementById('email');
            const messageField = document.getElementById('message');

            // Get error spans
            const nameError = document.getElementById('nameError');
            const emailError = document.getElementById('emailError');
            const messageError = document.getElementById('messageError');

            // Reset errors
            nameField.classList.remove('invalid');
            emailField.classList.remove('invalid');
            messageField.classList.remove('invalid');
            nameError.innerText = '';
            emailError.innerText = '';
            messageError.innerText = '';
            formSuccess.style.display = 'none';

            // Validate Name
            if (nameField.value.trim() === '') {
                nameField.classList.add('invalid');
                nameError.innerText = 'Name is required.';
                isValid = false;
            }

            // Validate Email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (emailField.value.trim() === '') {
                emailField.classList.add('invalid');
                emailError.innerText = 'Email is required.';
                isValid = false;
            } else if (!emailRegex.test(emailField.value.trim())) {
                emailField.classList.add('invalid');
                emailError.innerText = 'Please enter a valid email address.';
                isValid = false;
            }

            // Validate Message
            if (messageField.value.trim() === '') {
                messageField.classList.add('invalid');
                messageError.innerText = 'Message is required.';
                isValid = false;
            }

            // If valid, submit via Fetch (AJAX)
            if (isValid) {
                const submitBtn = document.getElementById('submitBtn');
                const originalBtnText = submitBtn.innerText;
                submitBtn.innerText = 'Sending...';
                submitBtn.disabled = true;

                const formData = new FormData(contactForm);

                fetch(contactForm.action, {
                    method: 'POST',
                    body: formData,
                    headers: {
                        'Accept': 'application/json'
                    }
                }).then(response => {
                    if (response.ok) {
                        formSuccess.style.display = 'block';
                        contactForm.reset();
                    } else {
                        alert("Oops! There was a problem submitting your form");
                    }
                }).catch(error => {
                    alert("Oops! There was a problem submitting your form");
                }).finally(() => {
                    submitBtn.innerText = originalBtnText;
                    submitBtn.disabled = false;
                });
            }
        });
    }
});