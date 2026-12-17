// ===== EDIT YOUR DETAILS HERE =====
const CONTACT = {
  email: "morteljohn.018@gmail.com",           // change to your real email
  facebook: "https://facebook.com/your-page" // change to your Facebook link
};

// Fill in contact links from the settings above
document.getElementById("emailLink").href = "mailto:" + CONTACT.email;
document.getElementById("emailLink").textContent = CONTACT.email;
document.getElementById("fbLink").href = CONTACT.facebook;
document.getElementById("fbFoot").href = CONTACT.facebook;
document.getElementById("year").textContent = new Date().getFullYear();

// ===== MOBILE MENU =====
const burger = document.getElementById("burger");
const menu = document.getElementById("menu");
function setMenu(open) {
  menu.classList.toggle("open", open);
  burger.setAttribute("aria-expanded", open);
}
burger.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => setMenu(false)));

// ===== PORTFOLIO DEMO BUTTONS =====
// Replace "#" in index.html with your real demo link when ready.
document.querySelectorAll("[data-demo]").forEach(btn => {
  btn.addEventListener("click", e => {
    if (btn.getAttribute("href") === "#") {
      e.preventDefault();
      alert("Demo link coming soon. Add your link to this button in index.html.");
    }
  });
});

// ===== CONTACT FORM =====
// Opens the visitor's email app with the message filled in.
const form = document.getElementById("contactForm");
const msg = document.getElementById("formMsg");
form.addEventListener("submit", e => {
  e.preventDefault();
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const subject = form.subject.value.trim();
  const text = form.message.value.trim();
  if (!name || !email || !subject || !text || !/^\S+@\S+\.\S+$/.test(email)) {
    msg.textContent = "Please fill in every field with a valid email address.";
    msg.className = "form-msg error";
    return;
  }
  const body = "Name: " + name + "\nEmail: " + email + "\n\n" + text;
  window.location.href = "mailto:" + CONTACT.email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
  msg.textContent = "Opening your email app. Press send there to finish.";
  msg.className = "form-msg";
});

// ===== SCROLL ANIMATIONS =====


// Elements fade in as they enter the screen.
// Animation repeats when scrolling up and down.

document.documentElement.classList.add("js");

document.querySelectorAll(
  ".section h2, .sub, .about > *, .card, .steps li, .cta, .contact > *, .checks li"
).forEach((el, i) => {
  el.classList.add("reveal");
  el.style.setProperty("--d", (i % 3) * 0.1 + "s");
});

const seen = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (en.isIntersecting) {
      en.target.classList.add("in");
    } else {
      en.target.classList.remove("in");
    }
  });
}, {
  threshold: 0.15
});

document.querySelectorAll(".reveal").forEach((el) => {
  seen.observe(el);
});


// ===== REAL PROJECT SCREENSHOTS =====
// Put images in an "images" folder: project1.png, project2.png, project3.png.
// If a file exists it replaces the drawn mockup; if not, the mockup stays (no broken images).
document.querySelectorAll("[data-shot]").forEach(box => {
  const img = new Image();
  img.className = "shot";
  img.alt = box.dataset.alt;
  img.onload = () => { box.replaceChildren(img); box.removeAttribute("aria-hidden"); };
  img.src = box.dataset.shot;
});
