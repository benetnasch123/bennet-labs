/**
 * main.js — Comportamentos gerais do site.
 * - Ano dinâmico no rodapé
 * - Formulário de contato (validação + envio via WhatsApp)
 * - Botão "Ver detalhes" dos projetos
 */
(function () {
  "use strict";

  var WHATSAPP = "5500000000000"; // Substitua pelo número real (DDI + DDD + número)

  /* ---------- Ano dinâmico ---------- */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  /* ---------- Formulário de contato ---------- */
  var form = document.querySelector("[data-contact-form]");
  if (form) {
    var feedback = form.querySelector("[data-feedback]");

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var data = new FormData(form);
      var name = String(data.get("nome") || "").trim();
      var email = String(data.get("email") || "").trim();
      var message = String(data.get("mensagem") || "").trim();

      if (name.length < 2 || !/^\S+@\S+\.\S+$/.test(email) || message.length < 10) {
        feedback.textContent = "Preencha nome, um e-mail válido e uma mensagem com pelo menos 10 caracteres.";
        feedback.style.color = "#fca5a5";
        return;
      }

      var text =
        "Olá, Bennet Labs!%0A%0ANome: " + encodeURIComponent(name) +
        "%0AE-mail: " + encodeURIComponent(email) +
        "%0AServiço: " + encodeURIComponent(String(data.get("servico") || "Não informado")) +
        "%0A%0A" + encodeURIComponent(message);

      window.open("https://wa.me/" + WHATSAPP + "?text=" + text, "_blank", "noopener");
      feedback.style.color = "";
      feedback.textContent = "Tudo certo! Abrimos o WhatsApp com sua mensagem pronta para envio.";
      form.reset();
    });
  }

  /* ---------- Detalhes dos projetos ---------- */
  document.querySelectorAll("[data-project-details]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var card = btn.closest(".project-card");
      var extra = card && card.querySelector("[data-project-extra]");
      if (!extra) return;
      var hidden = extra.hasAttribute("hidden");
      if (hidden) extra.removeAttribute("hidden");
      else extra.setAttribute("hidden", "");
      btn.textContent = hidden ? "Ocultar detalhes" : "Ver detalhes";
    });
  });
})();
