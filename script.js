/*Mobile nav*/
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function() {

    navLinks.classList.toggle("active");

    if (navLinks.classList.contains("active")) {
        menuToggle.textContent = "✕";
    } else {
        menuToggle.textContent = "☰";
    }
});



/*THe mobile closure after click*/
document.querySelectorAll(".nav-links a").forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.classList.remove("active");
        menuToggle.textContent = "☰";

    });
});



/*Appointment-Janji temu*/
const appointmentForm = document.getElementById("appointmentForm");

const popupOverlay = document.getElementById("popupOverlay");

const popupMessage = document.getElementById("popupMessage");

const closePopup = document.getElementById("closePopup");



/*Prevent due dates*/
const dateInput = document.getElementById("date");

const today = new Date();

const localToday =
    today.getFullYear() + "-" +
    String(today.getMonth() + 1).padStart(2, "0") + "-" +
    String(today.getDate()).padStart(2, "0");

dateInput.min = localToday;


/*Form submit*/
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

    dateInput.min = localToday;

});



/*Close popup*/
closePopup.addEventListener("click", function() {

    popupOverlay.classList.remove("show");

});
/*Close popup when clicking outside the box*/
popupOverlay.addEventListener("click", function(event) {

    if (event.target === popupOverlay) {
        popupOverlay.classList.remove("show");
    }

});
/*Escape key close popup*/
document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        popupOverlay.classList.remove("show");
    }

});
