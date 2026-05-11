document.addEventListener("DOMContentLoaded", function () {
    let index = 0;
    const slides = document.querySelectorAll(".slide");

    function showSlide() {

        slides.forEach((slide) => {
            slide.classList.remove("active");
        });

        slides[index].classList.add("active");

        index++;

        if (index >= slides.length) {
            index = 0;
        }
    }

   
    showSlide();

    setInterval(showSlide, 3000);

    const navbar = document.querySelector("nav");

    window.addEventListener("scroll", function () {

        if (window.scrollY > 50) {

            navbar.style.background = "rgba(15, 23, 42, 0.95)";
            navbar.style.backdropFilter = "blur(10px)";
            navbar.style.boxShadow = "0 4px 10px rgba(0,0,0,0.2)";

        } else {

            navbar.style.background = "transparent";
            navbar.style.boxShadow = "none";
        }

    });


    const menuLinks = document.querySelectorAll('nav a[href^="#"]');

    menuLinks.forEach((link) => {

        link.addEventListener("click", function (e) {

            e.preventDefault();

            const targetId = this.getAttribute("href");
            const targetSection = document.querySelector(targetId);

            window.scrollTo({
                top: targetSection.offsetTop - 70,
                behavior: "smooth"
            });

        });

    });


    const cards = document.querySelectorAll(".card");

    function showCards() {

        cards.forEach((card) => {

            const cardTop = card.getBoundingClientRect().top;
            const triggerPoint = window.innerHeight - 100;

            if (cardTop < triggerPoint) {

                card.style.opacity = "1";
                card.style.transform = "translateY(0)";
                card.style.transition = "all 0.8s ease";

            }

        });

    }

    cards.forEach((card) => {

        card.style.opacity = "0";
        card.style.transform = "translateY(40px)";

    });

    window.addEventListener("scroll", showCards);

    showCards();


    const features = document.querySelectorAll(".feature-item");

    features.forEach((item) => {

        item.addEventListener("mouseenter", function () {

            this.style.transform = "translateY(-8px)";
            this.style.transition = "0.3s";

        });

        item.addEventListener("mouseleave", function () {

            this.style.transform = "translateY(0)";

        });

    });

    const mapsButton = document.querySelector(".btn-maps");

    if (mapsButton) {

        mapsButton.addEventListener("mouseenter", function () {

            this.style.transform = "scale(1.05)";
            this.style.transition = "0.3s";

        });

        mapsButton.addEventListener("mouseleave", function () {

            this.style.transform = "scale(1)";

        });

    }

    window.addEventListener("load", function () {

        document.body.style.opacity = "1";

    });

});