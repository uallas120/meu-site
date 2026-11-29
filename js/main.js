const menuToggle = document.getElementById("menuToggle");
const quickLinks = document.getElementById("quickLinks");
const toast = document.getElementById("toast");

menuToggle.addEventListener("click", () => {
  const isOpen = quickLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
});

quickLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    quickLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

// Mensagens demonstrativas. O link QR fornecido não permite anexar texto pré-preenchido.
// Quando houver um número no formato internacional, basta configurar WHATSAPP_PHONE.
const WHATSAPP_QR = "https://wa.me/qr/QWMOE57TSJV5I1?s=v";
const WHATSAPP_PHONE = ""; // Exemplo: 5511999999999 (DDI + DDD + número, somente dígitos)

document.querySelectorAll(".service-contact").forEach(link => {
  const service = link.dataset.service;
  const message = `Olá! Tenho interesse no serviço de ${service} da Uali Tech. Gostaria de saber mais.`;
  if (WHATSAPP_PHONE) {
    link.href = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
    link.target = "_blank";
    link.rel = "noopener";
  } else {
    link.href = WHATSAPP_QR;
    link.target = "_blank";
    link.rel = "noopener";
    link.addEventListener("click", () => {
      // Mantém o link QR funcional e deixa a mensagem pronta para copiar.
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(message).then(() => showToast("Mensagem de exemplo copiada. Cole-a na conversa do WhatsApp."));
      } else {
        showToast("Ao abrir o WhatsApp, envie uma mensagem sobre: " + service);
      }
    });
  }
});

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 3200);
}
