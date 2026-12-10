const footers = [...document.querySelectorAll<HTMLElement>(".foot")];

if (footers.length > 0) {
    document.documentElement.setAttribute("data-footer", "ready");
    if (!("IntersectionObserver" in window)) {
        for (const footer of footers) footer.classList.add("is-in");
    } else {
        const observer = new IntersectionObserver((entries) => {
            for (const entry of entries) {
                if (!entry.isIntersecting && entry.boundingClientRect.top >= 0) continue;
                entry.target.classList.add("is-in");
                observer.unobserve(entry.target);
            }
        }, { threshold: 0.14, rootMargin: "0px 0px -6% 0px" });
        for (const footer of footers) observer.observe(footer);
        addEventListener("pagehide", (event) => {
            if (!event.persisted) observer.disconnect();
        }, { once: true });
    }
}
