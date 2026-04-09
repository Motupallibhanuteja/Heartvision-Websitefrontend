document.addEventListener('DOMContentLoaded', () => {
    // Reveal animation logic
    const reveals = document.querySelectorAll('.reveal');
    
    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const revealPoint = 150;

        reveals.forEach(reveal => {
            const revealTop = reveal.getBoundingClientRect().top;
            if (revealTop < windowHeight - revealPoint) {
                reveal.add('active');
            }
        });
    };

    // Helper for adding classes safely
    const addClass = (el, className) => {
        if (el && el.classList) {
            el.classList.add(className);
        }
    };

    const revealHandler = () => {
        const windowHeight = window.innerHeight;
        reveals.forEach(el => {
            const revealTop = el.getBoundingClientRect().top;
            if (revealTop < windowHeight - 100) {
                addClass(el, 'active');
            }
        });
    };

    window.addEventListener('scroll', revealHandler);
    // Initial call to reveal items on screen with a small delay to ensure layout
    setTimeout(revealHandler, 100);

    // Mobile Menu Toggle
    const menuToggle = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('nav-active');
            menuToggle.classList.toggle('toggle');
        });
    }

    // Smooth navigation for internal links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            // Close mobile menu if open
            if (navLinks.classList.contains('nav-active')) {
                navLinks.classList.remove('nav-active');
                if (menuToggle) menuToggle.classList.remove('toggle');
            }

            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Navbar scroll effect
    const nav = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            addClass(nav, 'scrolled');
        } else {
            if (nav) nav.classList.remove('scrolled');
        }
    });

    console.log('HeartVision Landing Page Loaded.');
});
