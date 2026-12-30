
document.addEventListener("DOMContentLoaded", function () {

    // Read registration details from URL
    const params = new URLSearchParams(window.location.search);

    const fullname = params.get("fullname") || "";
    const phone = params.get("phone") || "";
    const program = params.get("program") || "";
    const program2 = params.get("program2") || "";
    const registrationType = params.get("registrationType") || "";
    const experience = params.get("experience") || "";
    const membership = params.get("membership") || "";

    // Display registration information
    document.getElementById("fullname").textContent = fullname;
    document.getElementById("phone").textContent = phone;

    document.getElementById("program").textContent =
        program2 ? program + " and " + program2 : program;

    document.getElementById("registrationType").textContent = registrationType;
    document.getElementById("experience").textContent = experience;
    document.getElementById("membership").textContent = membership;

    // Membership prices
    const prices = {
        "Basic": 45,
        "Intermediate": 60,
        "Advanced": 75,
        "Elite": 100,
        "Junior": 45
    };

    const fee = prices[membership] ?? 0;

    // Display payment amount
    document.getElementById("membership-fee").textContent =
        "RM " + fee.toFixed(2);

    document.getElementById("total").textContent =
        "RM " + fee.toFixed(2);

    // Confirm payment
    document.getElementById("confirm-payment").addEventListener("click", function () {

        const selectedPayment = document.querySelector(
            'input[name="paymentMethod"]:checked'
        );

        const message = document.getElementById("payment-message");

        if (!selectedPayment) {
            message.textContent = "Please select a payment method.";
            return;
        }

        // Save all registration and payment information
        const paymentDetails = {
            fullname: fullname,
            phone: phone,
            program: program,
            program2: program2,
            registrationType: registrationType,
            experience: experience,
            membership: membership,
            membershipFee: fee,
            paymentMethod: selectedPayment.value,
            total: fee,
            paymentStatus: "Demo Payment Confirmed"
        };

        // Store information for confirmation page
        sessionStorage.setItem(
            "paymentDetails",
            JSON.stringify(paymentDetails)
        );

        // Open confirmation page
        window.location.href = "confirmation.html";
    });

});
