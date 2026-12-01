document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  const toggle = document.querySelector(".menu-toggle");
  const nav = document.getElementById("main-nav");

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(isOpen));
      toggle.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Abrir menu");
      });
    });
  }

  const form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const nome = String(data.get("nome") || "").trim();
      const empresa = String(data.get("empresa") || "").trim();
      const email = String(data.get("email") || "").trim();
      const telefone = String(data.get("telefone") || "").trim();
      const area = String(data.get("area") || "").trim();
      const mensagem = String(data.get("mensagem") || "").trim();

      const subject = encodeURIComponent(`[TOQUICK] Contato — ${area || "Consultoria"}`);
      const bodyLines = [
        `Nome: ${nome}`,
        empresa ? `Empresa: ${empresa}` : null,
        `E-mail: ${email}`,
        telefone ? `Telefone / WhatsApp: ${telefone}` : null,
        `Área de interesse: ${area}`,
        "",
        "Mensagem:",
        mensagem
      ].filter(Boolean);

      const body = encodeURIComponent(bodyLines.join("\n"));
      window.location.href = `mailto:cristiano@toquick.com.br?subject=${subject}&body=${body}`;
    });
  }
});
