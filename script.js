/*Mobile nav*/
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function() {

        navLinks.classList.toggle("active");

        if (navLinks.classList.contains("active")) {
            menuToggle.textContent = "✕";
        } else {
            menuToggle.textContent = "☰";
        }
    });

}



/*THe mobile closure after click*/
document.querySelectorAll(".nav-links a").forEach(function(link) {

    link.addEventListener("click", function() {

        if (navLinks) {
            navLinks.classList.remove("active");
        }

        if (menuToggle) {
            menuToggle.textContent = "☰";
        }

    });
});



/*Appointment-Janjitemu*/
const appointmentForm = document.getElementById("appointmentForm");

const popupOverlay = document.getElementById("popupOverlay");

const popupMessage = document.getElementById("popupMessage");

const closePopup = document.getElementById("closePopup");



/*Prevent due dates*/
const dateInput = document.getElementById("date");

if (dateInput) {

    const today = new Date();

    const localToday =
        today.getFullYear() + "-" +
        String(today.getMonth() + 1).padStart(2, "0") + "-" +
        String(today.getDate()).padStart(2, "0");

    dateInput.min = localToday;

}



/*Form submit*/
if (appointmentForm && popupOverlay && popupMessage && dateInput) {

    appointmentForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("fullName").value;

        const service = document.getElementById("service").value;

        const date = document.getElementById("date").value;

        const time = document.getElementById("time").value;

        popupMessage.textContent =
            "Thank you, " + name +
            "! Your demo appointment request for " +
            service + " on " + date +
            " at " + time +
            " has been prepared. This is only a front-end demonstration; no appointment has actually been booked.";

        popupOverlay.classList.add("show");

        appointmentForm.reset();

        const today = new Date();

        const localToday =
            today.getFullYear() + "-" +
            String(today.getMonth() + 1).padStart(2, "0") + "-" +
            String(today.getDate()).padStart(2, "0");

        dateInput.min = localToday;

    });

}



/*Close popup*/
if (closePopup && popupOverlay) {

    closePopup.addEventListener("click", function() {

        popupOverlay.classList.remove("show");

    });

}

/*Close popup when clicking outside the box*/
if (popupOverlay) {

    popupOverlay.addEventListener("click", function(event) {

        if (event.target === popupOverlay) {
            popupOverlay.classList.remove("show");
        }

    });

}

/*Escape key close popup*/
document.addEventListener("keydown", function(event) {

    if (event.key === "Escape" && popupOverlay) {
        popupOverlay.classList.remove("show");
    }

});





/*Login page*/
const loginForm = document.getElementById("loginForm");

const loginPassword = document.getElementById("loginPassword");

const togglePassword = document.getElementById("togglePassword");

const loginMessage = document.getElementById("loginMessage");


/*Show or hide password*/
if (togglePassword && loginPassword) {

    togglePassword.addEventListener("click", function() {

        if (loginPassword.type === "password") {

            loginPassword.type = "text";

            togglePassword.textContent = "Hide";

        } else {

            loginPassword.type = "password";

            togglePassword.textContent = "Show";

        }

    });

}


/*Login form demo*/
if (loginForm) {

    loginForm.addEventListener("submit", function(event) {

        event.preventDefault();
    });

}



/*Forgot password demo*/
const forgotPassword = document.getElementById("forgotPassword");

if (forgotPassword) {

    forgotPassword.addEventListener("click", function(event) {

        event.preventDefault();
    });

}
