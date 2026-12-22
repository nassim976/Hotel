
/* =========================================
   APRICUS BOUTIQUE HOTEL
   Interactive Experience
========================================= */

document.addEventListener("DOMContentLoaded", () => {

  // MOBILE NAVIGATION
  const menuToggle = document.getElementById("menuToggle");
  const navigation = document.querySelector(".navigation");

  if (menuToggle && navigation) {

    menuToggle.addEventListener("click", () => {
      const isOpen = navigation.classList.toggle("active");

      menuToggle.textContent = isOpen ? "×" : "☰";
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navigation.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        navigation.classList.remove("active");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });

    document.addEventListener("click", event => {
      if (
        !navigation.contains(event.target) &&
        !menuToggle.contains(event.target)
      ) {
        navigation.classList.remove("active");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
      }
    });
  }


  // IMAGE FALLBACK
  document.querySelectorAll("img").forEach(img => {

    img.addEventListener("error", () => {

      img.style.opacity = "0";

      const parent = img.parentElement;

      if (parent) {
        parent.classList.add("image-unavailable");
      }

    });

  });


  // SCROLL REVEAL
  const revealElements = document.querySelectorAll(
    ".room-card, .intro, .section-heading, .experience-content, .contact-section"
  );

  if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver((entries, observer) => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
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


  // ROOM IMAGE INTERACTION
  document.querySelectorAll(".room-card").forEach(card => {

    const image = card.querySelector(".room-image img");

    if (image) {
      card.addEventListener("mouseenter", () => {
        image.style.transform = "scale(1.04)";
      });

      card.addEventListener("mouseleave", () => {
        image.style.transform = "";
      });
    }

  });

});
