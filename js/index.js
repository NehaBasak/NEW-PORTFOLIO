// Typing Animation

const typingText = document.querySelector(".typing-text");

const words = ["Frontend Developer", "Web Designer", "Creative Developer"];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {
  const currentWord = words[wordIndex];

  // TYPING ANIMATION

  document.addEventListener("DOMContentLoaded", function () {
    const typingText = document.getElementById("typing-text");

    const words = ["Frontend Developer", "Web Designer", "Creative Developer"];

    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function typeEffect() {
      const currentWord = words[wordIndex];

      if (deleting) {
        charIndex--;
      } else {
        charIndex++;
      }

      typingText.textContent = currentWord.substring(0, charIndex);

      let speed = deleting ? 50 : 100;

      if (!deleting && charIndex === currentWord.length) {
        deleting = true;
        speed = 1500;
      }

      if (deleting && charIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        speed = 400;
      }

      setTimeout(typeEffect, speed);
    }

    typeEffect();
  });

  // NAVBAR SCROLL EFFECT

  const navbar = document.querySelector(".navbar");

  window.addEventListener("scroll", function () {
    if (window.scrollY > 50) {
      navbar.style.padding = "10px 0";
    } else {
      navbar.style.padding = "18px 0";
    }
  });

  // BACK TO TOP BUTTON

  const backToTop = document.getElementById("backToTop");

  window.addEventListener("scroll", function () {
    if (window.scrollY > 400) {
      backToTop.classList.add("show");
    } else {
      backToTop.classList.remove("show");
    }
  });

  // CLOSE MOBILE NAVBAR AFTER CLICKING A LINK

  const navLinks = document.querySelectorAll(".nav-link");
  const navMenu = document.getElementById("navbarNav");

  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      const bsCollapse = bootstrap.Collapse.getInstance(navMenu);

      if (bsCollapse) {
        bsCollapse.hide();
      }
    });
  });

  // SKILL PROGRESS ANIMATION

  const skillBars = document.querySelectorAll(".progress-bar");

  const skillObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          const bar = entry.target;

          bar.style.width = bar.getAttribute("data-width");

          skillObserver.unobserve(bar);
        }
      });
    },
    { threshold: 0.4 },
  );

  skillBars.forEach(function (bar) {
    skillObserver.observe(bar);
  });

  document.addEventListener("DOMContentLoaded", function () {
    const progressBars = document.querySelectorAll(".progress-bar");

    progressBars.forEach((bar) => {
      const width = bar.getAttribute("data-width");

      setTimeout(() => {
        bar.style.width = width;
      }, 300);
    });
  });

  // FOOTER CURRENT YEAR

  document.getElementById("year").textContent = new Date().getFullYear();

  // CONTACT FORM - EMAIL DRAFT

  const contactForm = document.getElementById("contactForm");

  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !subject || !message) {
      return;
    }

    const recipient = "your-email@example.com";

    const mailSubject = encodeURIComponent(subject);

    const mailBody = encodeURIComponent(
      "Name: " + name + "\nEmail: " + email + "\n\nMessage:\n" + message,
    );

    document.getElementById("formMessage").textContent =
      "Opening your email application...";

    window.location.href = `mailto:${recipient}?subject=${mailSubject}&body=${mailBody}`;
  });

  if (deleting) {
    charIndex--;
  } else {
    charIndex++;
  }

  typingText.textContent = currentWord.substring(0, charIndex);

  let speed = deleting ? 50 : 100;

  if (!deleting && charIndex === currentWord.length) {
    speed = 1500;
    deleting = true;
  } else if (deleting && charIndex === 0) {
    deleting = false;
    wordIndex = (wordIndex + 1) % words.length;
    speed = 400;
  }

  setTimeout(typeEffect, speed);
}

typeEffect();

// Back To Top Button

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", function () {
  if (window.scrollY > 300) {
    backToTop.classList.add("show");
  } else {
    backToTop.classList.remove("show");
  }
});

// Navbar Auto Close On Mobile

const navLinks = document.querySelectorAll(".nav-link");
const navbarCollapse = document.querySelector(".navbar-collapse");

navLinks.forEach(function (link) {
  link.addEventListener("click", function () {
    if (navbarCollapse.classList.contains("show")) {
      bootstrap.Collapse.getOrCreateInstance(navbarCollapse).hide();
    }
  });
});

// Contact Info

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", async function (e) {
  e.preventDefault();

  const formMessage = document.getElementById("formMessage");
  const submitBtn = document.getElementById("submitBtn");

  submitBtn.disabled = true;
  submitBtn.innerHTML = "Sending...";

  const formData = new FormData(contactForm);

  try {
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
    });

    const result = await response.json();

    if (result.success) {
      formMessage.textContent =
        "Thank you! Your message has been sent successfully.";

      formMessage.style.color = "green";

      contactForm.reset();
    } else {
      formMessage.textContent = "Message sending failed! Please try again.";

      formMessage.style.color = "red";
    }
  } catch (error) {
    formMessage.textContent = "Something went wrong. Please try again.";

    formMessage.style.color = "red";
  }

  submitBtn.disabled = false;

  submitBtn.innerHTML = 'Send Message <i class="bi bi-send"></i>';
});

// Contact Form

document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("contactForm");
  const button = document.getElementById("submitBtn");
  const message = document.getElementById("formMessage");

  if (!form || !button || !message) {
    console.error("Contact form elements not found!");
    return;
  }

  form.addEventListener("submit", async function (e) {
    e.preventDefault();

    button.disabled = true;
    button.innerHTML = 'Sending... <i class="bi bi-hourglass-split"></i>';

    message.innerHTML = "Please wait...";
    message.style.color = "#555";

    try {
      const formData = new FormData(form);

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      console.log("Web3Forms Response:", result);

      if (response.ok && result.success) {
        message.innerHTML =
          "Thank you! Your message has been sent successfully.";

        message.style.color = "green";

        form.reset();
      } else {
        message.innerHTML = result.message || "Message sending failed!";

        message.style.color = "red";
      }
    } catch (error) {
      console.error("Error:", error);

      message.innerHTML = "Something went wrong! Please try again.";

      message.style.color = "red";
    } finally {
      button.disabled = false;

      button.innerHTML = 'Send Message <i class="bi bi-send"></i>';
    }
  });
});


// Slider for Projects Section

document.addEventListener("DOMContentLoaded", function () {

  const projectRow = document.querySelector("#projects .row");

  if (!projectRow) return;

  const cards = projectRow.querySelectorAll(".project-card");

  if (cards.length <= 1) return;

  let currentIndex = 0;
  let autoSlide;

  function moveSlide() {

    if (window.innerWidth > 768) return;

    const cardWidth = cards[0].getBoundingClientRect().width;
    const gap = 24;

    currentIndex++;

    if (currentIndex >= cards.length) {
      currentIndex = 0;
    }

    projectRow.scrollTo({
      left: currentIndex * (cardWidth + gap),
      behavior: "smooth"
    });

  }

  function startAutoSlide() {

    clearInterval(autoSlide);

    if (window.innerWidth <= 768) {
      autoSlide = setInterval(moveSlide, 2000);
    }

  }

  // Start automatic slider
  startAutoSlide();

  // Restart on screen resize
  window.addEventListener("resize", startAutoSlide);

});








  
