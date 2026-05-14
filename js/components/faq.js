function initFAQ() {

  const faqItems =
    document.querySelectorAll(".faq-item");

  if (!faqItems.length) return;

  faqItems.forEach((item) => {

    const question =
      item.querySelector(".faq-question");

    question.addEventListener(
      "click",
      () => {

        const isActive =
          item.classList.contains("active");

        faqItems.forEach((faq) => {
          faq.classList.remove("active");
        });

        if (!isActive) {
          item.classList.add("active");
        }

      }
    );

  });

}