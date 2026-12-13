import { useEffect, useRef } from "react";

const easeOut = "cubic-bezier(0.23, 1, 0.32, 1)";

// One entrance per visit; content stays usable even without animation support.
export default function usePortfolioMotion(pathname) {
  const visited = useRef(new Set());

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (preference.matches || visited.current.has(pathname)) return;
    visited.current.add(pathname);

    let active = true;
    let entranceTimeout;
    const animations = new Set();
    const enter = (element, distance = 32, duration = 700, delay = 0) => {
      if (!active || !element || preference.matches || !element.animate) return;
      const animation = element.animate(
        [
          { opacity: 0, transform: `translateY(${distance}px)` },
          { opacity: 1, transform: "translateY(0)" },
        ],
        { duration, delay, easing: easeOut, fill: "backwards" },
      );
      animations.add(animation);
      animation.onfinish = () => animations.delete(animation);
      return animation;
    };

    // Let the real font and portrait arrive before playing the entrance.
    const hero = document.querySelector(".hero");
    if (hero) {
      const portrait = hero.querySelector("img");
      const entrance = [
        enter(hero.querySelector("h1"), 48, 900),
        enter(hero.querySelector(".hero-portrait"), 36, 850, 90),
        enter(hero.querySelector(".hero-copy > p"), 24, 700, 170),
        enter(hero.querySelector(".hero-actions"), 16, 600, 230),
      ];
      entrance.forEach((animation) => animation?.pause());
      let started = false;
      const play = () => {
        if (started) return;
        started = true;
        clearTimeout(entranceTimeout);
        if (active && !preference.matches)
          entrance.forEach((animation) => animation?.play());
      };
      // A slow photo request must never keep the name and links hidden.
      entranceTimeout = setTimeout(play, 1000);
      Promise.allSettled([document.fonts.ready, portrait?.decode()]).then(play);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          observer.unobserve(entry.target);
          enter(entry.target);
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -32px 0px" },
    );
    document
      .querySelectorAll(
        "#main .section-heading, #main .project-grid, #main .about-grid, #main .contact-grid, #main .ojt-card",
      )
      .forEach((element) => observer.observe(element));

    const settle = () => {
      animations.forEach((animation) => animation.cancel());
      animations.clear();
    };
    // Keyboard navigation never waits on a decorative entrance.
    const onKeyDown = (event) => {
      if (event.key === "Tab") {
        active = false;
        observer.disconnect();
        settle();
      }
    };
    preference.addEventListener("change", settle);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      clearTimeout(entranceTimeout);
      active = false;
      observer.disconnect();
      settle();
      preference.removeEventListener("change", settle);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [pathname]);
}
