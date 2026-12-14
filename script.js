// MOBILE MENU

const menuToggle =
    document.getElementById("menuToggle");

const navLinks =
    document.getElementById("navLinks");

menuToggle.addEventListener("click", function() {

    navLinks.classList.toggle("active");

    const open =
        navLinks.classList.contains("active");

    menuToggle.setAttribute(
        "aria-expanded",
        open
    );

});


// CLOSE MENU AFTER CLICKING LINK

document.querySelectorAll(".nav-links a")
    .forEach(function(link) {

        link.addEventListener("click", function() {

            navLinks.classList.remove("active");

            menuToggle.setAttribute(
                "aria-expanded",
                "false"
            );

        });

    });


// ===== DARK / LIGHT MODE =====

const themeToggle = document.getElementById("themeToggle");

// Load previously saved theme
const savedTheme = localStorage.getItem("prodesk-theme");

// Apply saved theme when the website opens
if (savedTheme === "light") {
    document.body.classList.add("light");
} else {
    document.body.classList.remove("light");
}

// Change and save theme when button is clicked
if (themeToggle) {
    themeToggle.addEventListener("click", function () {

        document.body.classList.toggle("light");

        // Save the selected theme
        if (document.body.classList.contains("light")) {
            localStorage.setItem("prodesk-theme", "light");
        } else {
            localStorage.setItem("prodesk-theme", "dark");
        }

    });
}

