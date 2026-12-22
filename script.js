
/* =========================================
   APRICUS — INTERACTIONS
========================================= */

document.addEventListener("DOMContentLoaded", () => {

  // MOBILE MENU
  const menuToggle = document.getElementById("menuToggle");
  const navigation = document.querySelector(".navigation");

  if (menuToggle && navigation) {

    function closeMenu() {
      navigation.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open menu");
      menuToggle.textContent = "☰";
    }

    menuToggle.addEventListener("click", () => {
      const isOpen = navigation.classList.toggle("active");

      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close menu" : "Open menu"
      );

      menuToggle.textContent = isOpen ? "✕" : "☰";
    });

    navigation.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("click", event => {
      if (
        !navigation.contains(event.target) &&
        !menuToggle.contains(event.target)
      ) {
        closeMenu();
      }
    });

  }


  // IMAGE FALLBACK
  document.querySelectorAll("img").forEach(img => {

    img.addEventListener("error", () => {
      img.classList.add("image-unavailable");
      img.setAttribute("alt", "Image currently unavailable");
    });

  });


  // SCROLL REVEAL
  const revealElements = document.querySelectorAll(
    ".intro, .section-heading, .room-card, .experience-banner, .contact-section"
  );

  if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver((entries, obs) => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          obs.unobserve(entry.target);
        }

      });

    }, {
      threshold: 0.12
    });

    revealElements.forEach(element => {
      element.classList.add("reveal");
      observer.observe(element);
    });

  } else {

    revealElements.forEach(element => {
      element.classList.add("visible");
    });

  }


  // CURRENT YEAR
  const footerNote = document.querySelector(".footer-note");

  if (footerNote) {
    footerNote.textContent =
      `INDEPENDENT CONCEPT REDESIGN · ${new Date().getFullYear()}`;
  }


  // SMOOTH SCROLL
  document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", event => {

      const targetId = link.getAttribute("href");

      if (!targetId || targetId === "#") return;

      const target = document.querySelector(targetId);

      if (target) {
        event.preventDefault();

        target.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }

    });

  });

});
