document.addEventListener('DOMContentLoaded', () => {
    // ==========================================================================
    // 1. Dark/Light Theme Toggle
    // ==========================================================================
    const themeToggleBtn = document.getElementById('theme-toggle-btn');
    const htmlElement = document.documentElement;
    const themeIcon = themeToggleBtn.querySelector('i');

    // Check for saved theme preference, default to dark
    const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
    htmlElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);

    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        htmlElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('portfolio-theme', newTheme);
        updateThemeIcon(newTheme);
    });

    function updateThemeIcon(theme) {
        if (theme === 'dark') {
            themeIcon.className = 'fa-solid fa-sun';
        } else {
            themeIcon.className = 'fa-solid fa-moon';
        }
    }

    // ==========================================================================
    // 2. Mobile Menu Toggle
    // ==========================================================================
    const hamburgerBtn = document.getElementById('hamburger-menu-btn');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    hamburgerBtn.addEventListener('click', () => {
        hamburgerBtn.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close mobile menu when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburgerBtn.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Close menu when clicking outside of it
    document.addEventListener('click', (e) => {
        if (!hamburgerBtn.contains(e.target) && !navMenu.contains(e.target)) {
            hamburgerBtn.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });

    // ==========================================================================
    // 3. Typing Effect Animation
    // ==========================================================================
    const typingTextElement = document.getElementById('typing-text');
    const professions = [
        'Full Stack MERN Developer',
        'Java & JavaScript Developer',
        'Generative AI Enthusiast',
        'Quick Learner & Problem Solver'
    ];
    let professionIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function typeEffect() {
        const currentPhrase = professions[professionIndex];
        
        if (isDeleting) {
            // Removing characters
            typingTextElement.textContent = currentPhrase.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50; // Erasing is faster
        } else {
            // Typing characters
            typingTextElement.textContent = currentPhrase.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 100; // Normal typing speed
        }

        // Handle transitions
        if (!isDeleting && charIndex === currentPhrase.length) {
            // Word fully typed, pause before deleting
            typingSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            // Word fully deleted, move to next word
            isDeleting = false;
            professionIndex = (professionIndex + 1) % professions.length;
            typingSpeed = 500; // Small pause before starting next word
        }

        setTimeout(typeEffect, typingSpeed);
    }

    // Start typing effect
    if (typingTextElement) {
        setTimeout(typeEffect, 1000);
    }

    // ==========================================================================
    // 4. Scroll Reveal & Skill Progress Fill
    // ==========================================================================
    const revealElements = document.querySelectorAll('.scroll-reveal');
    const skillProgressBars = document.querySelectorAll('.skill-progress');
    const skillsSection = document.getElementById('skills');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                // Unobserve after showing
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // Special observer for skills progress bar animation
    const skillsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Fill up the progress bars when visible
                skillProgressBars.forEach(bar => {
                    const inlineStyle = bar.getAttribute('style');
                    // Ensure the inline width style matches target width
                    if (inlineStyle) {
                        const widthVal = inlineStyle.match(/width:\s*(\d+)%/);
                        if (widthVal && widthVal[1]) {
                            bar.style.width = widthVal[1] + '%';
                        }
                    }
                });
                skillsObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.2
    });

    if (skillsSection) {
        skillsObserver.observe(skillsSection);
    }

    // ==========================================================================
    // 5. Active Section Header Highlights
    // ==========================================================================
    const sections = document.querySelectorAll('section[id]');
    
    function highlightNavigation() {
        const scrollY = window.pageYOffset;
        
        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 120;
            const sectionId = section.getAttribute('id');
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                document.querySelector(`.nav-menu a[href*=${sectionId}]`)?.classList.add('active');
            } else {
                document.querySelector(`.nav-menu a[href*=${sectionId}]`)?.classList.remove('active');
            }
        });
    }

    window.addEventListener('scroll', highlightNavigation);

    // ==========================================================================
    // 6. Contact Form Verification & Submitting
    // ==========================================================================
    const contactForm = document.getElementById('contact-form');
    const formFeedback = document.getElementById('form-feedback');
    const submitBtn = contactForm.querySelector('.btn-submit');
    const submitBtnText = submitBtn.querySelector('span');
    const submitBtnIcon = submitBtn.querySelector('i');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Disable submit button and show loading state
        submitBtn.disabled = true;
        submitBtnText.textContent = 'Sending...';
        submitBtnIcon.className = 'fa-solid fa-circle-notch fa-spin';
        
        const name = document.getElementById('form-name').value.trim();
        const email = document.getElementById('form-email').value.trim();
        const subject = document.getElementById('form-subject').value.trim();
        const message = document.getElementById('form-message').value.trim();

        // Perform basic client-side verification
        if (!name || !email || !subject || !message) {
            showFeedback('Please fill out all fields.', 'error');
            resetSubmitBtn();
            return;
        }

        // Post form asynchronously to FormSubmit ajax endpoint
        fetch('https://formsubmit.co/ajax/rushikeshsonawane9764@gmail.com', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify({
                name: name,
                email: email,
                subject: subject,
                message: message
            })
        })
        .then(response => response.json())
        .then(data => {
            if (data.success === 'true' || data.success === true) {
                showFeedback(`Thank you, ${name}! Your message has been sent to my email successfully.`, 'success');
                contactForm.reset();
            } else {
                showFeedback('Oops! Something went wrong. Please try again.', 'error');
            }
            resetSubmitBtn();
        })
        .catch(err => {
            console.error(err);
            showFeedback('Oops! There was a connection issue. Please try again.', 'error');
            resetSubmitBtn();
        });
    });

    function showFeedback(message, type) {
        formFeedback.textContent = message;
        formFeedback.className = `form-feedback ${type}`;
        
        // Auto hide message after 6 seconds
        setTimeout(() => {
            formFeedback.style.display = 'none';
        }, 6000);
    }

    function resetSubmitBtn() {
        submitBtn.disabled = false;
        submitBtnText.textContent = 'Send Message';
        submitBtnIcon.className = 'fa-solid fa-paper-plane';
    }
});
