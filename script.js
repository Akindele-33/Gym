/* =========================================
   FIYKIT FITNESS — WEBSITE JAVASCRIPT
   Features:
   1. Responsive mobile navigation
   2. Scroll reveal animations
   3. Active navigation links
   4. Adult BMI calculator
   5. Contact form email draft
   6. Automatic copyright year
   7. Membership plan selection
========================================= */

"use strict";

/* ---------- 1. SELECT ELEMENTS ---------- */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const navItems = document.querySelectorAll(".nav-links a");
const header = document.querySelector(".header");


/* ---------- 2. MOBILE NAVIGATION ---------- */

function openMenu() {
  if (!menuToggle || !navLinks) return;

  navLinks.classList.add("is-open");
  menuToggle.setAttribute("aria-expanded", "true");
  menuToggle.setAttribute("aria-label", "Close navigation menu");
  document.body.classList.add("menu-open");
}

function closeMenu() {
  if (!menuToggle || !navLinks) return;

  navLinks.classList.remove("is-open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation menu");
  document.body.classList.remove("menu-open");
}

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";

    if (isOpen) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  // Close the menu after selecting a navigation link.
  navItems.forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  // Close the menu when the Escape key is pressed.
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenu();
      menuToggle.focus();
    }
  });

  // Close the menu if the user taps outside the navigation.
  document.addEventListener("click", (event) => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";

    if (
      isOpen &&
      !navLinks.contains(event.target) &&
      !menuToggle.contains(event.target)
    ) {
      closeMenu();
    }
  });

  // Reset the menu when switching back to desktop layout.
  window.addEventListener("resize", () => {
    if (window.innerWidth > 850) {
      closeMenu();
    }
  });
}


/* ---------- 3. SCROLL REVEAL ANIMATIONS ---------- */

const revealElements = document.querySelectorAll("[data-reveal]");

// Support the animation delay values defined in the HTML.
revealElements.forEach((element) => {
  const delay = Number(element.dataset.delay) || 0;

  element.style.setProperty("--reveal-delay", `${delay}ms`);
});

const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
);

if ("IntersectionObserver" in window && !prefersReducedMotion.matches) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");

          // Reveal each element once.
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -35px 0px"
    }
  );

  revealElements.forEach((element) => {
    revealObserver.observe(element);
  });
} else {
  // Fallback for browsers without IntersectionObserver
  // and users who prefer reduced motion.
  revealElements.forEach((element) => {
    element.classList.add("is-visible");
  });
}


/* ---------- 4. ACTIVE NAVIGATION LINKS ---------- */

const pageSections = document.querySelectorAll(
  "main section[id], main section[aria-labelledby]"
);

if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const sectionId = entry.target.id;

        if (!sectionId) return;

        navItems.forEach((link) => {
          const isActive = link.getAttribute("href") === `#${sectionId}`;

          if (isActive) {
            link.classList.add("active");
          } else {
            link.classList.remove("active");
          }
        });
      });
    },
    {
      rootMargin: "-30% 0px -60% 0px",
      threshold: 0
    }
  );

  pageSections.forEach((section) => {
    if (section.id) {
      sectionObserver.observe(section);
    }
  });
}


/* ---------- 5. HEADER SCROLL EFFECT ---------- */

function updateHeader() {
  if (!header) return;

  if (window.scrollY > 30) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
}

window.addEventListener("scroll", updateHeader, {
  passive: true
});

updateHeader();


/* ---------- 6. ADULT BMI CALCULATOR ---------- */

const bmiForm = document.getElementById("bmiForm");
const weightInput = document.getElementById("weight");
const heightInput = document.getElementById("height");
const ageInput = document.getElementById("age");
const bmiResult = document.getElementById("bmiResult");

