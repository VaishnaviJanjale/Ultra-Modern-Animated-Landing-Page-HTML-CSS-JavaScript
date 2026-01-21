gsap.registerPlugin(ScrollTrigger);

/* ================= HERO REVEAL ================= */

gsap.from(".hero-title", {
  y: 80,
  opacity: 0,
  duration: 1.2,
  ease: "power4.out"
});

gsap.from(".hero-subtitle", {
  y: 50,
  opacity: 0,
  delay: 0.3,
  duration: 1
});

gsap.from(".cta", {
  scale: 0,
  delay: 0.6,
  duration: 0.8,
  ease: "back.out(1.7)"
});

/* ================= COUNT UP ================= */

document.querySelectorAll(".count").forEach(counter => {
  gsap.to(counter, {
    innerText: counter.dataset.target,
    duration: 2,
    snap: { innerText: 1 },
    scrollTrigger: {
      trigger: counter,
      start: "top 85%"
    }
  });
});

/* ================= FEATURES SCROLL REVEAL ================= */

gsap.from(".feature-card", {
  scrollTrigger: {
    trigger: ".features",
    start: "top 75%"
  },
  opacity: 0,
  y: 100,
  scale: 0.95,
  stagger: 0.2,
  duration: 1,
  ease: "power4.out"
});

/* ================= FEATURE CARD 3D HOVER ================= */

document.querySelectorAll(".feature-card").forEach(card => {
  card.addEventListener("mousemove", e => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const rotateX = -(y / rect.height - 0.5) * 12;
    const rotateY = (x / rect.width - 0.5) * 12;

    card.style.transform = `
      perspective(1000px)
      rotateX(${rotateX}deg)
      rotateY(${rotateY}deg)
      translateY(-10px)
    `;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = `
      perspective(1000px)
      rotateX(0)
      rotateY(0)
      translateY(0)
    `;
  });
});

/* ================= PRICING CARDS ================= */

gsap.from(".price-card", {
  scrollTrigger: {
    trigger: ".pricing",
    start: "top 80%"
  },
  opacity: 0,
  y: 100,
  stagger: 0.2,
  duration: 1,
  ease: "power3.out"
});

gsap.to(".price-card.featured", {
  scale: 1.06,
  duration: 1.5,
  repeat: -1,
  yoyo: true,
  ease: "power1.inOut"
});

/* ================= HERO PARALLAX BACKGROUND ================= */

gsap.to(".hero-bg", {
  y: 200,
  scrollTrigger: {
    scrub: true
  }
});
document.addEventListener("mousemove", e => {
  document.documentElement.style.setProperty(
    "--cursor-x", `${e.clientX}px`
  );
  document.documentElement.style.setProperty(
    "--cursor-y", `${e.clientY}px`
  );
});
