// Current Year for Footer
document.getElementById('year').textContent = new Date().getFullYear();

// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const mobileMenu = document.querySelector('.mobile-menu');
const closeMenu = document.querySelector('.close-menu');
const mobileLinks = document.querySelectorAll('.mobile-menu a');

if (hamburger && mobileMenu && closeMenu) {
    hamburger.addEventListener('click', () => {
        mobileMenu.classList.add('active');
    });

    closeMenu.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
    });

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
        });
    });
}

// Navbar Scroll Effect
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Scroll Spy for Navbar Links
const sections = document.querySelectorAll('section');
const desktopNavLinks = document.querySelectorAll('.nav-links li a');
const mobileNavLinks = document.querySelectorAll('.mobile-menu ul li a');

const scrollSpyObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const currentId = entry.target.getAttribute('id');
            
            // Update Desktop Nav
            desktopNavLinks.forEach(link => {
                if (link.getAttribute('href') === `#${currentId}`) {
                    desktopNavLinks.forEach(l => {
                        l.classList.remove('active');
                        const dot = l.querySelector('.dot');
                        if (dot) dot.remove();
                    });
                    
                    link.classList.add('active');
                    const dotSpan = document.createElement('span');
                    dotSpan.classList.add('dot');
                    link.appendChild(dotSpan);
                }
            });

            // Update Mobile Nav
            mobileNavLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${currentId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}, { rootMargin: "-40% 0px -60% 0px" });

sections.forEach(section => {
    scrollSpyObserver.observe(section);
});

// =========================================
// World-Class Premium Animations Setup
// =========================================

// Remove old animation classes that conflict
document.querySelectorAll('.fade-in, .fade-in-up, .fade-in-left, .fade-in-right').forEach(el => {
    el.classList.remove('fade-in', 'fade-in-up', 'fade-in-left', 'fade-in-right');
});

// Setup new premium classes
// 1. Hero
const heroContent = document.querySelector('.hero-content');
if (heroContent) heroContent.classList.add('reveal-scale-up');
const heroVisuals = document.querySelector('.hero-visuals');
if (heroVisuals) heroVisuals.classList.add('reveal-blur-in');

// 2. Sections Headers
document.querySelectorAll('.section-header').forEach(el => el.classList.add('reveal-blur-in'));

// 3. About
const aboutContent = document.querySelector('.about-content');
if (aboutContent) aboutContent.classList.add('reveal-fade-left');
const aboutStats = document.querySelector('.about-stats');
if (aboutStats) aboutStats.classList.add('reveal-fade-right');

// 4. Skills Cards
document.querySelectorAll('.skill-category').forEach((el, index) => {
    el.classList.add('reveal-fade-up', `delay-${(index % 3 + 1) * 100}`);
});

// 5. Projects & Internships Cards
document.querySelectorAll('.project-card, .internship-card').forEach((el, index) => {
    el.classList.add('reveal-fade-up', `delay-${(index % 3 + 1) * 100}`);
});

// 6. Achievements
document.querySelectorAll('.bento-card').forEach((el, index) => {
    el.classList.add('reveal-scale-up', `delay-${(index % 4 + 1) * 100}`);
});

// 7. Timeline
document.querySelectorAll('.timeline-item').forEach((el, index) => {
    if (el.classList.contains('left')) {
        el.classList.add('reveal-fade-right', `delay-${(index % 3 + 1) * 100}`);
    } else {
        el.classList.add('reveal-fade-left', `delay-${(index % 3 + 1) * 100}`);
    }
});

// 8. Contact
const contactInfo = document.querySelector('.contact-info');
if (contactInfo) contactInfo.classList.add('reveal-fade-left');
const contactFormDiv = document.querySelector('.contact-form');
if (contactFormDiv) contactFormDiv.classList.add('reveal-fade-right');

// Set up Intersection Observer for Animations
const premiumObserverOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
};

const premiumObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            
            // Statistics Counter Animation Trigger
            if (entry.target.classList.contains('about-stats') && !entry.target.dataset.counted) {
                animateCounters();
                entry.target.dataset.counted = true;
            }
            
            // Timeline Animation Trigger
            if (entry.target.classList.contains('timeline')) {
                entry.target.classList.add('active');
            }

            premiumObserver.unobserve(entry.target);
        }
    });
}, premiumObserverOptions);

// Observe all elements with reveal classes
document.querySelectorAll('.reveal-fade-up, .reveal-fade-left, .reveal-fade-right, .reveal-scale-up, .reveal-blur-in, .timeline, .about-stats').forEach(el => {
    premiumObserver.observe(el);
});

