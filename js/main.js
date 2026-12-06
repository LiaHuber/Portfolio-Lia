// Die Texte der Karten werden hier auch für die passenden Projektseiten festgelegt.
const projectTranslations = {
  "klassengesellschaft.html": { title: ["Klassengesellschaft", "Class society"], details: ["Editorial, Plakat | 2025", "Editorial, Poster | 2025"] },
  "quadrate.html": { title: ["Quadrate in Abfolge", "Squares in Sequence"], details: ["Gestaltungsstudie | 2024", "Design Study | 2024"] },
  "place-des-vosges.html": { title: ["PDV – Place des Vosges", "PDV – Place des Vosges"], details: ["Editorial | 2024", "Editorial | 2024"] },
  "just-around-the-corner.html": { title: ["Just Around The Corner", "Just Around The Corner"], details: ["Editorial | 2026", "Editorial | 2026"] },
  "technische-illustration.html": { title: ["Alkaline 9V<br>Yamaha YT-1200", "Alkaline 9V<br>Yamaha YT-1200"], details: ["Technische Illustration | 2025", "Technical Illustration | 2025"] },
  "mid-century-magazin.html": { title: ["Mid-Century-Magazin", "Mid-Century Magazine"], details: ["Editorial | 2024", "Editorial | 2024"] },
  "typostadt.html": { title: ["Typostadt", "Typocity"], details: ["3D-Typografie | 2024", "3D Typography | 2024"] },
};

// Übersetzt werden nur die Beschreibungen aus der gelieferten Liste.
const descriptionTranslations = {
  ".q-projektbeschrieb": "Working with shapes is an important foundation for good graphic design. In this project, I created sequences, each containing five different stages. This required precise work and an understanding of fundamental design elements such as position, size, and positive and negative space. Through this process, I learned the significance of these design elements and how they can influence the overall image.",
  ".lh-projektbeschrieb": "As a designer, I am guided by curiosity and the aspiration to develop solutions that support projects and give them meaning. I observe attentively, enjoy shifting perspectives, and take pleasure in developing well-considered, functionally strong concepts. I particularly enjoy working in editorial and poster design.\n\nI am an outgoing, communicative and goal-oriented person who enjoys learning new things and continually developing. I greatly value the open, creative exchange within a team and find it exciting how new ideas emerge from different perspectives.\n\nI am currently in my third year at the Fachklasse Grafik Luzern (Lucerne Graphic Design Program).\n\nSoftware skills: InDesign, Photoshop, Illustrator, Lightroom Classic, After Effects, Cavalry, HTML/CSS, Figma, Glyphs\n\nLanguages: German (native), English (B2), French (B1)",
  ".ek-projektbeschrieb": "We are so used to moving within a certain social stratum that we blank out other categories. With this poster and the newspaper, I want to give the issue of class society the attention it deserves and needs. For the poster, I use two grids, one representing economy class and the other business class (both designed in negative form) and layer them on top of each other. In their alignment and movement, they visualize the gap between rich and poor, which is widening at a threatening pace. The newspaper was designed using the same design elements and is complemented by symbolic illustrations.\nEqual opportunity is not a state of affairs but a goal.\n",
  ".jatc-projektbeschrieb": "Corner shops are part of everyday life in London. Without some effort and genuine interest, however, it is hard to see the stories, cultures and lifestyles behind them. During a twelve-day study trip to London, we, the aspiring graphic designers of the graphic design class, each engaged intensively with one corner shop and put together the image and text material for this book. I wanted the effort that this engagement demanded to be tangible for readers as well. The images are on the inside of the perforated pages, which prompts readers to tear the pages open. This act, and the hesitation it involves, is part of the concept and reflects our experiences in London.",
  ".mcm-projektbeschrieb": "This catalogue presents three mid-century chairs. For the design, I drew inspiration from their characteristics and materials.\nWhat the three chairs have in common is that layers appear in all of them in some form. With the Wiggle Side Chair, the layers are visible in the cardboard; with the Lounge Chair, they are found in the plywood; and the Panton Chair stacks very well, which also creates layers.\nSome of the images are placed in front of or behind the typography to make layers visible. I use low-opacity paper to pick up the theme through layers of paper as well.",
  ".pdv-projektbeschrieb": "During the twelve-day study trip to Paris, I engaged intensively with the Place des Vosges, a central public square known for its pronounced symmetry. The book is divided into three chapters. Each chapter is dedicated to one zone of the square and opens with a title page that depicts the zone as an embossing in the paper. In each chapter, I describe the insights and observations I made in the respective zone.\nLike the square, the layout is built symmetrically. For personal experiences, however, the content moves more freely.",
  ".tu-projektbeschrieb": "For this project, I engaged intensively with two objects: an old tuner and the battery inside it. I captured them at a 1:1 scale in a technical illustration, improving my Illustrator skills in the process. The subsequent alienation of the objects through alignment styles produced interesting shapes, new compositions and representations, which together form a collection.",
  ".t-projektbeschrieb": "For the 3D realisation of my typeface, I experimented with different materials and explored them in depth. My final product is made of cardboard. The individual elements of my typeface have different heights and clear edges, which gives the letters an architectural aesthetic. The photo series consists of three different views, each imitating a Google Maps perspective to convey the impression of a city. At first, the letters are perceived only as a city. Only the bird's-eye view reveals the word \"Typo\".",
};

