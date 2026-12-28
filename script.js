/* =========================================================
   KHUSHI'S INTERACTIVE PORTFOLIO
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
       1. SMOOTH SCROLLING
       ===================================================== */

    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", function (e) {

            const targetId = this.getAttribute("href");

            if (targetId === "#") return;

            const target = document.querySelector(targetId);

            if (target) {
                e.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }

        });

    });


    /* =====================================================
       2. CURSOR GLOW
       ===================================================== */

    const cursorGlow = document.createElement("div");

    cursorGlow.className = "cursor-glow";

    document.body.appendChild(cursorGlow);

    document.addEventListener("mousemove", (e) => {

        cursorGlow.style.left = `${e.clientX}px`;
        cursorGlow.style.top = `${e.clientY}px`;

    });


    /* =====================================================
       3. ACTIVE NAVIGATION LINK
       ===================================================== */

    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll(".navbar nav a");

    function updateActiveNav() {

        let currentSection = "";

        sections.forEach(section => {

            const sectionTop = section.offsetTop - 180;
            const sectionHeight = section.offsetHeight;

            if (
                window.scrollY >= sectionTop &&
                window.scrollY < sectionTop + sectionHeight
            ) {
                currentSection = section.getAttribute("id");
            }

        });

        navLinks.forEach(link => {

            link.classList.remove("active");

            if (link.getAttribute("href") === `#${currentSection}`) {
                link.classList.add("active");
            }

        });

    }

    window.addEventListener("scroll", updateActiveNav);

    updateActiveNav();


    /* =====================================================
       4. SCROLL REVEAL ANIMATION
       ===================================================== */

    const revealElements = document.querySelectorAll(
        ".section, .skill-card, .project-card, .design-card, .internship-card, .stat-card"
    );

    revealElements.forEach(element => {
        element.classList.add("reveal");
    });


    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12
        }
    );


    revealElements.forEach(element => {
        revealObserver.observe(element);
    });


    /* =====================================================
       5. STAGGER CARD ANIMATION
       ===================================================== */

    const cardGroups = [
        ".skills-grid .skill-card",
        ".projects-grid .project-card",
        ".design-grid .design-card",
        ".about-stats .stat-card",
        ".internship-container .internship-card"
    ];

    cardGroups.forEach(selector => {

        const cards = document.querySelectorAll(selector);

        cards.forEach((card, index) => {

            card.style.transitionDelay = `${index * 100}ms`;

        });

    });


    /* =====================================================
       6. 3D CARD TILT EFFECT
       ===================================================== */

    const tiltCards = document.querySelectorAll(
        ".skill-card, .project-card, .design-card, .stat-card, .internship-card"
    );


    tiltCards.forEach(card => {

        card.addEventListener("mousemove", (e) => {

            if (window.innerWidth < 768) return;

            const rect = card.getBoundingClientRect();

            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((y - centerY) / centerY) * -5;
            const rotateY = ((x - centerX) / centerX) * 5;

            card.style.transform = `
                perspective(1000px)
                rotateX(${rotateX}deg)
                rotateY(${rotateY}deg)
                translateY(-8px)
            `;

        });


        card.addEventListener("mouseleave", () => {

            card.style.transform = "";

        });

    });


    /* =====================================================
       7. HERO TYPING ANIMATION
       ===================================================== */

    const heroSubtitle = document.querySelector(".hero h2");


    if (heroSubtitle) {

        const roles = [
            "Computer Science Student",
            "Web Developer",
            "Data Analytics Enthusiast",
            "Machine Learning Explorer",
            "Creative Designer"
        ];

        let roleIndex = 0;
        let characterIndex = 0;
        let deleting = false;


        function typeRole() {

            const currentRole = roles[roleIndex];

            if (!deleting) {

                characterIndex++;

            } else {

                characterIndex--;

            }


            heroSubtitle.innerHTML = `
                ${currentRole.substring(0, characterIndex)}
                <span class="typing-cursor">|</span>
            `;


            let typingSpeed = deleting ? 45 : 80;


            if (!deleting && characterIndex === currentRole.length) {

                typingSpeed = 1800;
                deleting = true;

            }


            else if (deleting && characterIndex === 0) {

                deleting = false;

                roleIndex++;

                if (roleIndex >= roles.length) {
                    roleIndex = 0;
                }

                typingSpeed = 400;

            }


            setTimeout(typeRole, typingSpeed);

        }


        typeRole();

    }


    /* =====================================================
       8. HERO FLOATING CARDS
       ===================================================== */

    const floatingCards = document.querySelectorAll(".floating-card");


    floatingCards.forEach((card, index) => {

        const delay = index * 0.7;

        card.style.animation = `
            floatingCard 4s ease-in-out ${delay}s infinite
        `;

    });


    /* =====================================================
       9. MOUSE PARALLAX ON HERO
       ===================================================== */

    const heroVisual = document.querySelector(".hero-visual");


    if (heroVisual) {

        document.addEventListener("mousemove", (e) => {

            if (window.innerWidth < 900) return;

            const x = (window.innerWidth / 2 - e.clientX) / 60;
            const y = (window.innerHeight / 2 - e.clientY) / 60;

            heroVisual.style.transform = `
                translate(${x}px, ${y}px)
            `;

        });

    }


    /* =====================================================
       10. ANIMATED COUNTERS
       ===================================================== */

    const stats = document.querySelectorAll(".stat-card strong");


    const counterObserver = new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (!entry.isIntersecting) return;

                const element = entry.target;

                const text = element.textContent.trim();

                const numberMatch = text.match(/[\d.]+/);

                if (!numberMatch) return;

                const finalNumber = parseFloat(numberMatch[0]);

                const suffix = text.replace(numberMatch[0], "");

                let current = 0;

                const duration = 1200;

                const startTime = performance.now();


                function animateCounter(currentTime) {

                    const progress = Math.min(
                        (currentTime - startTime) / duration,
                        1
                    );


                    const easeOut = 1 - Math.pow(1 - progress, 3);

                    current = finalNumber * easeOut;


                    if (finalNumber % 1 !== 0) {

                        element.textContent =
                            current.toFixed(1) + suffix;

                    } else {

                        element.textContent =
                            Math.floor(current) + suffix;

                    }


                    if (progress < 1) {

                        requestAnimationFrame(animateCounter);

                    } else {

                        element.textContent =
                            finalNumber + suffix;

                    }

                }


                requestAnimationFrame(animateCounter);

                counterObserver.unobserve(element);

            });

        },
        {
            threshold: 0.6
        }
    );


    stats.forEach(stat => {
        counterObserver.observe(stat);
    });


    /* =====================================================
       11. DESIGN POSTER LIGHTBOX
       ===================================================== */

    const designImages = document.querySelectorAll(".design-card img");


    if (designImages.length > 0) {

        const lightbox = document.createElement("div");

        lightbox.className = "lightbox";


        lightbox.innerHTML = `
            <button class="lightbox-close">&times;</button>
            <img src="" alt="Design Preview">
        `;


        document.body.appendChild(lightbox);


        const lightboxImage = lightbox.querySelector("img");
        const closeButton = lightbox.querySelector(".lightbox-close");


        designImages.forEach(image => {

            image.style.cursor = "zoom-in";


            image.addEventListener("click", () => {

                lightboxImage.src = image.src;

                lightboxImage.alt =
                    image.alt || "Design Preview";

                lightbox.classList.add("active");

                document.body.style.overflow = "hidden";

            });

        });


        function closeLightbox() {

            lightbox.classList.remove("active");

            document.body.style.overflow = "";

        }


        closeButton.addEventListener(
            "click",
            closeLightbox
        );


        lightbox.addEventListener("click", e => {

            if (e.target === lightbox) {
                closeLightbox();
            }

        });


        document.addEventListener("keydown", e => {

            if (e.key === "Escape") {
                closeLightbox();
            }

        });

    }


    /* =====================================================
       12. PARTICLE BACKGROUND
       ===================================================== */

    const particleContainer = document.createElement("div");

    particleContainer.className = "particles";

    document.body.prepend(particleContainer);


    const particleCount =
        window.innerWidth < 768 ? 25 : 50;


    for (let i = 0; i < particleCount; i++) {

        const particle = document.createElement("span");

        particle.className = "particle";


        particle.style.left =
            `${Math.random() * 100}%`;

        particle.style.top =
            `${Math.random() * 100}%`;

        particle.style.animationDuration =
            `${5 + Math.random() * 10}s`;

        particle.style.animationDelay =
            `${Math.random() * 5}s`;

        particle.style.transform =
            `scale(${0.5 + Math.random()})`;


        particleContainer.appendChild(particle);

    }


    /* =====================================================
       13. PROJECT CARD MOUSE GLOW
       ===================================================== */

    const projectCards =
        document.querySelectorAll(".project-card");


    projectCards.forEach(card => {

        card.addEventListener("mousemove", e => {

            const rect =
                card.getBoundingClientRect();

            const x =
                ((e.clientX - rect.left) / rect.width) * 100;

            const y =
                ((e.clientY - rect.top) / rect.height) * 100;


            card.style.setProperty(
                "--mouse-x",
                `${x}%`
            );

            card.style.setProperty(
                "--mouse-y",
                `${y}%`
            );

        });

    });


    /* =====================================================
       14. NAVBAR SCROLL EFFECT
       ===================================================== */

    const navbar =
        document.querySelector(".navbar");


    window.addEventListener("scroll", () => {

        if (!navbar) return;


        if (window.scrollY > 50) {

            navbar.classList.add("scrolled");

        } else {

            navbar.classList.remove("scrolled");

        }

    });


    /* =====================================================
       15. PAGE LOADING ANIMATION
       ===================================================== */

    document.body.classList.add("page-loaded");


    console.log(
        "✨ Khushi's Interactive Portfolio Loaded Successfully!"
    );

});