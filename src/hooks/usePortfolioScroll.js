import { useEffect, useState } from "react";

const chapters = ["home", "projects", "about", "contact"];

export default function usePortfolioScroll(portfolioRef, heroRef, storyRef) {
  const [chapter, setChapter] = useState(0);

  useEffect(() => {
    const portfolio = portfolioRef.current;
    const hero = heroRef.current;
    const story = storyRef.current;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let heroHeight = 0;
    let landingHold = 0;
    let maxScroll = 1;
    let positions = [];
    let disposed = false;

    const paint = () => {
      frame = 0;
      const scroll = window.scrollY;
      // On short screens, allow the full introduction to be read before it pins.
      const pinStart = Math.max(
        0,
        heroHeight + landingHold - window.innerHeight + 16,
      );
      const progress = Math.min(
        1,
        Math.max(0, (scroll - pinStart) / (window.innerHeight * 0.9)),
      );
      portfolio.style.setProperty(
        "--hero-progress",
        reducedMotion.matches ? "0" : progress.toFixed(4),
      );
      portfolio.style.setProperty(
        "--page-progress",
        Math.min(1, 0.25 + (scroll / maxScroll) * 0.75).toFixed(4),
      );
      portfolio.style.setProperty(
        "--header-opacity",
        Math.min(1, scroll / 80).toFixed(3),
      );
      // The foreground now covers the pinned scene. Remove its hidden controls from Tab order.
      hero.inert =
        !reducedMotion.matches && scroll >= heroHeight + landingHold - 96;
      let nextChapter = 0;
      positions.forEach((top, index) => {
        if (top <= scroll + window.innerHeight * 0.4) nextChapter = index;
      });
      if (scroll >= maxScroll - 2) nextChapter = chapters.length - 1;
      setChapter((current) =>
        current === nextChapter ? current : nextChapter,
      );
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };

    const measure = () => {
      if (disposed) return;
      portfolio.toggleAttribute("data-scroll-ready", !reducedMotion.matches);
      heroHeight = hero.offsetHeight;
      // Give a tall introduction a reading interval before the next panel covers its controls.
      landingHold =
        !reducedMotion.matches && heroHeight > window.innerHeight - 16
          ? Math.round(window.innerHeight * 0.55)
          : 0;
      portfolio.style.setProperty("--hero-height", `${heroHeight}px`);
      portfolio.style.setProperty("--landing-hold", `${landingHold}px`);
      positions = chapters.map(
        (id) =>
          document.getElementById(id).getBoundingClientRect().top +
          window.scrollY,
      );
      maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      schedule();
    };

    const resize = new ResizeObserver(measure);
    resize.observe(hero);
    resize.observe(story);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", measure);
    reducedMotion.addEventListener("change", measure);
    document.fonts.ready.then(measure);
    measure();

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", measure);
      reducedMotion.removeEventListener("change", measure);
      portfolio.removeAttribute("data-scroll-ready");
      [
        "--hero-progress",
        "--hero-height",
        "--landing-hold",
        "--page-progress",
        "--header-opacity",
      ].forEach((property) => portfolio.style.removeProperty(property));
      hero.inert = false;
    };
  }, [portfolioRef, heroRef, storyRef]);

  return chapter;
}
