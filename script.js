const header = document.querySelector("[data-header]");
const toggle = document.querySelector("[data-nav-toggle]");
const menu = document.querySelector("[data-nav-menu]");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (toggle && menu) {
  toggle.addEventListener("click", () => {
    const isOpen = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!isOpen));
    menu.classList.toggle("is-open", !isOpen);
    document.body.classList.toggle("nav-open", !isOpen);
  });

  menu.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      toggle.setAttribute("aria-expanded", "false");
      menu.classList.remove("is-open");
      document.body.classList.remove("nav-open");
    }
  });
}

if (header) {
  const updateHeader = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 16);
  };

  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });
}

const particleLayer = document.querySelector(".ambient-particles");

if (particleLayer && !reducedMotion) {
  const count = window.innerWidth < 760 ? 12 : 24;

  for (let index = 0; index < count; index += 1) {
    const particle = document.createElement("span");
    particle.className = "particle";
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.top = `${Math.random() * 100}%`;
    particle.style.setProperty("--particle-duration", `${10 + Math.random() * 12}s`);
    particle.style.animationDelay = `${Math.random() * -12}s`;
    particleLayer.appendChild(particle);
  }
}

if (!reducedMotion && window.Lenis) {
  const lenis = new Lenis({
    duration: 1.15,
    easing: (time) => Math.min(1, 1.001 - Math.pow(2, -10 * time)),
    smoothWheel: true
  });

  const raf = (time) => {
    lenis.raf(time);
    requestAnimationFrame(raf);
  };

  requestAnimationFrame(raf);
}

if (!reducedMotion && window.gsap) {
  const gsap = window.gsap;

  if (window.ScrollTrigger) {
    gsap.registerPlugin(window.ScrollTrigger);
  }

  gsap.fromTo(
    ".site-header",
    { autoAlpha: 0, y: -18 },
    { autoAlpha: 1, y: 0, duration: 1.1, ease: "power4.out", delay: 0.15 }
  );

  gsap.fromTo(
    ".hero-title span",
    { autoAlpha: 0, yPercent: 22, filter: "blur(12px)" },
    {
      autoAlpha: 1,
      yPercent: 0,
      filter: "blur(0px)",
      duration: 1.25,
      ease: "power4.out",
      stagger: 0.08,
      delay: 0.2
    }
  );

  document.querySelectorAll("[data-reveal]").forEach((element) => {
    gsap.fromTo(
      element,
      { autoAlpha: 0, y: 52, filter: "blur(14px)" },
      {
        autoAlpha: 1,
        y: 0,
        filter: "blur(0px)",
        duration: 1.2,
        ease: "power4.out",
        scrollTrigger: window.ScrollTrigger
          ? {
              trigger: element,
              start: "top 86%",
              once: true
            }
          : undefined
      }
    );
  });

  if (window.ScrollTrigger) {
    document.querySelectorAll("[data-parallax]").forEach((element) => {
      const speed = Number(element.dataset.speed || 0.08);

      gsap.to(element, {
        yPercent: speed * 100,
        ease: "none",
        scrollTrigger: {
          trigger: element,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.1
        }
      });
    });

    gsap.to(".shape-one", {
      xPercent: 5,
      yPercent: -6,
      ease: "none",
      scrollTrigger: {
        trigger: document.body,
        start: "top top",
        end: "bottom bottom",
        scrub: 1.4
      }
    });

    gsap.to(".shape-two", {
      xPercent: -5,
      yPercent: 8,
      ease: "none",
      scrollTrigger: {
        trigger: document.body,
        start: "top top",
        end: "bottom bottom",
        scrub: 1.4
      }
    });
  }
}
