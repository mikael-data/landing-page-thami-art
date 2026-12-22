// MENU MOBILE
const menuToggle = document.querySelector("#menu-toggle");
const navLinks = document.querySelector("#nav-links");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
  const menuAberto = navLinks.classList.contains("active");
  menuToggle.setAttribute("aria-expanded", menuAberto);
  menuToggle.setAttribute("aria-label", menuAberto ? "Fechar menu" : "Abrir menu");
});

// FECHAR MENU AO CLICAR EM UM LINK
const links = document.querySelectorAll(".nav-links a");

links.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Abrir menu");
  });
});

// BOTÃO DE COMPRA PELO WHATSAPP
const buyButton = document.querySelector("#buy-button");

buyButton.addEventListener("click", () => {
  // Substitua pelo número com código do país e DDD, somente números.
  // Exemplo de formato: 55 + DDD + número.
  const telefone = "559981584333";

  const mensagem = "Olá! Tenho interesse no kit de colorir por R$ 99,90. Gostaria de saber como fazer meu pedido.";
  const link = `https://wa.me/${telefone}?text=${encodeURIComponent(mensagem)}`;
  window.open(link, "_self");
});
