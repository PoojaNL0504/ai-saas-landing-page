// Mobile menu toggle (works after navbar loads)

document.addEventListener("click", (e) => {

    if (e.target.closest("#menu-toggle")) {
        const navbar = document.querySelector(".navbar");
        navbar.classList.toggle("active");
    }

});