const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.textContent = isOpen ? "✕" : "☰";
  });
}

const yearElement = document.querySelector("#year");
if (yearElement) yearElement.textContent = new Date().getFullYear();

const dateElement = document.querySelector("#today-date");
if (dateElement) {
  dateElement.textContent = new Intl.DateTimeFormat("en", {
    weekday: "short", day: "numeric", month: "short", year: "numeric"
  }).format(new Date());
}
