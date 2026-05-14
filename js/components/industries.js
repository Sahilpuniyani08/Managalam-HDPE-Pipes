function initIndustriesSlider() {
  const track = document.querySelector(".industries-track");

  const cards = document.querySelectorAll(".industry-card");

  const nextBtn = document.querySelector(".next-industry");

  const prevBtn = document.querySelector(".prev-industry");

  if (!track || !cards.length || !nextBtn || !prevBtn) {
    return;
  }

  let currentIndex = 0;

  function getGap() {
    const styles = window.getComputedStyle(track);

    return parseInt(styles.gap) || 0;
  }

  function getCardWidth() {
    return cards[0].offsetWidth + getGap();
  }

  function getVisibleCards() {
    const sliderWidth =
      document.querySelector(".industries-slider").offsetWidth;

    return sliderWidth / getCardWidth();
  }

  function getMaxIndex() {
    return Math.ceil(cards.length - getVisibleCards());
  }

  function updateSlider() {
    const moveX = currentIndex * getCardWidth();

    track.style.transform = `translateX(-${moveX}px)`;
  }

  nextBtn.addEventListener("click", () => {
    if (currentIndex < getMaxIndex()) {
      currentIndex++;

      updateSlider();
    }
  });

  prevBtn.addEventListener("click", () => {
    if (currentIndex > 0) {
      currentIndex--;

      updateSlider();
    }
  });

  window.addEventListener("resize", updateSlider);
}
