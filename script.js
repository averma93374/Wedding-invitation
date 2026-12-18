
/* =========================================
   AJAY & SRISHTI - WEDDING WEBSITE
   COUNTDOWN + THEME SUPPORT
   ========================================= */

(function () {
    "use strict";

    // Four wedding themes
    const themes = [
        "sage",
        "rose",
        "blue",
        "terracotta"
    ];

    // Check the theme already selected for this visit
    const currentTheme = document.documentElement.getAttribute("data-theme");

    if (!themes.includes(currentTheme)) {
        document.documentElement.setAttribute("data-theme", "sage");
    }

    // Wedding date: 10 February 2027
    // Midnight Indian Standard Time (UTC +05:30)
    const weddingDate = new Date("2027-02-10T00:00:00+05:30").getTime();

    function updateCountdown() {

        const now = Date.now();
        const distance = weddingDate - now;

        const daysElement = document.getElementById("days");
        const hoursElement = document.getElementById("hours");
        const minutesElement = document.getElementById("minutes");
        const secondsElement = document.getElementById("seconds");

        if (!daysElement || !hoursElement ||
            !minutesElement || !secondsElement) {
            return;
        }

        if (distance <= 0) {
            daysElement.textContent = "000";
            hoursElement.textContent = "00";
            minutesElement.textContent = "00";
            secondsElement.textContent = "00";
            return;
        }

        const days = Math.floor(
            distance / (1000 * 60 * 60 * 24)
        );

        const hours = Math.floor(
            (distance % (1000 * 60 * 60 * 24)) /
            (1000 * 60 * 60)
        );

        const minutes = Math.floor(
            (distance % (1000 * 60 * 60)) /
            (1000 * 60)
        );

        const seconds = Math.floor(
            (distance % (1000 * 60)) / 1000
        );

        daysElement.textContent = String(days).padStart(3, "0");
        hoursElement.textContent = String(hours).padStart(2, "0");
        minutesElement.textContent = String(minutes).padStart(2, "0");
        secondsElement.textContent = String(seconds).padStart(2, "0");
    }

    // Start countdown immediately
    updateCountdown();

    // Refresh every second
    setInterval(updateCountdown, 1000);

    // Smooth scrolling for navigation
    document.querySelectorAll('a[href^="#"]').forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetId = this.getAttribute("href");

            if (!targetId || targetId === "#") {
                return;
            }

            const target = document.querySelector(targetId);

            if (target) {
                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }

        });

    });

})();
