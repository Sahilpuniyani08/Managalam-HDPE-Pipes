function initModal() {
  const overlay = document.querySelector(".modal-overlay");

  const featureModal = document.querySelector(".feature-modal");

  const specModal = document.querySelector(".spec-modal");

  const featureButtons = document.querySelectorAll(".open-feature-modal");

  const specButtons = document.querySelectorAll(".open-spec-modal");

  const closeButtons = document.querySelectorAll(".modal-close");

  function openModal(type) {
    overlay.classList.add("active");

    document.body.style.overflow = "hidden";

    featureModal.classList.remove("active");

    specModal.classList.remove("active");

    if (type === "feature") {
      featureModal.classList.add("active");
    }

    if (type === "spec") {
      specModal.classList.add("active");
    }
  }

  function closeModal() {
    overlay.classList.remove("active");

    document.body.style.overflow = "";

    featureModal.classList.remove("active");

    specModal.classList.remove("active");
  }

  featureButtons.forEach((button) => {
    button.addEventListener("click", () => openModal("feature"));
  });

  specButtons.forEach((button) => {
    button.addEventListener("click", () => openModal("spec"));
  });

  closeButtons.forEach((button) => {
    button.addEventListener("click", closeModal);
  });

  overlay.addEventListener("click", (event) => {
    if (event.target === overlay) {
      closeModal();
    }
  });
}
