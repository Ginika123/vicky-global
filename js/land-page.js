const menuToggle = document.getElementById("menu-toggle");
const navLink = document.querySelector(".nav-link");

menuToggle.addEventListener("click", function () {
    navLink.classList.toggle("show");
});