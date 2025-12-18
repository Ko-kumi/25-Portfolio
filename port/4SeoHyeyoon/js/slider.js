document.querySelectorAll(".slider").forEach(slider => {
  const slides = slider.querySelector(".slides");
  const slide = slider.querySelectorAll(".slide");
  const leftArrow = slider.querySelector(".left");
  const rightArrow = slider.querySelector(".right");

  let currentIndex = 0;

  function updateSlide() {
    slides.style.transform = `translateX(-${currentIndex * 100}%)`;
    updateArrows();
  }

  function updateArrows() {
    if (currentIndex === 0) {
      leftArrow.classList.add("hidden");
    } else {
      leftArrow.classList.remove("hidden");
    }

    if (currentIndex === slide.length - 1) {
      rightArrow.classList.add("hidden");
    } else {
      rightArrow.classList.remove("hidden");
    }
  }

  leftArrow.addEventListener("click", () => {
    if (currentIndex > 0) currentIndex--;
    updateSlide();
  });

  rightArrow.addEventListener("click", () => {
    if (currentIndex < slide.length - 1) currentIndex++;
    updateSlide();
  });

  updateSlide(); // 초기 실행
});
