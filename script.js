<<<<<<< HEAD
var typed = new Typed(".typing", {
  strings: [
    "Java Full Stack Developer",
    "Software Engineer",
    "Backend Developer",
    "Problem Solver",
  ],
  typeSpeed: 70,
  backSpeed: 50,
  backDelay: 1500,
  loop: true,
});
VANTA.NET({
  el: "#vantajs",

  mouseControls: true,
  touchControls: true,
  gyroControls: false,

  minHeight: 200,
  minWidth: 200,

  scale: 1,
  scaleMobile: 1,

  color: 0x3b82f6,
  backgroundColor: 0x08111f,

  points: 8,
  maxDistance: 18,
  spacing: 22,

  showDots: true,
});
// Active Navigation

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 120;
    const sectionHeight = section.offsetHeight;

    if (scrollY >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");

    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("active");
    }
  });
});
const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {
  if (window.scrollY > 400) {
    topBtn.style.display = "block";
  } else {
    topBtn.style.display = "none";
  }
});

topBtn.onclick = () => {
  window.scrollTo({
    top: 0,

    behavior: "smooth",
  });
};
AOS.init({
  duration: 1000,

  once: true,
});
=======
var typed = new Typed(".typing", {
  strings: [
    "Java Full Stack Developer",
    "Software Engineer",
    "Backend Developer",
    "Problem Solver",
  ],
  typeSpeed: 70,
  backSpeed: 50,
  backDelay: 1500,
  loop: true,
});
VANTA.NET({
  el: "#vantajs",

  mouseControls: true,
  touchControls: true,
  gyroControls: false,

  minHeight: 200,
  minWidth: 200,

  scale: 1,
  scaleMobile: 1,

  color: 0x3b82f6,
  backgroundColor: 0x08111f,

  points: 8,
  maxDistance: 18,
  spacing: 22,

  showDots: true,
});
// Active Navigation

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 120;
    const sectionHeight = section.offsetHeight;

    if (scrollY >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");

    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("active");
    }
  });
});
const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {
  if (window.scrollY > 400) {
    topBtn.style.display = "block";
  } else {
    topBtn.style.display = "none";
  }
});

topBtn.onclick = () => {
  window.scrollTo({
    top: 0,

    behavior: "smooth",
  });
};
AOS.init({
  duration: 1000,

  once: true,
});
>>>>>>> c724c57ba4d7ebebf5fd36ea09915bdffba50ef9
