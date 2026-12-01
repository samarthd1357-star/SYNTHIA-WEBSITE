
document.addEventListener("DOMContentLoaded", () => {

    // =====================================
    // SYNTHIA LOADING SCREEN
    // =====================================

    document.body.classList.add("loading");

    const loader = document.createElement("div");

    loader.className = "loader";

    loader.innerHTML = `
        <div class="loader-content">

            <img
                src="assets/synthia-logo.png"
                alt="SYNTHIA"
                class="loader-image"
            >

            <div class="loader-caption">
                INITIALIZING RESEARCH INTERFACE
            </div>

            <div class="loader-track">
                <div class="loader-progress"></div>
            </div>

        </div>
    `;

    document.body.prepend(loader);

    const hideLoader = () => {

        if (loader.classList.contains("finished")) return;

        loader.classList.add("finished");
        document.body.classList.remove("loading");

        setTimeout(() => {
            loader.remove();
        }, 800);

    };

    if (document.readyState === "complete") {

        setTimeout(hideLoader, 1100);

    } else {

        window.addEventListener("load", () => {
            setTimeout(hideLoader, 1100);
        }, { once: true });

        // Fallback for slow connections.
        setTimeout(hideLoader, 3500);

    }


    // =====================================
    // MOBILE NAVIGATION
    // =====================================

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", () => {

            const isOpen = navLinks.classList.toggle("active");

            menuToggle.classList.toggle("open", isOpen);

            menuToggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

        });

        navLinks.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", () => {

                navLinks.classList.remove("active");
                menuToggle.classList.remove("open");

                menuToggle.setAttribute(
                    "aria-expanded",
                    "false"
                );

            });

        });

    }


    // =====================================
    // NAVBAR SCROLL EFFECT
    // =====================================

    const navbar = document.querySelector(".navbar");

    function updateNavbar() {

        if (!navbar) return;

        navbar.classList.toggle(
            "scrolled",
            window.scrollY > 40
        );

    }

    window.addEventListener("scroll", updateNavbar, {
        passive: true
    });

    updateNavbar();


    // =====================================
    // SCROLL REVEAL ANIMATIONS
    // =====================================

    const revealElements = document.querySelectorAll(
        ".section-heading, .feature-card, .platform-panel, .about-heading, .contact"
    );

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        }, {
            threshold: 0.12
        });

        revealElements.forEach(element => {

            element.classList.add("reveal");

            observer.observe(element);

        });

    } else {

        revealElements.forEach(element => {
            element.classList.add("visible");
        });

    }


    // =====================================
    // INTERACTIVE FEATURE CARD GLOW
    // =====================================

    const featureCards = document.querySelectorAll(
        ".feature-card"
    );

    featureCards.forEach(card => {

        card.addEventListener("pointermove", event => {

            const rect = card.getBoundingClientRect();

            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;

            card.style.setProperty(
                "--mouse-x",
                `${x}px`
            );

            card.style.setProperty(
                "--mouse-y",
                `${y}px`
            );

        });

    });


    // =====================================
    // ACTIVE NAVIGATION SECTION
    // =====================================

    const sections = document.querySelectorAll(
        "main section[id]"
    );

    const navItems = document.querySelectorAll(
        ".nav-links a"
    );

    if ("IntersectionObserver" in window) {

        const sectionObserver = new IntersectionObserver(entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    const currentId = entry.target.id;

                    navItems.forEach(link => {

                        const active =
                            link.getAttribute("href") === `#${currentId}`;

                        link.classList.toggle("active", active);

                    });

                }

            });

        }, {
            rootMargin: "-35% 0px -55% 0px"
        });

        sections.forEach(section => {
            sectionObserver.observe(section);
        });

    }

});
