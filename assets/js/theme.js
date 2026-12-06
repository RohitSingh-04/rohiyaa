(function () {
    const DARK_QUERY = "(prefers-color-scheme: dark)";
    const mediaQuery = window.matchMedia ? window.matchMedia(DARK_QUERY) : null;

    function getSystemTheme() {
        return mediaQuery && mediaQuery.matches ? "dark" : "light";
    }

    function updateMetaThemeColor(theme) {
        const meta = document.querySelector('meta[name="theme-color"]');
        if (meta) {
            meta.setAttribute("content", theme === "dark" ? "#09090b" : "#fafafa");
        }
    }

    function updateToggleUI(theme, isManualOverride) {
        const btn = document.getElementById("theme-toggle");
        if (!btn) return;
        const nextTheme = theme === "dark" ? "light" : "dark";
        const sourceNote = isManualOverride ? "manual" : "system";
        btn.setAttribute("data-mode", theme);
        btn.setAttribute(
            "aria-label",
            `Current theme: ${theme} (${sourceNote}). Switch to ${nextTheme} mode.`
        );
        btn.setAttribute(
            "title",
            `Theme: ${theme} (${sourceNote}) — click to switch to ${nextTheme}`
        );
        const label = btn.querySelector(".theme-toggle-label");
        if (label) {
            label.textContent = theme === "dark" ? "Dark" : "Light";
        }
    }

    function applyTheme(theme, isManualOverride = false) {
        document.documentElement.setAttribute("data-theme", theme);
        document.documentElement.style.colorScheme = theme;
        updateMetaThemeColor(theme);
        updateToggleUI(theme, isManualOverride);
    }

    // Apply immediately before first paint to match OS/browser preference.
    applyTheme(getSystemTheme(), false);

    if (mediaQuery) {
        const handleSystemChange = (event) => {
            applyTheme(event.matches ? "dark" : "light", false);
        };
        if (typeof mediaQuery.addEventListener === "function") {
            mediaQuery.addEventListener("change", handleSystemChange);
        } else if (typeof mediaQuery.addListener === "function") {
            mediaQuery.addListener(handleSystemChange);
        }
    }

    document.addEventListener("DOMContentLoaded", () => {
        const current = document.documentElement.getAttribute("data-theme") || getSystemTheme();
        updateMetaThemeColor(current);
        updateToggleUI(current, false);

        const btn = document.getElementById("theme-toggle");
        if (btn) {
            btn.addEventListener("click", () => {
                const active = document.documentElement.getAttribute("data-theme") || getSystemTheme();
                const next = active === "dark" ? "light" : "dark";
                applyTheme(next, true);
            });
        }
    });
})();
