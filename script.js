
// ==================================
// CHRIS ANGCO - PERSONAL PORTFOLIO
// JavaScript Functionality
// ==================================

// Get the menu button and navigation links
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

// Mobile Navigation Menu
menuToggle.addEventListener("click", function () {

    // Show or hide the navigation links
    navLinks.classList.toggle("active");

    // Update accessibility state
    const isOpen = navLinks.classList.contains("active");
    menuToggle.setAttribute("aria-expanded", isOpen);

    // Change menu icon
    menuToggle.textContent = isOpen ? "✕" : "☰";

});

// Close menu after clicking a navigation link
const navigationItems = document.querySelectorAll(".nav-links a");

navigationItems.forEach(function (item) {

    item.addEventListener("click", function () {

        navLinks.classList.remove("active");

        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");

    });

});
