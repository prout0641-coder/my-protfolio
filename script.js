// Show a message when the page loads

window.addEventListener("load", function () {
    console.log("Portfolio website loaded successfully!");
});


// Close mobile navbar after clicking a link

const navLinks = document.querySelectorAll(".nav-link");
const navbarCollapse = document.querySelector(".navbar-collapse");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        if (navbarCollapse.classList.contains("show")) {

            new bootstrap.Collapse(navbarCollapse).hide();

        }

    });

});