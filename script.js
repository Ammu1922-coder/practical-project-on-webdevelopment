// Mobile Menu

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});


// Counter Animation

function animateCounter(id, target) {
  const element = document.getElementById(id);

  let count = 0;

  const increment = target / 100;

  const timer = setInterval(() => {
    count += increment;

    if (count >= target) {
      count = target;
      clearInterval(timer);
    }

    element.innerText = Math.floor(count) + "+";
  }, 20);
}

let counterStarted = false;

window.addEventListener("scroll", () => {

  const impactSection = document.querySelector(".impact");

  const position = impactSection.getBoundingClientRect().top;

  if (position < window.innerHeight && !counterStarted) {

    counterStarted = true;

    animateCounter("children", 5000);
    animateCounter("volunteers", 300);
    animateCounter("schools", 50);
    animateCounter("projects", 120);
  }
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