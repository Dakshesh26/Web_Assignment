//for the navigation
window.addEventListener("scroll", function() {
    const nav = document.querySelector("nav");
    if (window.scrollY > 0) {
        nav.classList.add("scrolled");
    } else {
        nav.classList.remove("scrolled");
    }
});

//for the slideshow
let slideIndex = 1;
showSlides(slideIndex);

function plusSlides(n) {
    showSlides(slideIndex += n);
}

function currentSlide(n) {
    showSlides(slideIndex = n);
}

function showSlides(n) {
    let slides = document.querySelectorAll(".slide");
    let dots = document.querySelectorAll(".dot");

    if (n > slides.length) slideIndex = 1;
    if (n < 1) slideIndex = slides.length;

    slides.forEach(slide => slide.style.display = "none");

    dots.forEach(dot => dot.className = dot.className.replace(" active", ""));

    slides[slideIndex - 1].style.display = "block";
    dots[slideIndex - 1].className += " active";
}

/*for the scroll*/
document.addEventListener("DOMContentLoaded", () => {
    const elements = document.querySelectorAll('.scroll-element');

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); 
            }
        });
    }, {
        root: null,             
        rootMargin: '0px',      
        threshold: 0.5          
    });

    elements.forEach(element => {
        observer.observe(element);
    });
})

/* for luxe header part*/
document.addEventListener("DOMContentLoaded", () => {
    const elements = document.querySelectorAll('.display-element');
    elements.forEach(element => {
        element.classList.add('visible');
    });
})

/*for footer form*/
document.addEventListener("DOMContentLoaded", function () {
    const footerForm = document.querySelector("footer form");


    footerForm.addEventListener("submit", function (event) {
        alert("Subscribed successfully!"); 
    });
});