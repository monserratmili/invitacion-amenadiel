const button = document.getElementById("openInvitation");

const welcomeScreen =
  document.getElementById("welcomeScreen");

const invitationContent =
  document.getElementById("invitationContent");

const backgroundMusic =
  document.getElementById("backgroundMusic");


button.addEventListener("click", () => {

  document.body.classList.add("invitation-open");

  /* Abrir el sobre */

  welcomeScreen.classList.add("opening");
  document.body.classList.add("invitation-open");

  createCelebrationStars();

  setTimeout(
  () => {

    const indicador =
      document.getElementById(
        "scrollHint"
      );

    if (indicador) {

      indicador.classList.add(
        "show"
      );

    }

  },
  4500
);

  button.classList.add("open");
  
  /* Iniciar la música */

  backgroundMusic
    .play()
    .catch(() => {

      console.log(
        "El navegador no permitió iniciar la música."
      );

    });


  /* Mostrar la invitación */

  setTimeout(() => {

    welcomeScreen.style.display = "none";

    invitationContent.classList.add("active");

    document
    .querySelector(".gallery-section")
    .classList.add("active");

    invitationContent.setAttribute(
      "aria-hidden",
      "false"
    );

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

  }, 4000);

});
/* ==================================
   CARRUSEL DE RECUERDOS
================================== */

const carouselSlides =
    document.querySelectorAll(
        ".carousel-slide"
    );

const carouselDots =
    document.querySelectorAll(
        ".carousel-dot"
    );

const previousButton =
    document.querySelector(
        ".carousel-prev"
    );

const nextButton =
    document.querySelector(
        ".carousel-next"
    );

let currentSlide = 0;


/* MOSTRAR FOTOGRAFÍA */

function showSlide(index) {

    carouselSlides.forEach(
        (slide) => {
            slide.classList.remove(
                "active"
            );
        }
    );

    carouselDots.forEach(
        (dot) => {
            dot.classList.remove(
                "active"
            );
        }
    );


    carouselSlides[index]
        .classList.add(
            "active"
        );

    carouselDots[index]
        .classList.add(
            "active"
        );

}


/* FLECHA SIGUIENTE */

nextButton.addEventListener(
    "click",
    () => {

        currentSlide++;

        if (
            currentSlide >=
            carouselSlides.length
        ) {

            currentSlide = 0;

        }

        showSlide(
            currentSlide
        );

    }
);


/* FLECHA ANTERIOR */

previousButton.addEventListener(
    "click",
    () => {

        currentSlide--;

        if (
            currentSlide < 0
        ) {

            currentSlide =
                carouselSlides.length - 1;

        }

        showSlide(
            currentSlide
        );

    }
);


/* CAMBIAR FOTO AL TOCAR LOS PUNTOS */

carouselDots.forEach(
    (dot, index) => {

        dot.addEventListener(
            "click",
            () => {

                currentSlide =
                    index;

                showSlide(
                    currentSlide
                );

            }
        );

    }
);
/* ==================================
   DESLIZAR CARRUSEL EN CELULAR
================================== */

const carouselContainer =
    document.querySelector(
        ".carousel-container"
    );

let touchStartX = 0;
let touchEndX = 0;


/* CUANDO TOCAS LA PANTALLA */

carouselContainer.addEventListener(
    "touchstart",
    (event) => {

        touchStartX =
            event.changedTouches[0].screenX;

    },
    {
        passive: true
    }
);


/* CUANDO TERMINAS DE DESLIZAR */

carouselContainer.addEventListener(
    "touchend",
    (event) => {

        touchEndX =
            event.changedTouches[0].screenX;

        handleSwipe();

    },
    {
        passive: true
    }
);


/* DETECTAR DIRECCIÓN */

function handleSwipe() {

    const swipeDistance =
        touchEndX - touchStartX;


    /* Deslizar hacia la izquierda */

    if (
        swipeDistance < -50
    ) {

        currentSlide++;

        if (
            currentSlide >=
            carouselSlides.length
        ) {

            currentSlide = 0;

        }

        showSlide(
            currentSlide
        );

    }


    /* Deslizar hacia la derecha */

    if (
        swipeDistance > 50
    ) {

        currentSlide--;

        if (
            currentSlide < 0
        ) {

            currentSlide =
                carouselSlides.length - 1;

        }

        showSlide(
            currentSlide
        );

    }

}

/* ==================================
   CAMBIO AUTOMÁTICO
================================== */

let carouselAutomatic =
    setInterval(
        () => {

            currentSlide++;

            if (
                currentSlide >=
                carouselSlides.length
            ) {

                currentSlide = 0;

            }

            showSlide(
                currentSlide
            );

        },
        5000
    );
    /* ==================================
   CONTEO REGRESIVO
================================== */

/* Fecha del evento:
   12 de septiembre de 2026
   a las 6:00 p. m.
   Hora de Tijuana
*/

