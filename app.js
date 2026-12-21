const year = new Date().getFullYear();
document.getElementById("year").textContent = year;

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function () {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        themeBtn.textContent = "Light Mode";
    } else {
        themeBtn.textContent = "Dark Mode";
    }
});

const projectSearch = document.getElementById("projectSearch");
const projects = document.querySelectorAll("#projectList li");

projectSearch.addEventListener("input", function () {
    const text = projectSearch.value.toLowerCase();

    projects.forEach(function (project) {
        if (project.textContent.toLowerCase().includes(text)) {
            project.style.display = "block";
        } else {
            project.style.display = "none";
        }
    });
});

const topBtn = document.getElementById("topBtn");

topBtn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
});