const languageSwitch = document.querySelector(".project-navigation__language");
const projectsLink = document.querySelector(".project-navigation .projects");
const currentPage = window.location.pathname.split("/").pop() || "index.html";
let siteLanguage = localStorage.getItem("siteLanguage") === "de" ? "de" : "en";
const originalDescriptions = new WeakMap();

function applySiteLanguage(language) {
  siteLanguage = language;
  document.documentElement.lang = language;

  if (languageSwitch) {
    languageSwitch.textContent = language === "de" ? "En" : "De";
    languageSwitch.setAttribute(
      "aria-label",
      language === "de" ? "Auf Englisch wechseln" : "Switch to German",
    );
  }
  if (projectsLink) projectsLink.textContent = language === "de" ? "Projekte" : "Projects";

  // Die Bildbeschriftungen auf der Übersicht und den Detailseiten verwenden dieselbe Zuordnung.
  document.querySelectorAll(".project-carousel__slide, .project--detail").forEach((project) => {
    const imageLink = project.querySelector(".image-box a");
    const pageName = imageLink ? new URL(imageLink.href).pathname.split("/").pop() : currentPage;
    const translation = projectTranslations[pageName];
    const textParts = project.querySelectorAll(".text-box span");
    if (!translation || !textParts[0]) return;

    const languageIndex = language === "de" ? 0 : 1;
    textParts[0].innerHTML = translation.title[languageIndex];
    if (translation.details && textParts[1]) textParts[1].textContent = translation.details[languageIndex];
  });

  Object.entries(descriptionTranslations).forEach(([selector, englishText]) => {
    const description = document.querySelector(selector);
    if (!description) return;
    if (selector === ".lh-projektbeschrieb") {
      // Dieser persönliche Text enthält HTML-Zeilenumbrüche, die beim Sprachwechsel erhalten bleiben sollen.
      if (!originalDescriptions.has(description)) originalDescriptions.set(description, description.innerHTML);
      description.innerHTML = language === "en"
        ? englishText.replace(/\n+/g, "<br>")
        : originalDescriptions.get(description);
      return;
    }
    if (!originalDescriptions.has(description)) originalDescriptions.set(description, description.textContent);
    description.textContent = language === "en" ? englishText : originalDescriptions.get(description);
  });
}

applySiteLanguage(siteLanguage);
languageSwitch?.addEventListener("click", () => {
  const nextLanguage = siteLanguage === "de" ? "en" : "de";
  localStorage.setItem("siteLanguage", nextLanguage);
  applySiteLanguage(nextLanguage);
});

const projectViewport = document.querySelector(".project-carousel__viewport");
const projectContainer = document.querySelector(".project-carousel__container");

