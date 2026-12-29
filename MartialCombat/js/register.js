/* REGISTER.JS */

const form = document.querySelector("#register-form");

if (form) {

    const program = form.querySelector("#program");
    const program2 = form.querySelector("#program2");

    // Check that the second program suits the chosen plan
    function checkPrograms() {
        const plan = new FormData(form).get("membership");
        let message = "";

        if (plan === "Advanced" && program2.value === "") {
            message = "The Advanced plan needs a second program.";
        } else if (plan === "Advanced" && program2.value === program.value) {
            message = "Choose two different programs.";
        } else if (plan && plan !== "Advanced" && program2.value !== "") {
            message = "Only the Advanced plan has a second program. Select None.";
        }

        program2.setCustomValidity(message);
    }

    form.addEventListener("change", checkPrograms);
    checkPrograms();

    form.addEventListener("submit", function (event) {

        event.preventDefault();

        // The browser has already checked the fields before this runs
        const details = new URLSearchParams(new FormData(form));

        // Redirect to payment page
        window.location.href = "payment.html?" + details.toString();

    });

}