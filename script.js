document.addEventListener("DOMContentLoaded", function () {
  // HAMBURGER MENU
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("navLinks");
  const overlay = document.getElementById("navOverlay");

  function bukaMenu() {
    navLinks.classList.add("buka");
    overlay.classList.add("tampil");
    hamburger.classList.add("aktif");
  }

  function tutupMenu() {
    navLinks.classList.remove("buka");
    overlay.classList.remove("tampil");
    hamburger.classList.remove("aktif");
  }

  hamburger.addEventListener("click", function () {
    navLinks.classList.contains("buka") ? tutupMenu() : bukaMenu();
  });

  overlay.addEventListener("click", tutupMenu);

  navLinks.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", tutupMenu);
  });

  // NAVBAR scroll shadow
  const navbar = document.getElementById("navbar");
  window.addEventListener("scroll", function () {
    navbar.style.boxShadow =
      window.scrollY > 40 ? "0 2px 24px rgba(0,0,0,0.6)" : "none";
  });

  // SLIDER
  function buatSlider(sliderId, prevId, nextId) {
    var slider = document.getElementById(sliderId);
    var prev = document.getElementById(prevId);
    var next = document.getElementById(nextId);

    if (!slider || !prev || !next) return;

    next.onclick = function () {
      slider.scrollLeft += 300;
    };

    prev.onclick = function () {
      slider.scrollLeft -= 300;
    };
  }

  buatSlider("dosenSlider", "dosenPrev", "dosenNext");
  buatSlider("galeriSlider", "galeriPrev", "galeriNext");
});
