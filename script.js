
const themeBtn = document.getElementById("themeBtn");

// Load saved theme
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark");
}

// Update button
function updateButton() {

    if (document.body.classList.contains("dark")) {
        themeBtn.innerHTML = "☀️";
        themeBtn.title = "Switch to Light Mode";
    } else {
        themeBtn.innerHTML = "🌙";
        themeBtn.title = "Switch to Dark Mode";
    }

}

updateButton();

// Toggle Theme
themeBtn.addEventListener("click", function () {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        localStorage.setItem("theme", "dark");
    } else {
        localStorage.setItem("theme", "light");
    }

    updateButton();

});