const eventDate =
  new Date(
    "2026-09-12T18:00:00-07:00"
  );


const daysElement =
  document.getElementById("days");

const hoursElement =
  document.getElementById("hours");

const minutesElement =
  document.getElementById("minutes");

const secondsElement =
  document.getElementById("seconds");


function updateCountdown() {

  const currentDate =
    new Date();

  const remainingTime =
    eventDate - currentDate;


  /* Cuando llegue la fecha */

  if (remainingTime <= 0) {

    daysElement.textContent =
      "00";

    hoursElement.textContent =
      "00";

    minutesElement.textContent =
      "00";

    secondsElement.textContent =
      "00";

    return;

  }


  /* Calcular días */

  const days =
    Math.floor(
      remainingTime /
      (
        1000 *
        60 *
        60 *
        24
      )
    );


  /* Calcular horas */

  const hours =
    Math.floor(
      (
        remainingTime /
        (
          1000 *
          60 *
          60
        )
      ) % 24
    );


  /* Calcular minutos */

  const minutes =
    Math.floor(
      (
        remainingTime /
        (
          1000 *
          60
        )
      ) % 60
    );


  /* Calcular segundos */

  const seconds =
    Math.floor(
      (
        remainingTime /
        1000
      ) % 60
    );


  /* Mostrar resultados */

  daysElement.textContent =
    String(days).padStart(
      2,
      "0"
    );

  hoursElement.textContent =
    String(hours).padStart(
      2,
      "0"
    );

  minutesElement.textContent =
    String(minutes).padStart(
      2,
      "0"
    );

  secondsElement.textContent =
    String(seconds).padStart(
      2,
      "0"
    );

}


/* Mostrar el conteo inmediatamente */

updateCountdown();


/* Actualizar cada segundo */

setInterval(
  updateCountdown,
  1000
);

/* ==================================
   CONTROL DE MÚSICA
================================== */

const musicButton =
  document.getElementById(
    "musicButton"
  );


musicButton.addEventListener(
  "click",
  () => {

    if (
      backgroundMusic.paused
    ) {

      backgroundMusic.play();

      musicButton.classList.remove(
        "paused"
      );

      musicButton.textContent =
        "♫";

    } else {

      backgroundMusic.pause();

      musicButton.classList.add(
        "paused"
      );

      musicButton.textContent =
        "♪";

    }

  }
);

/* ==================================
   BOTÓN VOLVER ARRIBA
================================== */

const backToTop =
  document.getElementById(
    "backToTop"
  );


window.addEventListener(
  "scroll",
  () => {

    if (
      window.scrollY > 700 &&
      document.body.classList.contains(
        "invitation-open"
      )
    ) {

      backToTop.classList.add(
        "visible"
      );

    } else {

      backToTop.classList.remove(
        "visible"
      );

    }

  }
);


backToTop.addEventListener(
  "click",
  () => {

    invitationContent.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });

  }
);


/* ==================================
   MENÚ FLOTANTE
================================== */

const floatingMenu =
  document.querySelector(
    ".floating-menu"
  );

const menuButton =
  document.getElementById(
    "menuButton"
  );

const menuLinks =
  document.querySelectorAll(
    ".menu-options a"
  );


/* ABRIR Y CERRAR */

menuButton.addEventListener(
  "click",
  () => {

    floatingMenu.classList.toggle(
      "open"
    );

    const isOpen =
      floatingMenu.classList.contains(
        "open"
      );

    menuButton.setAttribute(
      "aria-expanded",
      isOpen
    );

    menuButton.textContent =
      isOpen
        ? "×"
        : "☰";

  }
);


/* CERRAR AL ELEGIR UNA SECCIÓN */

menuLinks.forEach(
  (link) => {

    link.addEventListener(
      "click",
      () => {

        floatingMenu.classList.remove(
          "open"
        );

        menuButton.setAttribute(
          "aria-expanded",
          "false"
        );

        menuButton.textContent =
          "☰";

      }
    );

  }
);


/* ==================================
   ANIMACIONES AL DESPLAZARSE
================================== */

const revealElements =
  document.querySelectorAll(
    `
    .parents-card,
    .ceremony-card,
    .godparents-card,
    .reception-card,
    .dress-code-card,
    .tips-card,
    .countdown-card,
    .gallery-content,
    .gift-card,
    .rsvp-card,
    .farewell-content
    `
  );


/* AGREGAR CLASE INICIAL */

revealElements.forEach(
  (element) => {

    element.classList.add(
      "reveal"
    );

  }
);


/* OBSERVAR CUANDO APARECEN */

const revealObserver =
  new IntersectionObserver(

    (entries) => {

      entries.forEach(
        (entry) => {

          if (
            entry.isIntersecting
          ) {

            entry.target
              .classList.add(
                "visible"
              );

            revealObserver
              .unobserve(
                entry.target
              );

          }

        }
      );

    },

    {
      threshold: 0.15
    }

  );


