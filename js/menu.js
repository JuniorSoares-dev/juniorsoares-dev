const botaoMenu = document.querySelector(".menu-hamburger");
const menuNavegacao = document.querySelector(".menu-navegacao");
const menuOverlay = document.querySelector(".menu-overlay");

botaoMenu.addEventListener("click", () => {
  const menuAberto = menuNavegacao.classList.toggle("aberto");

  botaoMenu.setAttribute("aria-expanded", menuAberto);
  botaoMenu.setAttribute(
    "aria-label",
    menuAberto ? "Fechar menu" : "Abrir menu",
  );

  botaoMenu.classList.toggle("ativo");
  menuOverlay.classList.toggle("ativo");
});

const linksMenu = menuNavegacao.querySelectorAll("a");

linksMenu.forEach((link) => {
  link.addEventListener("click", () => {
    menuNavegacao.classList.remove("aberto");
    menuOverlay.classList.remove("ativo");

    botaoMenu.setAttribute("aria-expanded", "false");
    botaoMenu.setAttribute("aria-label", "Abrir menu");
  });
});

function fecharMenu() {
  menuNavegacao.classList.remove("aberto");
  botaoMenu.setAttribute("aria-expanded", "false");
  botaoMenu.setAttribute("aria-label", "Abrir menu");
  botaoMenu.classList.remove("ativo");
  menuOverlay.classList.remove("ativo");
}

// Fechar com Escape
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    fecharMenu();
  }
});

// Fechar ao clicar fora
document.addEventListener("click", (event) => {
  const clicouNoMenu = menuNavegacao.contains(event.target);
  const clicouNoBotao = botaoMenu.contains(event.target);

  if (!clicouNoMenu && !clicouNoBotao) {
    fecharMenu();
  }
});
