document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("loginForm");
  const emailInput = document.getElementById("email");
  const passwordInput = document.getElementById("password");
  const result = document.getElementById("loginResult");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    result.textContent = "";
    result.style.color = "";

    const email = emailInput.value.trim();
    const senha = passwordInput.value.trim();

    if (!email || !senha) {
      result.style.color = "red";
      result.textContent = "⚠️ Preencha todos os campos!";
      return;
    }

    try {
      const resposta = await fetch("/usuarios/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, senha }),
      });

      const data = await resposta.json();

      if (resposta.ok) {
        result.style.color = "green";
        result.textContent = "✅ " + data.mensagem;

        // Redireciona para a tela informativa
        setTimeout(() => {
          window.location.href = "/telainformativa";
        }, 1500);
      } else {
        result.style.color = "red";
        result.textContent = "❌ " + (data.erro || "E-mail ou senha incorretos!");
      }
    } catch (error) {
      console.error("Erro ao fazer login:", error);
      result.style.color = "red";
      result.textContent = "⚠️ Erro ao conectar com o servidor.";
    }
  });
});
