// =========================================
// 1. THEME TOGGLE LOGIC
// =========================================
const themeToggleBtn = document.getElementById('theme-toggle');
const htmlElement = document.documentElement;
const icon = themeToggleBtn.querySelector('i');

// Check local storage for theme preference
const currentTheme = localStorage.getItem('theme');
if (currentTheme) {
    htmlElement.setAttribute('data-bs-theme', currentTheme);
    updateIcon(currentTheme);
}

themeToggleBtn.addEventListener('click', () => {
    let theme = htmlElement.getAttribute('data-bs-theme');
    let newTheme = theme === 'dark' ? 'light' : 'dark';

    htmlElement.setAttribute('data-bs-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateIcon(newTheme);
});

function updateIcon(theme) {
    if (theme === 'dark') {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    } else {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
    }
}

// =========================================
// 2. TYPING ANIMATION
// =========================================
const textElement = document.querySelector('.typing-text');
const texts = ['Full Stack Developer', 'CSE Student', 'Tech Enthusiast'];
let count = 0;
let index = 0;
let currentText = '';
let letter = '';

function type() {
    if (count === texts.length) {
        count = 0;
    }
    currentText = texts[count];
    letter = currentText.slice(0, ++index);

    textElement.textContent = letter;

    if (letter.length === currentText.length) {
        setTimeout(() => {
            // Pause at end of word
            deleteText();
        }, 2000);
    } else {
        setTimeout(type, 100);
    }
}

type();

function deleteText() {
    currentText = texts[count];
    letter = currentText.slice(0, --index);

    textElement.textContent = letter;

    if (letter.length === 0) {
        count++;
        setTimeout(type, 500); // Pause before typing next word
    } else {
        setTimeout(deleteText, 50);
    }
}

// =========================================
// 3. SCROLL REVEAL ANIMATION
// =========================================
const revealElements = document.querySelectorAll('.reveal');

const revealCallback = (entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            // Optional: Stop observing once revealed
            // observer.unobserve(entry.target);
        }
    });
};

const revealOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
};

const revealObserver = new IntersectionObserver(revealCallback, revealOptions);

revealElements.forEach(el => {
    revealObserver.observe(el);
});

// =========================================
// 4. NAVBAR ACTIVE STATE & SMOOTH SCROLL
// =========================================
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';

    // Navbar background change on scroll
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('shadow-sm');
    } else {
        navbar.classList.remove('shadow-sm');
    }

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= (sectionTop - sectionHeight / 3)) {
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

// Smooth scroll for anchor links (if browser doesn't support scroll-behavior: smooth)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;

        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth'
            });
            // Close mobile menu if open
            const navbarCollapse = document.querySelector('.navbar-collapse');
            if (navbarCollapse.classList.contains('show')) {
                const bsCollapse = new bootstrap.Collapse(navbarCollapse, {
                    toggle: true
                });
                bsCollapse.hide();
            }
        }
    });
});

// =========================================
// 5. LIGHTBOX LOGIC
// =========================================
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const captionText = document.getElementById('caption');
const closeBtn = document.querySelector('.close-lightbox');

// Add click event to all "View Certificate" buttons
document.querySelectorAll('.cert-card a').forEach(link => {
    link.addEventListener('click', function (e) {
        e.preventDefault(); // Prevent default link behavior
        lightbox.style.display = "block";
        lightboxImg.src = this.getAttribute('href');

        // Get the title from the card
        const cardTitle = this.closest('.card-body').querySelector('.card-title').innerText;
        captionText.innerHTML = cardTitle;
    });
});

// Close button
if (closeBtn) {
    closeBtn.onclick = function () {
        lightbox.style.display = "none";
    }
}

// Close on outside click
window.onclick = function (event) {
    if (event.target == lightbox) {
        lightbox.style.display = "none";
    }
}
