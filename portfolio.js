document.addEventListener("DOMContentLoaded", function () {
  
  /* =========================================
     1. SCROLL NAVBAR ACCENT EFFECT
  ========================================= */
  const navbar = document.getElementById("navbar");
  
  window.addEventListener("scroll", function () {
    if (window.scrollY > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });

  /* =========================================
     2. AUTOMATIC ACTIVE NAVIGATION LINK
  ========================================= */
  const sections = document.querySelectorAll("section");
  const navLinks = document.querySelectorAll(".nav-link");

  window.addEventListener("scroll", () => {
    let currentSectionId = "";

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      
      // Deteksi posisi scroll layar saat ini melewati section mana
      if (window.scrollY >= sectionTop - 150) {
        currentSectionId = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href").includes(currentSectionId)) {
        link.classList.add("active");
      }
    });
  });
});