// Embla braucht JavaScript, weil Ziehen, Trägheit und Endlosschleife dynamisch berechnet werden.
if (projectViewport && projectContainer) {
  const projectSlides = Array.from(
    projectContainer.querySelectorAll(".project-carousel__slide"),
  );
  let initialGapAlignment = true;

  // Das Plugin wandelt horizontale Zwei-Finger-Trackpad-Gesten in Slider-Bewegung um.
  const wheelGestures = EmblaCarouselWheelGestures({ forceWheelAxis: "x" });

  // Embla richtet sonst den ganzen Projektblock aus; hier wird das Bild zentriert.
  function alignProjectImage(viewSize, snapSize, index) {
    const slide = projectSlides[index];
    const image = slide.querySelector("img, video");
    const slideBounds = slide.getBoundingClientRect();
    const imageBounds = image.getBoundingClientRect();
    const imageOffset =
      imageBounds.left + imageBounds.width / 2 - (slideBounds.left + slideBounds.width / 2);

    const imageAlignment = (viewSize - snapSize) / 2 - imageOffset;

    // Beim Start liegt der Mittelpunkt zwischen PDV und JATC.
    if (initialGapAlignment && index === 2) {
      const nextImage = projectSlides[3].querySelector("img, video");
      const nextBounds = nextImage.getBoundingClientRect();
      const centerDistance = nextBounds.left + nextBounds.width / 2 - (imageBounds.left + imageBounds.width / 2);
      return imageAlignment - centerDistance / 2;
    }

    return imageAlignment;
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

  // Nach der Rückkehr von einer Projektseite wird deren Karte in der Mitte ausgerichtet.
  const returnPage = sessionStorage.getItem("projectPageToCenter");
  if (returnPage) {
    sessionStorage.removeItem("projectPageToCenter");
    const returnIndex = projectSlides.findIndex((slide) => {
      const link = slide.querySelector("a");
      return link && new URL(link.href).pathname.split("/").pop() === returnPage;
    });

    if (returnIndex !== -1) {
      (async () => {
        const returnMedia = projectSlides[returnIndex].querySelector("img, video");

        if (returnMedia instanceof HTMLImageElement) {
          // Das Bild wird vor dem Ausrichten geladen, damit Embla seine echte Breite kennt.
          returnMedia.loading = "eager";
          if (!returnMedia.complete) {
            await new Promise((resolve) => {
              returnMedia.addEventListener("load", resolve, { once: true });
              returnMedia.addEventListener("error", resolve, { once: true });
            });
          }
          await returnMedia.decode().catch(() => undefined);
        } else if (returnMedia instanceof HTMLVideoElement) {
          if (
            returnMedia.readyState < HTMLMediaElement.HAVE_METADATA &&
            !returnMedia.error
          ) {
            await new Promise((resolve) => {
              returnMedia.addEventListener("loadedmetadata", resolve, { once: true });
              returnMedia.addEventListener("error", resolve, { once: true });
            });
          }
        }

        // Die Stanley-Schrift beeinflusst die Kartenbreite und muss ebenfalls bereit sein.
        await document.fonts.ready;
        await new Promise((resolve) => window.requestAnimationFrame(resolve));
        projectCarousel.reInit();
        projectCarousel.scrollTo(returnIndex, true);
      })();
    }
  } else {
    // Beim direkten Öffnen zeigt die Übersicht je nach Bildschirmbreite eine andere Startkarte.
    const startIndex = 2;
    const startMedia = projectSlides[startIndex]?.querySelector("img, video");

    if (startMedia) {
      (async () => {
        if (startMedia instanceof HTMLImageElement) {
          startMedia.loading = "eager";
          if (!startMedia.complete) {
            await new Promise((resolve) => {
              startMedia.addEventListener("load", resolve, { once: true });
              startMedia.addEventListener("error", resolve, { once: true });
            });
          }
          await startMedia.decode().catch(() => undefined);
        } else if (
          startMedia.readyState < HTMLMediaElement.HAVE_METADATA &&
          !startMedia.error
        ) {
          await new Promise((resolve) => {
            startMedia.addEventListener("loadedmetadata", resolve, { once: true });
            startMedia.addEventListener("error", resolve, { once: true });
          });
        }

        await document.fonts.ready;
        await new Promise((resolve) => window.requestAnimationFrame(resolve));
        projectCarousel.reInit();
        projectCarousel.scrollTo(startIndex, true);
      })();
    }
  }

  let projectIsOpening = false;

  // Beim Zurückkehren setzen wir die gespeicherte Öffnungsanimation zurück.
  window.addEventListener("pageshow", (event) => {
    if (!event.persisted) return;

    document.getAnimations().forEach((animation) => animation.cancel());
    projectIsOpening = false;
  });

  // Beim Öffnen eines Projekts bleibt die fertige Animation bis zum Seitenwechsel sichtbar.
  window.addEventListener("pagehide", () => {
    if (!projectIsOpening) {
      document.getAnimations().forEach((animation) => animation.cancel());
    }
  });

  // Der Name oben öffnet das Profil erst, nachdem alle Projektblöcke ausgefahren sind.
  const profileLink = document.querySelector(".seitenname");
  profileLink?.addEventListener("click", async (event) => {
    if (projectIsOpening) return;

    event.preventDefault();
    projectIsOpening = true;
    const animationDuration = 1100;
    const viewportCenter = window.innerWidth / 2;

    const animations = projectSlides.map((slide) => {
      const project = slide.querySelector(".project");
      const media = slide.querySelector("img, video");
      const mediaBounds = media.getBoundingClientRect();
      const slideBounds = slide.getBoundingClientRect();
      const mediaCenter = mediaBounds.left + mediaBounds.width / 2;
      // Bei Gleichstand fährt der Block nach links.
      const direction = mediaCenter <= viewportCenter ? -1 : 1;

      return project.animate(
        [
          { transform: "translateX(0)", opacity: 1 },
          {
            transform: `translateX(${direction * (window.innerWidth + slideBounds.width)}px)`,
            opacity: 0,
          },
        ],
        { duration: animationDuration, easing: "ease-in-out", fill: "forwards" },
      ).finished;
    });

    await Promise.all(animations);
    window.location.href = profileLink.href;
  });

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
      // Beim Öffnen von PDV soll das Projektbild selbst zentriert sein.
      if (selectedIndex === 2) {
        initialGapAlignment = false;
        projectCarousel.reInit();
      }
      projectCarousel.scrollTo(selectedIndex);
    });

    // Der Browser zeichnet die letzte Scrollposition erst im nächsten Bildaufbau fertig.
    await new Promise((resolve) => window.requestAnimationFrame(resolve));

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
    const edgeGap = window.innerWidth * 0.007;
    console.log(edgeGap);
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

