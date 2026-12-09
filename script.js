// Menu mobile
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

menuBtn.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(isOpen));
  menuBtn.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => nav.classList.remove("open"));
});

// Formulário de contato: monta a mensagem e abre o WhatsApp
const form = document.getElementById("formContato");
const note = document.getElementById("formNote");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const nome = document.getElementById("nome").value.trim();
  const area = document.getElementById("area").value;
  const mensagem = document.getElementById("mensagem").value.trim();

  if (!nome || !area || !mensagem) {
    note.textContent = "Preencha nome, assunto e um resumo do caso para continuar.";
    return;
  }

  const texto = `Olá! Meu nome é ${nome}. Meu caso é sobre ${area}. Resumo: ${mensagem}`;
  const url = `https://wa.me/5511999999999?text=${encodeURIComponent(texto)}`;

  note.textContent = "Abrindo o WhatsApp para falar com o advogado…";
  window.open(url, "_blank", "noopener");
});
