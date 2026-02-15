document.addEventListener('DOMContentLoaded', () => {

    // 1. Menu Hamburger Responsive
    const hamburger = document.querySelector('.hamburger');
    const nav = document.querySelector('.nav');

    hamburger.addEventListener('click', () => {
        nav.classList.toggle('active');
        hamburger.classList.toggle('is-active');

        const icon = hamburger.querySelector('i');
        if (nav.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
            if (window.innerWidth <= 768) {
                document.body.style.overflow = 'hidden';
            }
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
            document.body.style.overflow = '';
        }
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 768) {
                nav.classList.remove('active');
                hamburger.classList.remove('is-active');
                hamburger.querySelector('i').classList.remove('fa-times');
                hamburger.querySelector('i').classList.add('fa-bars');
                document.body.style.overflow = '';
            }
        });
    });


    // 2. Animations au Scroll (Intersection Observer)
    const elementsToObserve = document.querySelectorAll('.fade-in, .slide-in, .scale-up');

    const observerOptions = {
        root: null, // viewport
        rootMargin: '0px',
        threshold: 0.1 // 10% de l'élément doit être visible
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                // observer.unobserve(entry.target); // Décommenter si l'animation ne doit se jouer qu'une fois
            }
        });
    }, observerOptions);

    elementsToObserve.forEach(el => {
        observer.observe(el);
    });


    // 3. Parallaxe Légère dans la section Hero (uniquement sur grand écran)
    const heroSection = document.getElementById('hero');
    const heroVisualElements = document.querySelectorAll('.hero-visual-element');

    if (heroSection && heroVisualElements.length > 0 && window.innerWidth > 992) {
         window.addEventListener('mousemove', (e) => {
            const xCenter = window.innerWidth / 2;
            const yCenter = window.innerHeight / 2;
            
            const x = (e.pageX - xCenter) / 90;
            const y = (e.pageY - yCenter) / 90;

            heroVisualElements.forEach((el) => {
                const depth = parseFloat(el.dataset.depth) || 1;
                el.style.transform = `translate(${-x * depth}px, ${-y * depth}px)`;
            });
        });
    }


    // 4. Validation de Formulaire (Simple)
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            let isValid = true;
            const inputs = contactForm.querySelectorAll('input, textarea');

            inputs.forEach(input => {
                if (input.required && input.value.trim() === '') {
                    isValid = false;
                    input.style.border = '1px solid var(--color-accent)';
                } else {
                    input.style.border = '';
                }
            });

            if (!isValid) {
                e.preventDefault();
                alert('Veuillez remplir tous les champs requis avant de soumettre.');
            }
        });
    }
});