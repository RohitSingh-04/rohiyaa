(function () {
    const hero = document.querySelector(".hero");
    const timeline = document.querySelector(".exp-timeline");
    const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)");

    if (hero) {
        let ticking = false;

        function updateHeroScroll() {
            ticking = false;
            if (reduceMotion && reduceMotion.matches) {
                hero.style.setProperty("--hero-scroll", "0");
                return;
            }
            const heroHeight = hero.offsetHeight || window.innerHeight || 800;
            const progress = Math.min(Math.max(window.scrollY / (heroHeight * 0.72), 0), 1);
            hero.style.setProperty("--hero-scroll", progress.toFixed(4));
        }

        function onScroll() {
            if (!ticking) {
                ticking = true;
                window.requestAnimationFrame(updateHeroScroll);
            }
        }

        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll, { passive: true });
        updateHeroScroll();
    }

    if (timeline) {
        if ((reduceMotion && reduceMotion.matches) || !("IntersectionObserver" in window)) {
            timeline.classList.add("is-visible");
        } else {
            const observer = new IntersectionObserver(
                (entries) => {
                    for (const entry of entries) {
                        if (entry.isIntersecting) {
                            timeline.classList.add("is-visible");
                            observer.disconnect();
                            break;
                        }
                    }
                },
                { threshold: 0.15 }
            );
            observer.observe(timeline);
        }
    }
})();
