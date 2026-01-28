/* script.js */
document.addEventListener('DOMContentLoaded', () => {
    // Smooth Scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Scroll Animation
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
            }
        });
    });

    const hiddenElements = document.querySelectorAll('.hidden');
    hiddenElements.forEach((el) => observer.observe(el));

    // Login Overlay & Transition Logic
    const loginForm = document.getElementById('loginForm');
    const loginOverlay = document.getElementById('login-overlay');
    const mainContent = document.getElementById('main-content');

    // Typing Effect Function
    function startTypingEffect() {
        const textElement = document.querySelector('.typing-text');
        const texts = ["UI/UX Enthusiast", "Peserta MABIM 2026", "Student of Computer Science"];
        let count = 0;
        let index = 0;
        let currentText = '';
        let letter = '';

        (function type() {
            if (count === texts.length) {
                count = 0;
            }
            currentText = texts[count];
            letter = currentText.slice(0, ++index);

            if (textElement) {
                textElement.textContent = letter;
            }

            if (letter.length === currentText.length) {
                count++;
                index = 0;
                setTimeout(type, 2000); // Pause before next word
            } else {
                setTimeout(type, 100);
            }
        })();
    }

    if (loginForm && loginOverlay && mainContent) {
        // We have the setup, wait for login
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const btn = loginForm.querySelector('button[type="submit"]');

            // Loading effect
            btn.textContent = 'Memproses...';
            btn.style.opacity = '0.8';
            btn.disabled = true;

            setTimeout(() => {
                // Success feedback
                btn.textContent = 'Berhasil!';
                btn.style.background = 'linear-gradient(135deg, #00ff88, #00ffe5)';

                setTimeout(() => {
                    // 1. Animate Overlay Out
                    loginOverlay.classList.add('fade-out-up');

                    // 2. Animate Main Content In
                    mainContent.classList.remove('main-content-hidden');
                    mainContent.classList.add('main-content-visible');

                    // 3. Start typing effect after transition
                    setTimeout(() => {
                        startTypingEffect();
                    }, 500);

                }, 500);
            }, 1000);
        });
    } else {
        // Fallback: If elements are missing (e.g. user removed overlay), just show content
        if (mainContent) {
            mainContent.classList.remove('main-content-hidden');
            mainContent.classList.add('main-content-visible');
        }
        startTypingEffect();
    }

    // Logout Functionality
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', (e) => {
            e.preventDefault();

            if (loginOverlay && mainContent && loginForm) {
                // 1. Fade OUT main content
                mainContent.classList.remove('main-content-visible');
                mainContent.classList.add('main-content-hidden');

                // 2. Bring BACK login overlay
                loginOverlay.classList.remove('fade-out-up');

                // 3. Reset Form
                const btn = loginForm.querySelector('button[type="submit"]');
                btn.textContent = 'Masuk';
                btn.style.background = ''; // Reset to default CSS
                btn.style.opacity = '1';
                btn.disabled = false;

                loginForm.reset();
            }
        });
    }
});
