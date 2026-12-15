const header = document.querySelector(".main-header");

window.addEventListener("scroll", () => {
    header.classList.toggle("scrolled", window.scrollY > 10);
})