if (
  bmiForm &&
  weightInput &&
  heightInput &&
  ageInput &&
  bmiResult
) {
  bmiForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const weight = Number(weightInput.value);
    const heightCm = Number(heightInput.value);
    const age = Number(ageInput.value);

    // Validate the values before calculating.
    if (
      !Number.isFinite(weight) ||
      !Number.isFinite(heightCm) ||
      !Number.isFinite(age) ||
      weight <= 0 ||
      heightCm <= 0 ||
      age < 18 ||
      !Number.isInteger(age)
    ) {
      bmiResult.textContent =
        "Please enter a valid weight, height, and whole-number age of 18 or older.";

      return;
    }

    const heightMeters = heightCm / 100;
    const bmi = weight / (heightMeters * heightMeters);
    const roundedBMI = bmi.toFixed(1);

    let category = "";

    if (bmi < 18.5) {
      category = "Below the standard adult BMI range";
    } else if (bmi < 25) {
      category = "Within the standard adult BMI range";
    } else if (bmi < 30) {
      category = "Above the standard adult BMI range";
    } else {
      category = "In the obesity BMI range";
    }

    bmiResult.textContent =
      `Your BMI is ${roundedBMI}. ${category}. ` +
      "BMI is a screening measure, not a diagnosis.";

    // Bring the result into view on smaller screens.
    bmiResult.scrollIntoView({
      behavior: prefersReducedMotion.matches ? "auto" : "smooth",
      block: "nearest"
    });
  });
}


/* ---------- 7. MEMBERSHIP PLAN SELECTION ---------- */

// Clicking a membership button selects the relevant
// option in the contact form when the user reaches it.

const planButtons = document.querySelectorAll("[data-plan]");
const interestSelect = document.getElementById("interest");

const planInterestMap = {
  Essential: "Gym membership",
  Plus: "Gym membership",
  Performance: "Personal training"
};

planButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const plan = button.dataset.plan;

    if (interestSelect && planInterestMap[plan]) {
      interestSelect.value = planInterestMap[plan];

      // Remember the chosen plan for the email draft.
      interestSelect.dataset.selectedPlan = plan;
    }
  });
});


/* ---------- 8. CONTACT FORM ---------- */

const contactForm = document.getElementById("contactForm");
const contactStatus = document.getElementById("contactStatus");

if (contactForm && contactStatus) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!contactForm.reportValidity()) {
      return;
    }

    const formData = new FormData(contactForm);

    const fullName = String(
      formData.get("fullName") || ""
    ).trim();

    const email = String(
      formData.get("email") || ""
    ).trim();

    const phone = String(
      formData.get("phone") || ""
    ).trim();

    const interest = String(
      formData.get("interest") || ""
    ).trim();

    const message = String(
      formData.get("message") || ""
    ).trim();

    const selectedPlan =
      interestSelect?.dataset.selectedPlan || "";

    // Encode the message for a mailto URL.
    // This opens an email draft; it does not send the email.
    const subject = `FIYKIT Website Enquiry — ${interest}`;

    const bodyLines = [
      "Hello FIYKIT Team,",
      "",
      "I would like to make an enquiry.",
      "",
      `Name: ${fullName}`,
      `Email: ${email}`,
      `Phone: ${phone || "Not provided"}`,
      `Interest: ${interest}`,
      `Membership plan: ${selectedPlan || "Not specified"}`,
      "",
      "My goals / message:",
      message || "No additional message provided.",
      "",
      "Thank you."
    ];

    const emailBody = bodyLines.join("\n");

    // Change this address to the gym's real email before launch.
    const recipient = "info@fiykit.com";

    const mailtoURL =
      `mailto:${recipient}` +
      `?subject=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(emailBody)}`;

    contactStatus.textContent =
      "Your email draft is being prepared. Review the details in your email app before sending.";

    // Open the visitor's default email application.
    window.location.href = mailtoURL;
  });
}


/* ---------- 9. AUTOMATIC COPYRIGHT YEAR ---------- */

const currentYear = document.getElementById("currentYear");

if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}


/* ---------- 10. HANDLE BROKEN IMAGES ---------- */

// Keep the layout present if an image path is incorrect.
// Check the browser console to identify and fix broken paths.

document.querySelectorAll("img").forEach((image) => {
  image.addEventListener("error", () => {
    image.classList.add("image-not-found");
    console.warn("FIYKIT image could not be loaded:", image.src);
  });
});


/* ---------- 11. PAGE READY ---------- */

document.documentElement.classList.add("js-enabled");

console.log("FIYKIT website JavaScript loaded successfully.");