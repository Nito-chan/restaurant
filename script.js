document.addEventListener('DOMContentLoaded', () => {
    // 1. Sticky Navbar & Active Link
    const navbar = document.querySelector('.navbar');
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        // Sticky logic
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Active link logic
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });

    // 2. Menu Tabs Interaction
    const tabBtns = document.querySelectorAll('.tab-btn');
    const menuItems = document.querySelectorAll('.menu-item');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active button
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const category = btn.getAttribute('data-category');

            // Filter items with fade effect
            menuItems.forEach(item => {
                item.style.opacity = '0';
                setTimeout(() => {
                    if (item.getAttribute('data-category') === category) {
                        item.style.display = 'flex';
                        setTimeout(() => item.style.opacity = '1', 50);
                    } else {
                        item.style.display = 'none';
                    }
                }, 300);
            });
        });
    });

    // 3. Scroll Reveal Animation
    const observerOptions = {
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.animate-on-scroll').forEach(el => {
        observer.observe(el);
    });

    // 4. Booking Form Simulation
    const bookingForm = document.getElementById('booking-form');
    const formFeedback = document.getElementById('form-feedback');

    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Add loading state to button
            const submitBtn = bookingForm.querySelector('button');
            const originalText = submitBtn.innerText;
            submitBtn.innerText = 'Processing...';
            submitBtn.disabled = true;

            // Simulate API call
            setTimeout(() => {
                bookingForm.classList.add('hidden');
                formFeedback.classList.remove('hidden');
                
                // Reset form after a delay (optional)
                /*
                setTimeout(() => {
                    bookingForm.reset();
                    bookingForm.classList.remove('hidden');
                    formFeedback.classList.add('hidden');
                    submitBtn.innerText = originalText;
                    submitBtn.disabled = false;
                }, 5000);
                */
            }, 1500);
        });
    }

    // 5. Mobile Toggle (Simple implementation)
    const mobileToggle = document.querySelector('.mobile-toggle');
    const nav = document.querySelector('.nav-links');

    if (mobileToggle) {
        mobileToggle.addEventListener('click', () => {
            // For this version, we'll just log or show a simple alert 
            // since a full mobile menu requires more CSS for the overlay
            console.log('Mobile menu toggled');
            // nav.classList.toggle('mobile-active');
        });
    }
});