// Number Counter Animation Function
function animateCounters() {
    const counters = document.querySelectorAll('.stat-card h3');
    counters.forEach(counter => {
        const text = counter.innerText;
        const target = parseFloat(text.replace(/[^0-9.]/g, ''));
        const suffix = text.replace(/[0-9.]/g, ''); // get '+' or similar
        
        // Skip if not a number
        if (isNaN(target)) return;
        
        counter.innerText = '0' + suffix;
        
        let current = 0;
        const duration = 2000; // 2 seconds
        const stepTime = 20;
        const steps = duration / stepTime;
        const increment = target / steps;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                counter.innerText = (target % 1 === 0 ? target : target.toFixed(2)) + suffix;
                clearInterval(timer);
            } else {
                counter.innerText = (target % 1 === 0 ? Math.floor(current) : current.toFixed(2)) + suffix;
            }
        }, stepTime);
    });
}

// Contact Form Submit Simulator
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

if (contactForm) {
    const submitBtn = contactForm.querySelector('button');
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Simulate Loading
        const originalBtnHTML = submitBtn.innerHTML;
        submitBtn.innerHTML = 'Sending...';
        submitBtn.disabled = true;
        
        setTimeout(() => {
            submitBtn.innerHTML = 'Message Sent Successfully!';
            submitBtn.style.background = 'var(--success, #28a745)';
            submitBtn.style.color = '#fff';
            
            if (formStatus) {
                formStatus.textContent = "Thank you for reaching out. I will get back to you soon.";
                formStatus.style.display = 'block';
                formStatus.style.color = 'var(--success, #28a745)';
            }
            
            contactForm.reset();
            
            // Reset button after 3 seconds
            setTimeout(() => {
                submitBtn.innerHTML = originalBtnHTML;
                submitBtn.disabled = false;
                submitBtn.style = '';
                if (formStatus) formStatus.style.display = 'none';
            }, 3000);
            
        }, 1500);
    });
}

// Image Lightbox Modal Functionality
const modal = document.getElementById("imageModal");
const modalImg = document.getElementById("expandedImg");

function openModal(imageSrc) {
    if(modal && modalImg) {
        modal.classList.add("active");
        modalImg.src = imageSrc;
        document.body.style.overflow = "hidden"; // Prevent scrolling when modal is open
    }
}

function closeModal() {
    if(modal) {
        modal.classList.remove("active");
        document.body.style.overflow = "auto"; // Re-enable scrolling
    }
}

// Close modal when clicking outside the image
if (modal) {
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });
}

// Project Details Toggle (Inline - for other cards)
function toggleProjectDetails(btn) {
    const detailsDiv = btn.closest('.project-info').querySelector('.project-details');
    if (detailsDiv) {
        if (detailsDiv.style.display === 'none' || detailsDiv.style.display === '') {
            detailsDiv.style.display = 'block';
            detailsDiv.classList.add('fade-in-up', 'appear');
            btn.innerHTML = 'Hide Details <i class="fa-solid fa-arrow-up"></i>';
        } else {
            detailsDiv.style.display = 'none';
            btn.innerHTML = 'About Project <i class="fa-solid fa-arrow-right"></i>';
        }
    }
}

// Side Panel Logic
function openSidePanel(btn) {
    const sidePanel = document.getElementById('projectSidePanel');
    const overlay = document.getElementById('sidePanelOverlay');
    const spContent = document.getElementById('spContent');
    
    const parentNode = btn.closest('.card') || btn.closest('.project-info');
    const hiddenData = parentNode ? parentNode.querySelector('.side-panel-data') : null;
    
    if (hiddenData && sidePanel && overlay && spContent) {
        spContent.innerHTML = hiddenData.innerHTML;
        sidePanel.classList.add('active');
        overlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeSidePanel() {
    const sidePanel = document.getElementById('projectSidePanel');
    const overlay = document.getElementById('sidePanelOverlay');
    if (sidePanel && overlay) {
        sidePanel.classList.remove('active');
        overlay.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
}

// Contact Form Submission (AJAX - No Page Reload)
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault(); // Prevent page reload to not disturb the process
            
            const btn = contactForm.querySelector('button[type="submit"]');
            const originalBtnText = btn.innerHTML;
            btn.innerHTML = 'Sending... <i class="fa-solid fa-spinner fa-spin"></i>';
            btn.disabled = true;

            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const subject = document.getElementById('subject').value;
            const message = document.getElementById('message').value;

            // Using formsubmit.co AJAX API for seamless email sending
            fetch("https://formsubmit.co/ajax/madhan.r8015@gmail.com", {
                method: "POST",
                headers: { 
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify({
                    name: name,
                    email: email,
                    _subject: subject, // formsubmit uses _subject for the email subject
                    message: message
                })
            })
            .then(response => response.json())
            .then(data => {
                btn.innerHTML = 'Sent Successfully! <i class="fa-solid fa-check"></i>';
                btn.style.backgroundColor = 'var(--primary)'; 
                contactForm.reset();
                
                setTimeout(() => {
                    btn.innerHTML = originalBtnText;
                    btn.disabled = false;
                    btn.style.backgroundColor = '';
                }, 4000);
            })
            .catch(error => {
                console.error('Error:', error);
                btn.innerHTML = 'Failed! Try Again';
                
                setTimeout(() => {
                    btn.innerHTML = originalBtnText;
                    btn.disabled = false;
                }, 4000);
            });
        });
    }
});
