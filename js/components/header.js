function initHeader() {
  const header = document.querySelector(".header");

  const menuButton = document.querySelector(".mobile-menu-btn");

  const mobileNav = document.querySelector(".mobile-nav");

  if (!header) return;

  let lastScroll = 0;

  window.addEventListener(
    "scroll",
    () => {
      const currentScroll = window.scrollY;

      /* sticky */

      if (currentScroll > 120) {
        header.classList.add("sticky-active");
      } else {
        header.classList.remove("sticky-active");
      }

      /* hide on scroll down */

      if (currentScroll > lastScroll && currentScroll > 140) {
        header.classList.add("header-hidden");
      } else {
        header.classList.remove("header-hidden");
      }

      lastScroll = currentScroll;
    },
    { passive: true },
  );

  /* mobile nav */

  menuButton.addEventListener("click", () => {
    menuButton.classList.toggle("active");

    mobileNav.classList.toggle("active");
  });
}
