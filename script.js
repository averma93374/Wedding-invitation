
/* =========================================
   ROYAL WEDDING - AUTOMATIC THEME ROTATION
   One theme per new visit
   ========================================= */

(function () {
    const themes = [
        "sage",
        "rose",
        "blue",
        "terracotta"
    ];

    const sessionKey = "wedding_current_theme";
    const lastThemeKey = "wedding_last_theme";

    try {
        // Keep the same theme during the current visit
        let selectedTheme = sessionStorage.getItem(sessionKey);

        // Select a new theme only when starting a new visit
        if (!selectedTheme) {
            const lastTheme = localStorage.getItem(lastThemeKey);

            // Avoid showing the same theme on consecutive visits
            let availableThemes = themes.filter(
                theme => theme !== lastTheme
            );

            if (availableThemes.length === 0) {
                availableThemes = themes;
            }

            selectedTheme = availableThemes[
                Math.floor(Math.random() * availableThemes.length)
            ];

            // Save the selected theme for this visit
            sessionStorage.setItem(sessionKey, selectedTheme);

            // Remember the theme for the next visit
            localStorage.setItem(lastThemeKey, selectedTheme);
        }

        // Apply the selected theme to the website
        document.documentElement.setAttribute(
            "data-theme",
            selectedTheme
        );

    } catch (error) {
        // Fallback if browser storage is unavailable
        const randomTheme = themes[
            Math.floor(Math.random() * themes.length)
        ];

        document.documentElement.setAttribute(
            "data-theme",
            randomTheme
        );
    }
})();
