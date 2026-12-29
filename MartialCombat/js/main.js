/* MAIN.JS - RUNS ON EVERY PAGE */

/* ---- TOPIC 12: TOGGLE MENU ---- */

const toggleButton = document.querySelector("#menu-toggle");
const nav = document.querySelector("#main-nav");

if (toggleButton && nav) {

    toggleButton.addEventListener("click", function () {

        // Show or hide the menu; isOpen is true when it is now showing
        const isOpen = nav.classList.toggle("open");

        // Update the icon and the accessible state
        toggleButton.textContent = isOpen ? "✕" : "☰";
        toggleButton.setAttribute("aria-expanded", String(isOpen));
        toggleButton.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

    });

}