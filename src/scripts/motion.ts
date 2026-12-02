const root = document.documentElement;
root.setAttribute("data-motion", "ready");
const reduce = matchMedia("(prefers-reduced-motion: reduce)");
const fine = matchMedia("(hover: hover) and (pointer: fine)");
const wide = matchMedia("(min-width: 1000px) and (min-height: 560px)");
const mobileMenu = matchMedia("(max-width: 760px)");

const lifecycle = new AbortController();
const { signal } = lifecycle;
addEventListener("pagehide", (event) => {
    if (!event.persisted) lifecycle.abort();
}, { once: true });

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));
const all = <T extends Element>(selector: string, scope: ParentNode = document) =>
    [...scope.querySelectorAll<T>(selector)];

const menu = document.querySelector<HTMLDetailsElement>(".menu");
if (menu) {
    const syncMenu = () => {
        menu.open = !mobileMenu.matches;
    };
    syncMenu();
    mobileMenu.addEventListener("change", syncMenu, { signal });
    menu.addEventListener("click", (event) => {
        if (mobileMenu.matches && event.target instanceof Element && event.target.closest(".menu__links a")) {
            menu.open = false;
        }
    }, { signal });
    menu.addEventListener("keydown", (event) => {
        if (event.key !== "Escape" || !mobileMenu.matches || !menu.open) return;
        menu.open = false;
        menu.querySelector<HTMLElement>("summary")?.focus();
    }, { signal });
}

const revealTargets = all<HTMLElement>("[data-reveal], [data-io], [data-split]");
if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
        for (const entry of entries) {
            if (!entry.isIntersecting && entry.boundingClientRect.top >= 0) continue;
            entry.target.classList.add("is-in");
            observer.unobserve(entry.target);
        }
    }, { threshold: 0.14, rootMargin: "0px 0px -6% 0px" });
    for (const target of revealTargets) observer.observe(target);
    signal.addEventListener("abort", () => observer.disconnect());
} else {
    for (const target of revealTargets) target.classList.add("is-in");
}

const services = document.querySelector<HTMLElement>("[data-services]");
if (services) {
    const rows = all<HTMLElement>(".svc__row", services);
    const activate = (row: HTMLElement) => {
        for (const other of rows) {
            const on = other === row;
            if (other.classList.contains("is-active") === on) continue;
            other.classList.toggle("is-active", on);
            other.querySelector(".svc__btn")?.setAttribute("aria-expanded", String(on));
        }
    };
    for (const row of rows) {
        const button = row.querySelector<HTMLElement>(".svc__btn");
        button?.addEventListener("click", () => activate(row), { signal });
        button?.addEventListener("focus", () => activate(row), { signal });
        row.addEventListener("pointerenter", () => {
            if (fine.matches && wide.matches) activate(row);
        }, { signal });
    }
}

const hero = document.querySelector<HTMLElement>(".hero");
const progress = document.querySelector<HTMLElement>("[data-progress]");
const spans = all<HTMLElement>("[data-spans] .sp");
const work = document.querySelector<HTMLElement>("[data-work]");
const track = document.querySelector<HTMLElement>("[data-track]");
const shotsHost = document.querySelector<HTMLElement>("[data-shots]");
const shots = all<HTMLElement>(".shot");
const lens = document.querySelector<HTMLElement>("[data-lens]");
const lensLayers = all<HTMLElement>(".lens__i");
const mob = document.querySelector<HTMLElement>(".mob");
const stepButtons = all<HTMLButtonElement>(".step");
const stageImages = all<HTMLImageElement>("[data-stage-img]");

let viewport = innerHeight;
let heroHeight = 0;
let trackTop = 0;
let trackHeight = 0;
let maxScroll = 1;
let pointerX = 0;
let pointerY = 0;
let stageOn = false;
let stepIndex = 0;
let scheduled = false;
let lastProgress = -1;
let lastLens = "";
let lastMob = "";

const measure = () => {
    viewport = innerHeight;
    heroHeight = hero?.offsetHeight ?? 0;
    maxScroll = Math.max(1, root.scrollHeight - viewport);
    if (track) {
        trackTop = scrollY + track.getBoundingClientRect().top;
        trackHeight = track.offsetHeight;
    }
};

