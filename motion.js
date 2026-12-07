const reduceMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;

if (!reduceMotion) {
  const lenis = new Lenis();
  gsap.registerPlugin(ScrollTrigger);
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add(function (time) {
    lenis.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);
}

if (!reduceMotion) {
  if (document.querySelector(".hero")) {
    gsap.from(".hero h1", {
      y: 50,
      opacity: 0,
      duration: 1,
      ease: "power3.out",
    });
    gsap.from(".search", {
      y: 30,
      opacity: 0,
      duration: 1,
      delay: 0.3,
      ease: "power3.out",
    });
  }
  gsap.from(".nav", { y: -40, opacity: 0, duration: 0.8, ease: "power3.out" });
}

let cardTriggers = [];

function animateCards(selector) {
  if (reduceMotion || !document.querySelector(selector)) {
    return;
  }

  cardTriggers.forEach(function (trigger) {
    trigger.kill();
  });

  gsap.set(selector, { opacity: 0, y: 40 });

  cardTriggers = ScrollTrigger.batch(selector, {
    start: "top 90%",
    once: true,
    onEnter: function (batch) {
      gsap.to(batch, {
        opacity: 1,
        y: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: "power3.out",
        overwrite: true,
      });
    },
  });
}

document.addEventListener("mousemove", function (event) {
  const card = event.target.closest(".card");
  if (!card) {
    return;
  }
  const box = card.getBoundingClientRect();
  card.style.setProperty("--x", event.clientX - box.left + "px");
  card.style.setProperty("--y", event.clientY - box.top + "px");
});

const marqueeTrack = document.querySelector(".marquee-track");
if (marqueeTrack) {
  marqueeTrack.innerHTML += marqueeTrack.innerHTML;
}

const canHover = window.matchMedia("(hover: hover)").matches;

let magnetButton = null;

if (canHover && !reduceMotion) {
  document.addEventListener("mousemove", function (event) {
    const button = event.target.closest(".btn, .search button");

    if (button !== magnetButton) {
      if (magnetButton) {
        gsap.to(magnetButton, {
          x: 0,
          y: 0,
          duration: 0.6,
          ease: "elastic.out(1, 0.4)",
        });
      }
      magnetButton = button;
    }

    if (button) {
      const box = button.getBoundingClientRect();
      const dx = event.clientX - (box.left + box.width / 2);
      const dy = event.clientY - (box.top + box.height / 2);
      gsap.to(button, {
        x: dx * 0.3,
        y: dy * 0.3,
        duration: 0.3,
        ease: "power2.out",
      });
    }
  });
}

document.addEventListener("mouseleave", function () {
  if (magnetButton) {
    gsap.to(magnetButton, {
      x: 0,
      y: 0,
      duration: 0.6,
      ease: "elastic.out(1, 0.4)",
    });
    magnetButton = null;
  }
});

if (!reduceMotion) {
  const curtain = document.createElement("div");
  curtain.className = "curtain";
  document.body.appendChild(curtain);

  gsap.fromTo(
    curtain,
    { opacity: 1 },
    { opacity: 0, duration: 0.5, ease: "power2.out" },
  );

  window.addEventListener("pageshow", function (event) {
    if (event.persisted) {
      gsap.set(curtain, { opacity: 0 });
    }
  });

  document.addEventListener("click", function (event) {
    const link = event.target.closest("a");
    if (!link || event.metaKey || event.ctrlKey || event.shiftKey) {
      return;
    }
    if (link.target === "_blank" || link.origin !== window.location.origin) {
      return;
    }
    if (link.pathname === window.location.pathname && link.hash) {
      return;
    }

    event.preventDefault();
    curtain.style.pointerEvents = "auto";
    gsap.to(curtain, {
      opacity: 1,
      duration: 0.4,
      ease: "power2.in",
      onComplete: function () {
        window.location.href = link.href;
      },
    });
  });
}

document.querySelectorAll(".nav a").forEach(function (link) {
  if (link.pathname === window.location.pathname && !link.hash) {
    link.classList.add("current");
  }
});

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav nav");

if (menuBtn && navLinks) {
  menuBtn.addEventListener("click", function () {
    const open = navLinks.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open);
    menuBtn.textContent = open ? "Close" : "Menu";
  });

  navLinks.addEventListener("click", function (event) {
    if (event.target.closest("a")) {
      navLinks.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", false);
      menuBtn.textContent = "Menu";
    }
  });
}
