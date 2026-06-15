// Mobile Menu

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});


// fade Animation

const faders = document.querySelectorAll(".fade-up");

window.addEventListener("scroll", () => {
  faders.forEach((item) => {
    const position = item.getBoundingClientRect().top;

    if (position < window.innerHeight - 100) {
      item.classList.add("show");
    }
  });
});

// Contact Form

const form = document.getElementById("contactForm");

form.addEventListener("submit", function(e){

  e.preventDefault();

  alert(
    "Thank you for contacting NayePankh Foundation. We will reach out soon!"
  );

  form.reset();
});


// Reveal Animation

const observer = new IntersectionObserver((entries) => {

  entries.forEach((entry) => {

    if(entry.isIntersecting){

      entry.target.classList.add("visible");

    }

  });

});

document.querySelectorAll(".card, .impact-box").forEach((el) => {

  observer.observe(el);

});

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("show");

    menuBtn.classList.toggle("active");

});