const setStep = (index: number) => {
    stepIndex = index;
    if (shotsHost) shotsHost.dataset.step = String(index);
    shots.forEach((shot, position) => shot.classList.toggle("is-on", position <= index));
    lensLayers.forEach((layer, position) => layer.classList.toggle("is-on", position === index));
    stepButtons.forEach((button, position) => {
        if (position === index) button.setAttribute("aria-current", "step");
        else button.removeAttribute("aria-current");
    });
};

const frame = () => {
    scheduled = false;
    const y = scrollY;
    if (progress) {
        const value = Math.round(clamp(y / maxScroll, 0, 1) * 1000) / 1000;
        if (value !== lastProgress) {
            lastProgress = value;
            progress.style.transform = `scaleX(${value})`;
        }
    }
    if (reduce.matches) return;
    if (hero && y <= viewport * 1.3) {
        const depth = clamp(y / viewport, 0, 1.2);
        for (const span of spans) {
            const k = Number(span.dataset.depth ?? 1);
            const dx = fine.matches ? pointerX * k * -10 : 0;
            const dy = depth * k * 70 + (fine.matches ? pointerY * k * -6 : 0);
            span.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
        }
    }
    if (!stageOn || y < trackTop - viewport || y > trackTop + trackHeight) return;
    const p = clamp((y - trackTop) / Math.max(1, trackHeight - viewport), 0, 1);
    const index = Math.min(shots.length - 1, Math.floor(p * shots.length));
    if (index !== stepIndex) setStep(index);
    const lensValue = `translate3d(0, ${(-p * 46).toFixed(1)}px, 0)`;
    if (lens && lensValue !== lastLens) {
        lastLens = lensValue;
        lens.style.transform = lensValue;
    }
    const mobValue = `translate3d(0, ${(p * 36).toFixed(1)}px, 0)`;
    if (mob && mobValue !== lastMob) {
        lastMob = mobValue;
        mob.style.transform = mobValue;
    }
};

const request = () => {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(frame);
};

let preloaded = false;
const preloadStage = () => {
    if (preloaded) return;
    preloaded = true;
    for (const image of stageImages) {
        image.loading = "eager";
        image.decode().catch(() => undefined);
    }
};

const syncStage = () => {
    stageOn = wide.matches && !reduce.matches;
    work?.classList.toggle("stage-on", stageOn);
    if (!stageOn) {
        for (const span of spans) span.style.transform = "";
        if (lens) lens.style.transform = "";
        if (mob) mob.style.transform = "";
        lastLens = "";
        lastMob = "";
        setStep(0);
    }
    measure();
    request();
};

if (track && "IntersectionObserver" in window) {
    const nearWork = new IntersectionObserver((entries) => {
        if (stageOn && entries.some((entry) => entry.isIntersecting)) {
            preloadStage();
            nearWork.disconnect();
        }
    }, { rootMargin: "30% 0px" });
    nearWork.observe(track);
    signal.addEventListener("abort", () => nearWork.disconnect());
    wide.addEventListener("change", () => {
        if (stageOn && !preloaded) nearWork.observe(track);
    }, { signal });
}

for (const button of stepButtons) {
    button.addEventListener("click", () => {
        const index = Number(button.dataset.step);
        const target = trackTop + (trackHeight - viewport) * ((index + 0.5) / shots.length);
        scrollTo({ top: target, behavior: reduce.matches ? "auto" : "smooth" });
    }, { signal });
}

wide.addEventListener("change", syncStage, { signal });
reduce.addEventListener("change", syncStage, { signal });
addEventListener("scroll", request, { passive: true, signal });
addEventListener("resize", () => {
    measure();
    request();
}, { passive: true, signal });
addEventListener("pointermove", (event) => {
    if (!fine.matches || reduce.matches || scrollY > viewport) return;
    pointerX = (event.clientX / innerWidth - 0.5) * 2;
    pointerY = (event.clientY / innerHeight - 0.5) * 2;
    request();
}, { passive: true, signal });

if ("ResizeObserver" in window) {
    const resizeObserver = new ResizeObserver(() => {
        measure();
        request();
    });
    resizeObserver.observe(document.body);
    signal.addEventListener("abort", () => resizeObserver.disconnect());
}

addEventListener("pageswap", (event) => {
    if (!event.viewTransition) return;
    for (const element of all<HTMLElement>("[data-vt]")) {
        const box = element.getBoundingClientRect();
        if (box.bottom < 0 || box.top > innerHeight || getComputedStyle(element).visibility === "hidden") {
            element.style.viewTransitionName = "none";
        }
    }
}, { signal });

syncStage();
