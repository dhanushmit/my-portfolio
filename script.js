document.addEventListener('DOMContentLoaded', () => {

    // ==== Theme (Light/Dark Mode) Toggle ====
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;
    const themeIcon = themeToggle.querySelector('i');

    // Check for saved theme in localStorage
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
        body.classList.remove('dark-mode');
        body.classList.add('light-mode');
        themeIcon.classList.remove('fa-sun');
        themeIcon.classList.add('fa-moon');
    }

    themeToggle.addEventListener('click', () => {
        body.classList.toggle('light-mode');
        body.classList.toggle('dark-mode');

        // Save theme preference
        if (body.classList.contains('light-mode')) {
            localStorage.setItem('theme', 'light');
            themeIcon.classList.remove('fa-sun');
            themeIcon.classList.add('fa-moon');
        } else {
            localStorage.setItem('theme', 'dark');
            themeIcon.classList.remove('fa-moon');
            themeIcon.classList.add('fa-sun');
        }
    });

    // ==== Smooth Scrolling for Nav Links ====
    const navLinks = document.querySelectorAll('header nav ul li a');

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = e.currentTarget.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                // Calculate position, accounting for the fixed header
                const headerOffset = document.querySelector('header').offsetHeight;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ==== Clickable Project Cards ====
    const clickableCards = document.querySelectorAll('.project-card[data-href]');

    clickableCards.forEach(card => {
        const href = card.getAttribute('data-href');
        if (!href) return;

        const openCardLink = (event) => {
            const clickedInteractive = event.target.closest('a, button, input, textarea, select, label');
            if (clickedInteractive) return;
            window.open(href, '_blank', 'noopener');
        };

        card.addEventListener('click', openCardLink);
        card.addEventListener('keydown', (event) => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                window.open(href, '_blank', 'noopener');
            }
        });
    });

    // ==== Download Resume Button ====
    // IMPORTANT: Replace 'path/to/your-resume.pdf' with the actual path to your resume file.
    const downloadBtn = document.getElementById('download-resume');
    downloadBtn.addEventListener('click', (e) => {
        // If your resume is not in the same folder, update the path
        const resumePath = 'path/to/your-resume.pdf'; 
        
        // This line simply opens the file. 
        // For an actual "download", you can add the 'download' attribute to the <a> tag in your HTML.
        // e.g., <a href="your-resume.pdf" class="btn btn-secondary" download>Download Resume</a>
        // For this example, we'll just open it.
        
        // If you keep the <a> tag as-is, this JS is not strictly needed,
        // but it's here to show you how to handle it.
        // For simplicity, just add `download` to your <a> tag in the HTML.
    });


  
    // ==== Contact Form Submission ====
    const contactForm = document.getElementById('contact-form');
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // ... all the code inside this block ...
        
        contactForm.reset();
    });

});
