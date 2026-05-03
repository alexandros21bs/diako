const header = document.querySelector("[data-header]");
const newsletter = document.querySelector(".newsletter");

const updateHeader = () => {
  header.classList.toggle("is-scrolled", window.scrollY > 24);
};

updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });

newsletter.addEventListener("submit", (event) => {
  event.preventDefault();
  const button = newsletter.querySelector("button");
  const originalText = button.textContent;

  button.textContent = "Ευχαριστούμε";
  newsletter.reset();

  window.setTimeout(() => {
    button.textContent = originalText;
  }, 1800);
});