/* ACTIVAR OBSERVADOR */

revealElements.forEach(
  (element) => {

    revealObserver.observe(
      element
    );

  }
);


/* ==================================
   PROGRESO DE LA INVITACIÓN
================================== */

const scrollProgressBar =
  document.getElementById(
    "scrollProgressBar"
  );


function updateScrollProgress() {

  const scrollPosition =
    window.scrollY;

  const pageHeight =
    document.documentElement
      .scrollHeight -
    window.innerHeight;


  let progress = 0;


  if (
    pageHeight > 0
  ) {

    progress =
      (
        scrollPosition /
        pageHeight
      ) * 100;

  }


  scrollProgressBar.style.height =
    `${progress}%`;

}


/* ACTUALIZAR AL DESPLAZARSE */

window.addEventListener(
  "scroll",
  updateScrollProgress
);


/* CALCULAR AL CARGAR */

updateScrollProgress();


/* ==================================
   PANTALLA DE CARGA
================================== */

const loader =
  document.getElementById(
    "loader"
  );


window.addEventListener(
  "load",
  () => {

    setTimeout(
      () => {

        loader.classList.add(
          "hidden"
        );

      },
      1200
    );

  }
);


/* ==================================
   ESTRELLAS DE CELEBRACIÓN
================================== */

function createCelebrationStars() {

  const symbols = [
    "✦",
    "✧",
    "★",
    "⋆"
  ];


  const colors = [
    "#e8b95c",
    "#f2cf7a",
    "#4388df",
    "#79aee8"
  ];


  for (
    let index = 0;
    index < 28;
    index++
  ) {

    const star =
      document.createElement(
        "span"
      );


    star.classList.add(
      "celebration-star"
    );


    star.textContent =
      symbols[
        Math.floor(
          Math.random() *
          symbols.length
        )
      ];


    star.style.left =
      `${Math.random() * 100}vw`;


    star.style.color =
      colors[
        Math.floor(
          Math.random() *
          colors.length
        )
      ];


    star.style.fontSize =
      `${
        13 +
        Math.random() * 18
      }px`;


    star.style.setProperty(
      "--duration",
      `${
        2.7 +
        Math.random() * 2
      }s`
    );


    star.style.animationDelay =
      `${
        Math.random() * 0.8
      }s`;


    document.body.appendChild(
      star
    );


    setTimeout(
      () => {

        star.remove();

      },
      6000
    );

  }

}


/* ==================================
   COMPARTIR INVITACIÓN
================================== */

const shareInvitation =
  document.getElementById(
    "shareInvitation"
  );

const shareMessage =
  document.getElementById(
    "shareMessage"
  );


shareInvitation.addEventListener(
  "click",
  async () => {

    const shareData = {

      title:
        "Mi primer año y bautizo de Amenadiel",

      text:
        "Acompáñanos a celebrar el primer año y bautizo de Amenadiel 💙",

      url:
        window.location.href

    };


    try {

      if (
        navigator.share
      ) {

        await navigator.share(
          shareData
        );

      } else {

        await navigator.clipboard.writeText(
          window.location.href
        );

        shareMessage.textContent =
          "Enlace copiado ✦";

      }

    } catch (error) {

      if (
        error.name !==
        "AbortError"
      ) {

        shareMessage.textContent =
          "No fue posible compartir el enlace.";

      }

    }

  }
);


/* ==================================
   INICIAR SIEMPRE DESDE ARRIBA
================================== */

window.history.scrollRestoration =
  "manual";


window.addEventListener(
  "load",
  () => {

    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant"
    });

  }
);


/* ==================================
   INDICADOR PARA DESLIZAR
================================== */

const scrollHint =
  document.getElementById(
    "scrollHint"
  );


  /* OCULTAR INDICADOR AL DESLIZAR */

let indicatorHidden = false;

function hideScrollIndicator() {

  if (indicatorHidden) {
    return;
  }

  const indicator =
    document.getElementById(
      "scrollHint"
    );

  if (indicator) {

    indicator.classList.add(
      "hidden"
    );

    indicatorHidden = true;

  }

}


/* COMPUTADORA */

window.addEventListener(
  "wheel",
  hideScrollIndicator,
  {
    passive: true
  }
);


/* CELULAR */

window.addEventListener(
  "touchmove",
  hideScrollIndicator,
  {
    passive: true
  }
);

/* ===========================
   REGISTRO DEL SERVICE WORKER
=========================== */

if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
        navigator.serviceWorker
            .register("./sw.js")
            .then(() => {
                console.log("Service Worker registrado correctamente.");
            })
            .catch(error => {
                console.error("Error al registrar el Service Worker:", error);
            });
    });
}