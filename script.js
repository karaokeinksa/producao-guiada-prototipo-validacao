const title = document.querySelector("#screen-title");
const navButtons = document.querySelectorAll("[data-screen]");
const screens = document.querySelectorAll(".screen");
const timelineButtons = document.querySelectorAll(".timeline button");
const toast = document.querySelector("#toast");

const titles = {
  inicio: "Início",
  nova: "Nova produção",
  central: "Central da produção",
  compras: "Lista de compras",
  ordem: "Ordem de produção",
  historico: "Histórico",
};

const stepByScreen = {
  inicio: 0,
  nova: 0,
  central: 1,
  compras: 3,
  ordem: 4,
  historico: 6,
};

function showScreen(id) {
  screens.forEach((screen) => screen.classList.toggle("active", screen.id === id));
  document.querySelectorAll(".main-nav button").forEach((button) => button.classList.toggle("active", button.dataset.screen === id));
  title.textContent = titles[id] || "Produção Guiada";
  const current = stepByScreen[id] ?? 0;
  timelineButtons.forEach((button, index) => {
    button.classList.toggle("done", index < current);
    button.classList.toggle("current", index === current);
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

navButtons.forEach((button) => {
  button.addEventListener("click", () => showScreen(button.dataset.screen));
});

document.querySelectorAll(".add-product").forEach((button) => {
  button.addEventListener("click", () => {
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 1600);
  });
});

timelineButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const step = Number(button.dataset.step);
    const screen = step <= 0 ? "nova" : step === 3 ? "compras" : step === 4 ? "ordem" : step >= 6 ? "historico" : "central";
    showScreen(screen);
  });
});
