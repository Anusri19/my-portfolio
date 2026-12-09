// Dark Mode

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function() {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        themeBtn.textContent = "☀️";
    } else {
        themeBtn.textContent = "🌙";
    }

});


// Smooth Navigation

const links = document.querySelectorAll(".links a");

links.forEach(function(link) {

    link.addEventListener("click", function() {

        const section = document.querySelector(
            link.getAttribute("href")
        );

        section.scrollIntoView({
            behavior: "smooth"
        });

    });

});


// Current Year

document.getElementById("year").textContent =
    new Date().getFullYear();


// Console Message

console.log("Welcome to Anusri Portfolio!");
