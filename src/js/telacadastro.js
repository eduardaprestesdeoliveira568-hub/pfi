document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("signup");

  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const phoneInput = document.getElementById("phone");
  const passwordInput = document.getElementById("password");
  const confirmInput = document.getElementById("confirm");

  const nameError = document.getElementById("nameError");
  const emailError = document.getElementById("emailError");
  const phoneError = document.getElementById("phoneError");
  const pwdError = document.getElementById("pwdError");
  const confirmError = document.getElementById("confirmError");
  const formResult = document.getElementById("formResult");

  // === Função para alternar visibilidade da senha ===
  function togglePassword(input, btn) {
    btn.addEventListener("click", () => {
      const isPassword = input.type === "password";
      input.type = isPassword ? "text" : "password";
      btn.textContent = isPassword ? "🙈" : "👁️";
    });
  }

  togglePassword(passwordInput, document.getElementById("togglePwd1"));
  togglePassword(confirmInput, document.getElementById("togglePwd2"));

  // === Validação e envio do formulário ===
  form.addEventListener("submit", async (e) => {
    e.preventDefault(); // impede o envio automático
    let valid = true;

    // Limpa mensagens antigas
    [nameError, emailError, phoneError, pwdError, confirmError].forEach(
      (el) => (el.textContent = "")
    );
    formResult.textContent = "";

    // === Validação ===
    if (nameInput.value.trim().length < 3) {
      nameError.textContent = "Digite um nome válido (mínimo 3 letras).";
      valid = false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailInput.value.trim())) {
      emailError.textContent = "E-mail inválido.";
      valid = false;
    }

    const phoneRegex = /^\(?\d{2}\)?\s?\d{4,5}-?\d{4}$/;
    if (phoneInput.value.trim() && !phoneRegex.test(phoneInput.value.trim())) {
      phoneError.textContent = "Telefone inválido. Use (99) 99999-9999.";
      valid = false;
    }

    if (passwordInput.value.length < 6) {
      pwdError.textContent = "A senha deve ter no mínimo 6 caracteres.";
      valid = false;
    }

    if (passwordInput.value !== confirmInput.value) {
      confirmError.textContent = "As senhas não coincidem.";
      valid = false;
    }

    // === Se estiver tudo válido, envia para o servidor ===
    if (valid) {
      const novoUsuario = {
        nome: nameInput.value.trim(),
        telefone: phoneInput.value.trim(),
        email: emailInput.value.trim(),
        senha: passwordInput.value.trim(),
      };

      try {
        const resposta = await fetch("/usuarios", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(novoUsuario),
        });

        const data = await resposta.json();

        if (resposta.ok) {
          formResult.style.color = "green";
          formResult.textContent = "✅ " + data.mensagem;

          setTimeout(() => {
            window.location.href = "/telainformativa.html";
          }, 1000);

          
          form.reset();
        } else {
          formResult.style.color = "red";
          formResult.textContent = "❌ " + (data.erro || "Erro ao cadastrar usuário.");
        }
      } catch (error) {
        console.error("Erro na requisição:", error);
        formResult.style.color = "red";
        formResult.textContent = "⚠️ Erro ao conectar com o servidor.";
      }
    } else {
      formResult.style.color = "red";
      formResult.textContent = "⚠️ Corrija os erros acima antes de continuar.";
    }
  });
});
