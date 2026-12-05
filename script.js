
/* ==============================
   MY SKILLS
   Add more skills inside this list.
================================ */

const skills = [
  {
    icon: "⚙",
    title: "Drilling",
    description: "Basic knowledge and skills in drilling."
  },
  {
    icon: "✧",
    title: "Grinding",
    description: "Basic knowledge and skills in grinding."
  },
  {
    icon: "⌁",
    title: "Welding",
    description: "Basic knowledge and skills in welding."
  },
  {
    icon: "♡",
    title: "Teamwork",
    description: "Ability to work well with others."
  },
  {
    icon: "✉",
    title: "Communication",
    description: "Ability to communicate effectively."
  },
  {
    icon: "◷",
    title: "Time Management",
    description: "Ability to manage time responsibly."
  }
];


/* ==============================
   MY HOBBIES
   Add more hobbies inside this list.
================================ */

const hobbies = [
  {
    icon: "🏸",
    title: "Playing Badminton",
    description: "I enjoy playing badminton during my free time."
  },
  {
    icon: "♫",
    title: "Listening to Music",
    description: "Listening to music helps me relax and enjoy my day."
  },
  {
    icon: "♡",
    title: "Family & Friends",
    description: "I value spending quality time with my loved ones."
  }
];


/* ==============================
   DISPLAY SKILLS
================================ */

const skillsContainer = document.getElementById("skills-container");

skills.forEach(skill => {
  const card = document.createElement("div");

  card.className = "skill-card reveal";

  card.innerHTML = `
    <div class="skill-icon">${skill.icon}</div>
    <h3>${skill.title}</h3>
    <p>${skill.description}</p>
  `;

  skillsContainer.appendChild(card);
});


/* ==============================
   DISPLAY HOBBIES
================================ */

const hobbyContainer = document.getElementById("hobby-container");

hobbies.forEach(hobby => {
  const card = document.createElement("div");

  card.className = "hobby-card reveal";

  card.innerHTML = `
    <div class="hobby-icon">${hobby.icon}</div>
    <h3>${hobby.title}</h3>
    <p>${hobby.description}</p>
  `;

  hobbyContainer.appendChild(card);
});


/* ==============================
   MOBILE NAVIGATION
================================ */

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("show");

  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.setAttribute(
    "aria-label",
    isOpen ? "Close navigation" : "Open navigation"
  );

  menuToggle.textContent = isOpen ? "✕" : "☰";
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("show");
    menuToggle.textContent = "☰";
    menuToggle.setAttribute("aria-expanded", "false");
  });
});


/* ==============================
   SCROLL REVEAL ANIMATION
================================ */

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12
});

function observeRevealElements() {
  document.querySelectorAll(".reveal:not(.visible)").forEach(element => {
    revealObserver.observe(element);
  });
}

observeRevealElements();


/* ==============================
   ACTIVE NAVIGATION
================================ */

const sections = document.querySelectorAll("main section");
const navigationLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
  let currentSection = "home";

  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 180) {
      currentSection = section.id;
    }
  });

  navigationLinks.forEach(link => {
    link.classList.remove("active");

    if (link.getAttribute("href") === `#${currentSection}`) {
      link.classList.add("active");
    }
  });
});


/* ==============================
   FOOTER YEAR
================================ */

document.getElementById("year").textContent =
  new Date().getFullYear();


/* ==============================
   CHECK PROFILE PHOTO
================================ */

const profilePicture = document.querySelector(".profile-picture");

profilePicture.addEventListener("load", () => {
  console.log("Kheara's profile picture loaded successfully.");
});

profilePicture.addEventListener("error", () => {
  console.error(
    "Photo not found. Make sure kheara.jpg is beside index.html."
  );
});
