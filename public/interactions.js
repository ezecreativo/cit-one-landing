(() => {
  const frame = (callback) =>
    window.requestAnimationFrame
      ? window.requestAnimationFrame(callback)
      : window.setTimeout(() => callback(Date.now()), 16);
  const cancelFrame = (id) =>
    window.cancelAnimationFrame ? window.cancelAnimationFrame(id) : window.clearTimeout(id);

  const easeOutSoft = (value) => 1 - Math.pow(1 - value, 2);

  function isVisible(rect) {
    return rect.top < window.innerHeight * 0.9 && rect.bottom > window.innerHeight * 0.06;
  }

  function isAway(rect) {
    return rect.top > window.innerHeight * 1.15 || rect.bottom < -90;
  }

  function initReveal() {
    const elements = Array.from(document.querySelectorAll("[data-reveal]"));

    if (!elements.length) {
      return;
    }

    document.documentElement.classList.add("reveal-ready");

    const update = () => {
      elements.forEach((element) => {
        const rect = element.getBoundingClientRect();

        if (isVisible(rect)) {
          element.classList.add("is-visible");
        } else if (isAway(rect)) {
          element.classList.remove("is-visible");
        }
      });
    };

    window.addEventListener("scroll", () => frame(update), { passive: true });
    window.addEventListener("resize", () => frame(update));
    window.addEventListener("hashchange", () => window.setTimeout(update, 120));
    window.setTimeout(update, 180);
    window.setTimeout(update, 620);
  }

  function initCounters() {
    const counters = Array.from(document.querySelectorAll("[data-countup]"));

    if (!counters.length) {
      return;
    }

    const state = new WeakMap();

    const resetCounter = (counter) => {
      const prefix = counter.dataset.countPrefix || "";
      const suffix = counter.dataset.countSuffix || "";
      const target = Number(counter.dataset.countTarget || "0");

      counter.textContent = `${prefix}${target}${suffix}`;
      state.set(counter, { animated: false, frameId: null });
    };

    const animateCounter = (counter) => {
      const previous = state.get(counter);

      if (previous?.animated) {
        return;
      }

      if (previous?.frameId) {
        cancelFrame(previous.frameId);
      }

      const target = Number(counter.dataset.countTarget || "0");
      const prefix = counter.dataset.countPrefix || "";
      const suffix = counter.dataset.countSuffix || "";
      const duration = 2800;
      const start = Date.now();

      state.set(counter, { animated: true, frameId: null });

      const tick = () => {
        const progress = Math.min((Date.now() - start) / duration, 1);
        const value = Math.round(target * easeOutSoft(progress));

        counter.textContent = `${prefix}${value}${suffix}`;

        if (progress < 1) {
          const frameId = frame(tick);
          state.set(counter, { animated: true, frameId });
        }
      };

      counter.textContent = `${prefix}0${suffix}`;
      tick();
    };

    const update = () => {
      counters.forEach((counter) => {
        const rect = counter.getBoundingClientRect();

        if (isVisible(rect)) {
          animateCounter(counter);
        } else if (isAway(rect)) {
          resetCounter(counter);
        }
      });
    };

    counters.forEach(resetCounter);
    window.addEventListener("scroll", () => frame(update), { passive: true });
    window.addEventListener("resize", () => frame(update));
    window.addEventListener("hashchange", () => window.setTimeout(update, 120));
    window.setTimeout(update, 180);
    window.setTimeout(update, 620);
  }

  function init() {
    window.__citInteractionsReady = true;
    initReveal();
    initCounters();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
