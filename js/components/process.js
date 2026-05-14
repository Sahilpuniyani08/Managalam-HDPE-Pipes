function initProcessTabs() {
  const pills = document.querySelectorAll(".process-pill");

  const mobileStep = document.querySelector(".process-mobile-step span");

  const prevBtn = document.querySelector(".prev-process");

  const nextBtn = document.querySelector(".next-process");

  const title = document.querySelector(".process-content h3");

  const description = document.querySelector(".process-content p");

  const list = document.querySelector(".process-list");

  const image = document.querySelector(".process-image img");

  if (!pills.length) return;

  const processData = [
    {
      step: "Raw Material",

      title: "High-Grade Raw Material Selection",

      description:
        "Vacuum sizing tanks ensure precise outer diameter while internal pressure maintains perfect roundness and wall thickness uniformity.",

      points: ["PE100 grade material", "Optimal molecular weight distribution"],

      image: "../../assets/images/hero-1.jpg",
    },

    {
      step: "Extrusion",

      title: "Precision Extrusion Process",

      description:
        "Advanced extrusion systems ensure consistent melt flow and dimensional accuracy throughout production.",

      points: ["Uniform wall thickness", "High pressure consistency"],

      image: "../../assets/images/hero-2.jpg",
    },

    {
      step: "Cooling",

      title: "Controlled Cooling Technology",

      description:
        "Multi-stage cooling maintains structural integrity while preventing deformation during manufacturing.",

      points: [
        "Temperature-controlled chambers",
        "Enhanced product durability",
      ],

      image: "../../assets/images/hero-3.jpg",
    },

    {
      step: "Sizing",

      title: "Accurate Pipe Sizing",

      description:
        "Vacuum calibration ensures pipes maintain exact diameter specifications with smooth surface finish.",

      points: ["Dimensional precision", "Smooth finishing"],

      image: "../../assets/images/hero-4.jpg",
    },

    {
      step: "Quality Control",

      title: "Comprehensive Quality Testing",

      description:
        "Every product undergoes rigorous inspection and testing to meet international standards.",

      points: ["Pressure testing", "Material inspection"],

      image: "../../assets/images/hero-1.jpg",
    },

    {
      step: "Marking",

      title: "Automated Product Marking",

      description:
        "Automated marking systems ensure accurate traceability and compliance labeling.",

      points: ["Batch identification", "Industry compliance"],

      image: "../../assets/images/hero-2.jpg",
    },

    {
      step: "Cutting",

      title: "Precision Cutting System",

      description:
        "High-speed cutting equipment delivers clean and accurate pipe lengths.",

      points: ["Automated cutting", "Accurate dimensions"],

      image: "../../assets/images/hero-3.jpg",
    },

    {
      step: "Packaging",

      title: "Secure Packaging & Dispatch",

      description:
        "Finished products are carefully packaged for safe transportation and delivery.",

      points: ["Protective packaging", "Efficient logistics"],

      image: ".../../assets/images/hero-4.jpg",
    },
  ];

  let currentIndex = 0;

  function updateStep(index) {
    const data = processData[index];

    pills.forEach((pill) => {
      pill.classList.remove("active");
    });

    pills[index].classList.add("active");

    title.textContent = data.title;

    description.textContent = data.description;

    image.src = data.image;

    list.innerHTML = data.points
      .map(
        (point) => `
          <li>
            <img
              src="./assets/icons/tick.svg"
              alt=""
            />
            ${point}
          </li>
        `,
      )
      .join("");

    if (mobileStep) {
      mobileStep.textContent = `Step ${index + 1}/8: ${data.step}`;
    }
  }

  pills.forEach((pill, index) => {
    pill.addEventListener("click", () => {
      currentIndex = index;

      updateStep(currentIndex);
    });
  });

  nextBtn?.addEventListener("click", () => {
    currentIndex++;

    if (currentIndex >= processData.length) {
      currentIndex = 0;
    }

    updateStep(currentIndex);
  });

  prevBtn?.addEventListener("click", () => {
    currentIndex--;

    if (currentIndex < 0) {
      currentIndex = processData.length - 1;
    }

    updateStep(currentIndex);
  });
}
