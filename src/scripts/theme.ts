const root = document.documentElement;

function syncControls() {
    const light = root.dataset.theme === "light";
    document.querySelector<HTMLButtonElement>("[data-theme-toggle]")?.setAttribute("aria-pressed", String(light));
    document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')?.setAttribute("content", light ? "#f6f4ee" : "#090d0b");
}

const toggle = document.querySelector<HTMLButtonElement>("[data-theme-toggle]");
if (toggle) {
    syncControls();
    toggle.hidden = false;
    toggle.addEventListener("click", () => {
        const theme = root.dataset.theme === "light" ? "dark" : "light";
        root.dataset.theme = theme;
        try {
            localStorage.setItem("mgalvan-theme", theme);
        } catch {
            // Storage can be disabled. The current page still switches theme.
        }
        syncControls();
    });
}

// A restored page can predate the theme choice made on the next page.
window.addEventListener("pageshow", (event) => {
    if (!event.persisted) return;
    try {
        root.dataset.theme = localStorage.getItem("mgalvan-theme") === "light" ? "light" : "dark";
    } catch {
        // Keep the previous page's theme when storage is disabled.
    }
    syncControls();
});

export {};
