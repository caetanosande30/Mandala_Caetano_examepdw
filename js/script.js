// ---------- 1. Modo escuro: muda a cor do site inteiro (evento click) ----------
const botaoCor = document.getElementById("botaoCor");

// Se o modo escuro foi escolhido antes, aplica-o ao abrir a página
if (localStorage.getItem("tema") === "escuro") {
  document.body.className = "escuro";
}

if (botaoCor) {
  botaoCor.addEventListener("click", function () {
    if (document.body.className === "escuro") {
      document.body.className = "";
      localStorage.setItem("tema", "claro");
    } else {
      document.body.className = "escuro";
      localStorage.setItem("tema", "escuro");
    }
  });
}


// ---------- 3. Funcionalidade do cenário: calcular a mensalidade (evento click) ----------
const botaoCalcular = document.getElementById("botaoCalcular");

if (botaoCalcular) {
  botaoCalcular.addEventListener("click", function () {
    const meses = Number(document.getElementById("meses").value);
    const resultado = document.getElementById("resultado");

    let plano = "";
    let precoMes = 0;

    if (meses < 1) {
      resultado.textContent = "Escreve um número de meses válido.";
      resultado.style.color = "red";
    } else {
      if (meses < 3) {
        plano = "Mensal";
        precoMes = 1000;
      } else if (meses < 12) {
        plano = "Trimestral";
        precoMes = 900;
      } else {
        plano = "Anual";
        precoMes = 800;
      }

      resultado.textContent = "Plano " + plano + ": " + precoMes + " MT por mês. Total: " + (meses * precoMes) + " MT";
      resultado.style.color = "green";
    }
  });
}

// ---------- 4. Validação do formulário (evento submit) ----------
const formulario = document.getElementById("formulario");

if (formulario) {
  formulario.addEventListener("submit", function (evento) {
    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const telefone = document.getElementById("telefone").value.trim();
    const mensagem = document.getElementById("mensagem").value.trim();
    const erros = document.getElementById("erros");

    let erro = "";

    if (nome === "") {
      erro = "Escreve o teu nome.";
    } else if (email === "") {
      erro = "Escreve o teu email.";
    } else if (email.indexOf("@") === -1 || email.indexOf(".") === -1) {
      erro = "Email inválido. Usa o formato exemplo@email.com.";
    } else if (telefone === "") {
      erro = "Escreve o teu telefone.";
    } else if (telefone.length !== 9 || isNaN(Number(telefone))) {
      erro = "O telefone deve ter 9 dígitos (só números).";
    } else if (mensagem === "") {
      erro = "Escreve a tua mensagem.";
    }

    if (erro !== "") {
      // Só bloqueia o envio quando há erros
      evento.preventDefault();
      erros.textContent = erro;
      erros.style.color = "red";
    } else {
      alert("Mensagem enviada com sucesso, " + nome + "!");
    }
  });
}
