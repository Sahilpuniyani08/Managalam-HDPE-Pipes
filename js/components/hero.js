function initHero() {
  const mainImage =
    document.querySelector(".main-image");

  const thumbnails =
    document.querySelectorAll(".thumb");

  const prevBtn =
    document.querySelector(".prev");

  const nextBtn =
    document.querySelector(".next");

  const imageWrapper =
    document.querySelector(
      ".main-image-wrapper"
    );

  if (
    !mainImage ||
    !thumbnails.length ||
    !prevBtn ||
    !nextBtn
  ) {
    return;
  }

  const images = Array.from(thumbnails).map(
    (thumb) =>
      thumb.dataset.image
  );

  let currentIndex = 0;

  function updateCarousel(index) {

    mainImage.src = images[index];

    thumbnails.forEach((thumb) => {
      thumb.classList.remove("active");
    });

    thumbnails[index].classList.add("active");
  }

  nextBtn.addEventListener(
    "click",
    () => {

      currentIndex++;

      if (currentIndex >= images.length) {
        currentIndex = 0;
      }

      updateCarousel(currentIndex);
    }
  );

  prevBtn.addEventListener(
    "click",
    () => {

      currentIndex--;

      if (currentIndex < 0) {
        currentIndex = images.length - 1;
      }

      updateCarousel(currentIndex);
    }
  );

  thumbnails.forEach((thumb, index) => {

    thumb.addEventListener(
      "click",
      () => {

        currentIndex = index;

        updateCarousel(currentIndex);
      }
    );

  });

  imageWrapper.addEventListener(
    "mousemove",
    (e) => {

      const rect =
        imageWrapper.getBoundingClientRect();

      const x =
        ((e.clientX - rect.left) / rect.width) * 100;

      const y =
        ((e.clientY - rect.top) / rect.height) * 100;

      mainImage.style.transformOrigin =
        `${x}% ${y}%`;
    }
  );

  imageWrapper.addEventListener(
    "mouseleave",
    () => {
      mainImage.style.transformOrigin =
        "center";
    }
  );

}