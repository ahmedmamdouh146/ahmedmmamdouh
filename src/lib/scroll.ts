// Smooth-scroll to a section by id, under the fixed header.
// Lazy-loaded images grow the page while scrolling, which strands a one-shot
// smooth scroll short of the target, so re-aim until we land (max 4 tries).
export const scrollToSection = (id: string) => {
  const el = document.getElementById(id);
  if (!el) return;
  let attempts = 0;
  const go = () => {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    if (++attempts >= 4) return;
    window.setTimeout(() => {
      if (Math.abs(el.getBoundingClientRect().top - 96) > 40) go();
    }, 850);
  };
  go();
};
