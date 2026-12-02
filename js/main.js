const projectViewport = document.querySelector(".project-carousel__viewport");
const projectContainer = document.querySelector(".project-carousel__container");

// Embla braucht JavaScript, weil Ziehen, Trägheit und Endlosschleife dynamisch berechnet werden.
if (projectViewport && projectContainer) {
  const projectSlides = Array.from(
    projectContainer.querySelectorAll(".project-carousel__slide"),
  );

  // Das Plugin wandelt vertikales Mausrad- und Trackpad-Scrollen in Slider-Bewegung um.
  const wheelGestures = EmblaCarouselWheelGestures({ forceWheelAxis: "y" });

  // Embla richtet sonst den ganzen Projektblock aus; hier wird das Bild zentriert.
  function alignProjectImage(viewSize, snapSize, index) {
    const slide = projectSlides[index];
    const image = slide.querySelector("img, video");
    const slideBounds = slide.getBoundingClientRect();
    const imageBounds = image.getBoundingClientRect();
    const imageOffset =
      imageBounds.left + imageBounds.width / 2 - (slideBounds.left + slideBounds.width / 2);

    return (viewSize - snapSize) / 2 - imageOffset;
  }

  // Embla übernimmt die Bewegung; CSS definiert Breite und Abstand der Projekte.
  const projectCarousel = EmblaCarousel(
    projectViewport,
    {
      align: alignProjectImage, // Das Bild selbst bleibt beim Zentrieren in der Fenstermitte.
      containScroll: false, // Lässt die Projekte auch am Anfang und Ende zentriert stehen.
      dragFree: true, // Nach Ziehen und Mausrad läuft der Slider frei mit Trägheit weiter.
      duration: 40, // Verlangsamt programmatische Bewegungen für die Öffnungsanimation.
      loop: true, // Nach dem letzten Projekt folgt wieder das erste.
    },
    [wheelGestures],
  );

  let projectIsOpening = false;

  // Beim Anklicken wird das gewählte Projekt zentriert und anschliessend geöffnet.
  projectContainer.addEventListener("click", async (event) => {
    const link = event.target.closest("a");
    const clickedSlide = link?.closest(".project-carousel__slide");

    // Ein echter Ziehversuch löst keinen Klick aus; das verhindert Embla selbst.
    if (!link || !clickedSlide || projectIsOpening) return;

    event.preventDefault();
    projectIsOpening = true;
    const selectedIndex = projectSlides.indexOf(clickedSlide);
    const animationDuration = 750;

    // Embla meldet mit «settle», wenn das gewählte Projekt in der Mitte angekommen ist.
    await new Promise((resolve) => {
      const finishCentering = () => {
        window.clearTimeout(fallbackTimer);
        projectCarousel.off("settle", finishCentering);
        resolve();
      };
      const fallbackTimer = window.setTimeout(finishCentering, 1000);

      projectCarousel.on("settle", finishCentering);
      projectCarousel.scrollTo(selectedIndex);
    });

    const selectedSlide = projectSlides[selectedIndex];
    const selectedLink = selectedSlide.querySelector("a");
    const viewportCenter = window.innerWidth / 2;
    const animations = [];

    projectSlides.forEach((slide) => {
      if (slide === selectedSlide) return;

      const slideCenter = slide.getBoundingClientRect().left + slide.offsetWidth / 2;
      const direction = slideCenter < viewportCenter ? -1 : 1;
      const project = slide.querySelector(".project");

      // Embla verschiebt den Slide für den Loop; animiert wird darum nur sein Inhalt.
      animations.push(
        project.animate(
          [
            { transform: "translateX(0)", opacity: 1 },
            {
              transform: `translateX(${direction * (window.innerWidth + slide.offsetWidth)}px)`,
              opacity: 0,
            },
          ],
          { duration: animationDuration, easing: "ease-in-out", fill: "forwards" },
        ).finished,
      );
    });

    // Die Titelzeile fährt zu den Rändern und behält dort den bisherigen Abstand.
    const textParts = selectedSlide.querySelectorAll(".text-box span");
    const edgeGap = window.innerWidth / 100;
    const textArea = projectViewport.getBoundingClientRect();

    if (textParts.length >= 2) {
      const leftText = textParts[0];
      const rightText = textParts[1];
      const leftOffset = textArea.left + edgeGap - leftText.getBoundingClientRect().left;
      const rightOffset = textArea.right - edgeGap - rightText.getBoundingClientRect().right;

      [
        [leftText, leftOffset],
        [rightText, rightOffset],
      ].forEach(([textPart, offset]) => {
        animations.push(
          textPart.animate(
            [{ transform: "translateX(0)" }, { transform: `translateX(${offset}px)` }],
            { duration: animationDuration, easing: "ease-in-out", fill: "forwards" },
          ).finished,
        );
      });
    }

    await Promise.all(animations);
    window.location.href = selectedLink.href;
  });
}

// Auf der Detailseite fährt die Galerie automatisch bis zum gewünschten Abstand hoch.
const projectGallery = document.querySelector(".project-details--animated");
const projectPreviewMedia = document.querySelector(
  ".project--detail .image-box img, .project--detail .image-box video",
);
const firstGalleryImage = projectGallery?.querySelector("img");

if (projectGallery && projectPreviewMedia && firstGalleryImage) {
  Promise.all(
    [projectPreviewMedia, firstGalleryImage].map((media) => {
      if (media instanceof HTMLVideoElement) {
        // Video-Metadaten melden, wann das Seitenverhältnis sicher bekannt ist.
        return media.readyState >= HTMLMediaElement.HAVE_METADATA
          ? Promise.resolve()
          : new Promise((resolve) =>
              media.addEventListener("loadedmetadata", resolve, { once: true }),
            );
      }

      return media.decode().catch(() => undefined);
    }),
  ).then(() => {
    const previewBottom = projectPreviewMedia.getBoundingClientRect().bottom;
    const galleryTop = firstGalleryImage.getBoundingClientRect().top;
    const desiredGap = window.innerWidth * 0.007;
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
