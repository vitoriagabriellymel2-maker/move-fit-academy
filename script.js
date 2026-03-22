const botao = document.querySelector("#btnComeceAgora");
const planos = document.querySelector("#planos");

botao.addEventListener("click", () => {
  planos.scrollIntoView({
    behavior: "smooth"
  });
});

const form = document.querySelector("#formContato");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const nome = document.querySelector("#nome").value.trim();
  const email = document.querySelector("#email").value.trim();
  const telefone = document.querySelector("#telefone").value.trim();

  if (nome === "" || email === "" || telefone === "") {
    alert("Preencha todos os campos!");
    return;
  }

  alert("Mensagem enviada com sucesso!");
  form.reset();
});