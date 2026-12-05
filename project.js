document.querySelectorAll(".project-gallery").forEach((gallery) => {
  const slides = Array.from(gallery.querySelectorAll(".project-slide"));
  const dots = Array.from(gallery.querySelectorAll(".project-dots button"));
  const previous = gallery.querySelector("[data-carousel-previous]");
  const next = gallery.querySelector("[data-carousel-next]");
  let activeIndex = 0;

  if (!slides.length) return;

  const showSlide = (index) => {
    activeIndex = (index + slides.length) % slides.length;
    slides.forEach((slide, slideIndex) => {
      const isActive = slideIndex === activeIndex;
      slide.hidden = !isActive;
      slide.setAttribute("aria-hidden", String(!isActive));
    });
    dots.forEach((dot, dotIndex) => {
      if (dotIndex === activeIndex) dot.setAttribute("aria-current", "true");
      else dot.removeAttribute("aria-current");
    });
  };

  previous?.addEventListener("click", () => showSlide(activeIndex - 1));
  next?.addEventListener("click", () => showSlide(activeIndex + 1));
  dots.forEach((dot, index) => dot.addEventListener("click", () => showSlide(index)));
  showSlide(0);
});
