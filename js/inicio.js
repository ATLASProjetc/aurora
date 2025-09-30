// Seleciona elementos
const menuToggle = document.getElementById("menuToggle");
const sidebar = document.getElementById("sidebar");
const overlay = document.getElementById("overlay");

// Abrir/fechar sidebar
menuToggle.addEventListener("click", () => {
  sidebar.classList.toggle("show");
  overlay.style.display = sidebar.classList.contains("show") ? "block" : "none";
});

// Fechar sidebar clicando no overlay
overlay.addEventListener("click", () => {
  sidebar.classList.remove("show");
  overlay.style.display = "none";
});