// Die Projektseite merkt sich, welche Karte auf der Übersicht geöffnet wurde.
const overviewLink = document.querySelector(".project-navigation .projects");
const isProfilePage = document.querySelector(".lh-project-image-box-1");

if (overviewLink && !projectViewport && !isProfilePage) {
  overviewLink.addEventListener("click", () => {
    const currentPage = window.location.pathname.split("/").pop();
    sessionStorage.setItem("projectPageToCenter", currentPage);
  });
}

// Beim Zurückgehen mit der Browser-Geste soll dieselbe Projektkarte wieder zentriert sein.
if (document.querySelector(".project--detail")) {
  window.addEventListener("pagehide", () => {
    sessionStorage.setItem("projectPageToCenter", currentPage);
  });
}

// Auf der Detailseite fährt die Galerie automatisch bis zum gewünschten Abstand hoch.
const projectGallery = document.querySelector(".project-details--animated");
const projectPreviewMedia = document.querySelector(
  ".project--detail .image-box img, .project--detail .image-box video",
);
const firstGalleryMedia = projectGallery?.querySelector("img, video");

if (projectGallery && projectPreviewMedia && firstGalleryMedia) {
  // Videos ohne feste HTML-Abmessungen können das Grid nachträglich in der Höhe verschieben.
  const videosWithoutDimensions = Array.from(projectGallery.querySelectorAll("video"))
    .filter((video) => !video.hasAttribute("width") || !video.hasAttribute("height"));

  Promise.all(
    [projectPreviewMedia, firstGalleryMedia, ...videosWithoutDimensions].map((media) => {
      if (media instanceof HTMLVideoElement) {
        // Video-Metadaten melden, wann das Seitenverhältnis sicher bekannt ist.
        return media.readyState >= HTMLMediaElement.HAVE_METADATA
          ? Promise.resolve()
          : new Promise((resolve) => {
              media.addEventListener("loadedmetadata", resolve, { once: true });
              media.addEventListener("error", resolve, { once: true });
            });
      }

      return media.decode().catch(() => undefined);
    }),
  ).then(() => {
    let galleryAlignmentAnimation;

    function alignProjectGallery(duration = 1400) {
      // Eine alte Messung darf nach einer Fensteränderung nicht weitergelten.
      galleryAlignmentAnimation?.cancel();

      const previewBottom = projectPreviewMedia.getBoundingClientRect().bottom;
      const galleryTop = firstGalleryMedia.getBoundingClientRect().top;
      const desiredGap = window.innerWidth * 0.007;
      const distanceToMove = galleryTop - previewBottom - desiredGap;

      if (distanceToMove > 0) {
        // margin-top verändert den Seitenfluss mit und lässt am Schluss kein Loch zurück.
        galleryAlignmentAnimation = projectGallery.animate(
          [{ marginTop: "0px" }, { marginTop: `-${distanceToMove}px` }],
          {
            duration,
            easing: "ease-in-out",
            fill: "forwards",
          },
        );
      }
    }

    alignProjectGallery();

    // 100vh ändert sich beim Verkleinern des Fensters; die Galerie braucht dann eine neue Messung.
    window.addEventListener("resize", () => alignProjectGallery(0));
    window.addEventListener("pageshow", (event) => {
      // Beim ersten Laden bleibt die Einfahranimation sichtbar; nur BFCache-Rückkehr korrigieren.
      if (event.persisted) alignProjectGallery(0);
    });

    // Nachgeladene Bilder können die Galeriehöhe verändern und damit ihre Position verschieben.
    let ignoreFirstResizeObservation = true;
    let alignmentFrame;
    const galleryResizeObserver = new ResizeObserver(() => {
      if (ignoreFirstResizeObservation) {
        ignoreFirstResizeObservation = false;
        return;
      }

      window.cancelAnimationFrame(alignmentFrame);
      alignmentFrame = window.requestAnimationFrame(() => alignProjectGallery(0));
    });
    galleryResizeObserver.observe(projectGallery);
    galleryResizeObserver.observe(projectPreviewMedia);
    projectGallery.querySelectorAll("img, video").forEach((media) => {
      galleryResizeObserver.observe(media);
    });
  });
}
