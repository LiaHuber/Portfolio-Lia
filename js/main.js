const projectWrapper = document.querySelector(".swiper-wrapper");

// Der Slider wird nur auf der Startseite eingerichtet.
if (projectWrapper) {
  // Swiper erwartet den Abstand in Pixeln; 1vw entspricht einem Hundertstel der Fensterbreite.
  const slideGap = window.innerWidth / 100;

  // Free Mode lässt den Slider nach dem Ziehen ohne Einrasten weiterlaufen.
  const projectSwiper = new Swiper(".swiper", {
    loop: true,
    slidesPerView: "auto",
    // Swiper richtet das angeklickte Projekt beim Wechsel in der Mitte aus.
    centeredSlides: true,
    spaceBetween: slideGap,
    mousewheel: true,
    freeMode: {
      enabled: true,
      sticky: false,
    },
  });

  // Beim Ändern der Fensterbreite wird 1vw neu in Pixel umgerechnet.
  window.addEventListener("resize", () => {
    projectSwiper.params.spaceBetween = window.innerWidth / 100;
    projectSwiper.update();
  });

  let projectIsOpening = false;

  // Erst das angeklickte Bild zentrieren und die Auswahl animieren, dann weitergehen.
  projectWrapper.addEventListener("click", async (event) => {
    const link = event.target.closest("a");

    // Swiper setzt allowClick bei einer Ziehbewegung auf false.
    if (!link || !projectSwiper.allowClick || projectIsOpening) return;

    event.preventDefault();
    projectIsOpening = true;

    const clickedSlide = link.closest(".swiper-slide");
    const selectedIndex = Number(clickedSlide.dataset.swiperSlideIndex);
    const animationDuration = 750;

    projectSwiper.slideToLoop(selectedIndex, animationDuration);

    // Kurz warten, bis Swiper das Bild genau in die Mitte geschoben hat.
    await new Promise((resolve) =>
      window.setTimeout(resolve, animationDuration),
    );

    const selectedSlide = projectSwiper.slides[projectSwiper.activeIndex];
    const selectedLink = selectedSlide.querySelector("a");

    // Die Textzeile kann breiter als das Bild sein; darum korrigieren wir anhand des Bilds.
    const selectedImage = selectedSlide.querySelector("img");
    const imageCenter =
      selectedImage.getBoundingClientRect().left +
      selectedImage.getBoundingClientRect().width / 2;
    const imageOffset = imageCenter - window.innerWidth / 2;
    projectSwiper.setTranslate(projectSwiper.translate - imageOffset);

    const viewportCenter = window.innerWidth / 2;
    const otherAnimations = [];

    projectSwiper.slides.forEach((slide) => {
      if (slide === selectedSlide) return;

      const slideCenter =
        slide.getBoundingClientRect().left + slide.offsetWidth / 2;
      const direction = slideCenter < viewportCenter ? -1 : 1;

      otherAnimations.push(
        slide.animate(
          [
            { transform: "translateX(0)", opacity: 1 },
            {
              transform: `translateX(${direction * (window.innerWidth + slide.offsetWidth)}px)`,
              opacity: 0,
            },
          ],
          {
            duration: animationDuration,
            easing: "ease-in-out",
            fill: "forwards",
          },
        ).finished,
      );
    });

    // Die beiden Textteile fahren zu den Rändern; dort bleibt zweimal die Slider-Lücke.
    const textParts = selectedSlide.querySelectorAll(".text-box span");
    const edgeGap = window.innerWidth / 100;

    if (textParts.length >= 2) {
      const leftText = textParts[0];
      const rightText = textParts[1];
      const leftOffset = edgeGap - leftText.getBoundingClientRect().left;
      const rightOffset =
        window.innerWidth - edgeGap - rightText.getBoundingClientRect().right;

      otherAnimations.push(
        leftText.animate(
          [
            { transform: "translateX(0)" },
            { transform: `translateX(${leftOffset}px)` },
          ],
          {
            duration: animationDuration,
            easing: "ease-in-out",
            fill: "forwards",
          },
        ).finished,
      );
      otherAnimations.push(
        rightText.animate(
          [
            { transform: "translateX(0)" },
            { transform: `translateX(${rightOffset}px)` },
          ],
          {
            duration: animationDuration,
            easing: "ease-in-out",
            fill: "forwards",
          },
        ).finished,
      );
    }

    await Promise.all(otherAnimations);
    window.location.href = selectedLink.href;
  });
}

// Auf der Detailseite fährt die Galerie automatisch bis zum gewünschten Abstand hoch.
const projectGallery = document.querySelector(".project-details--animated");
const projectPreviewImage = document.querySelector(
  ".project--detail .image-box img",
);
const firstGalleryImage = projectGallery?.querySelector("img");

if (projectGallery && projectPreviewImage && firstGalleryImage) {
  Promise.all(
    [projectPreviewImage, firstGalleryImage].map((image) =>
      image.decode().catch(() => undefined),
    ),
  ).then(() => {
    const previewBottom = projectPreviewImage.getBoundingClientRect().bottom;
    const galleryTop = firstGalleryImage.getBoundingClientRect().top;
    const desiredGap = window.innerHeight * 0.018;
    const distanceToMove = galleryTop - previewBottom - desiredGap;

    if (distanceToMove > 0) {
      projectGallery.animate(
        [{ marginTop: "0px" }, { marginTop: `-${distanceToMove}px` }],
        {
          duration: 1400,
          easing: "ease-in-out",
          fill: "forwards",
        },
      );
    }
  });
}
