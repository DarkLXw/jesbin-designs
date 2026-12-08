
// JESBIN DESIGNS
// Website interactions

console.log("Welcome to Jesbin Designs!");

// Reveal elements when scrolling

const revealElements = document.querySelectorAll(
    ".work-card, .service-item, .about-section, .contact-section"
);

const observer = new IntersectionObserver(
    function(entries) {

        entries.forEach(function(entry) {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

            }

        });

    },
    {
        threshold: 0.15
    }
);

revealElements.forEach(function(element) {

    element.classList.add("reveal");

    observer.observe(element);

});


// Navigation active link

const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.forEach(function(item) {

            item.classList.remove("active");

        });

        link.classList.add("active");

    });

});


// Welcome message

console.log("Jesbin Designs is ready!");
