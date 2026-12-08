// ===== 1. LOADING SCREEN =====
window.addEventListener("load", function () {
  setTimeout(function () {
    document.getElementById("loader").classList.add("hide");
  }, 1600);
});

// ===== 2. TYPING EFFECT =====
var roles = ["an IT Student", "a Beginner Web Developer", "an Aspiring Game Developer"];
var roleIndex = 0;   
var charIndex = 0;   
var deleting = false;
var typingEl = document.getElementById("typing");

function typeRole() {
  var current = roles[roleIndex];
  if (deleting) {
    charIndex--;
  } else {
    charIndex++;
  }
  typingEl.textContent = current.substring(0, charIndex);

  var delay = deleting ? 50 : 100;
  if (!deleting && charIndex === current.length) {
    deleting = true;      
    delay = 1500;
  } else if (deleting && charIndex === 0) {
    deleting = false;     
    roleIndex = (roleIndex + 1) % roles.length;
    delay = 400;
  }
  setTimeout(typeRole, delay);
}
typeRole();

// ===== 3. MOBILE MENU =====
var menuBtn = document.getElementById("menuBtn");
var navLinks = document.getElementById("navLinks");
menuBtn.addEventListener("click", function () {
  navLinks.classList.toggle("open");
});
// Close the menu after tapping a link
navLinks.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", function () {
    navLinks.classList.remove("open");
  });
});

// ===== 4. DARK / LIGHT MODE =====
var themeBtn = document.getElementById("themeBtn");
themeBtn.addEventListener("click", function () {
  document.body.classList.toggle("light");
  var isLight = document.body.classList.contains("light");
  themeBtn.textContent = isLight ? "Dark" : "Light";
});

// ===== 5. SCROLL REVEAL + SKILL BARS =====
// Sections fade in when they enter the screen.
var revealItems = document.querySelectorAll(".reveal");
var observer = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
      // Fill skill bars using each skill's data-level number
      entry.target.querySelectorAll(".skill").forEach(function (skill) {
        skill.querySelector("i").style.width = skill.dataset.level + "%";
      });
    }
  });
}, { threshold: 0.15 });
revealItems.forEach(function (item) { observer.observe(item); });

// ===== 6. PROJECT CARDS (click to open/close) =====
document.querySelectorAll(".project").forEach(function (card) {
  card.addEventListener("click", function () {
    card.classList.toggle("open");
  });
});
// Clicking a button inside a card should not close the card
document.querySelectorAll(".project a").forEach(function (link) {
  link.addEventListener("click", function (e) { e.stopPropagation(); });
});

// ===== 7. ACHIEVEMENT TABS =====
var tabs = document.querySelectorAll(".tab");
var panels = document.querySelectorAll(".panel");
tabs.forEach(function (tab) {
  tab.addEventListener("click", function () {
    tabs.forEach(function (t) { t.classList.remove("active"); });
    panels.forEach(function (p) { p.classList.remove("active"); });
    tab.classList.add("active");
    document.getElementById(tab.dataset.tab).classList.add("active");
  });
});

// ===== 8. BACK-TO-TOP BUTTON =====
var topBtn = document.getElementById("topBtn");
window.addEventListener("scroll", function () {
  topBtn.style.display = window.scrollY > 400 ? "block" : "none";
});
topBtn.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// ===== 9. CONTACT FORM VALIDATION =====
// This only checks the input. It does NOT send anything (no backend).
var form = document.getElementById("contactForm");
var formMsg = document.getElementById("formMsg");
form.addEventListener("submit", function (e) {
  e.preventDefault();  // stop the page from reloading
  var name = document.getElementById("name").value.trim();
  var email = document.getElementById("email").value.trim();
  var message = document.getElementById("message").value.trim();

  if (name === "" || email === "" || message === "") {
    formMsg.className = "error";
    formMsg.textContent = "Please fill in your name, email, and message.";
  } else if (email.indexOf("@") === -1 || email.indexOf(".") === -1) {
    formMsg.className = "error";
    formMsg.textContent = "Please enter a valid email address.";
  } else {
    formMsg.className = "ok";
    formMsg.textContent = "Form checked. This demo does not send messages yet. Please email me directly.";
    form.reset();
  }
});
