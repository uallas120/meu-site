const menuToggle = document.getElementById("menuToggle");
const quickLinks = document.getElementById("quickLinks");
const toast = document.getElementById("toast");
const year = document.getElementById("year");

const WHATSAPP_LINK = "https://wa.me/qr/QWMOE57TSJV5I1?s=v";

if (year) year.textContent = new Date().getFullYear();

function setMenu(open) {
  if (!menuToggle || !quickLinks) return;
  quickLinks.classList.toggle("open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
}

if (menuToggle && quickLinks) {
  menuToggle.addEventListener("click", () => {
    setMenu(menuToggle.getAttribute("aria-expanded") !== "true");
  });

  quickLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => setMenu(false));
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      setMenu(false);
      menuToggle.focus();
    }
  });

  document.addEventListener("click", event => {
    if (!event.target.closest(".quick-menu")) setMenu(false);
  });
}

const sections = [...document.querySelectorAll("main section[id]")];
const menuLinks = [...document.querySelectorAll(".quick-links a")];

if ("IntersectionObserver" in window && sections.length) {
  const observer = new IntersectionObserver(entries => {
    const visible = entries.find(entry => entry.isIntersecting);
    if (!visible) return;
    menuLinks.forEach(link => {
      const current = link.getAttribute("href") === `#${visible.target.id}`;
      if (current) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
  }, { rootMargin: "-35% 0px -55% 0px", threshold: 0 });
  sections.forEach(section => observer.observe(section));
}

// Links de WhatsApp usam o QR configurado pelo usuário.
document.querySelectorAll(".service-contact").forEach(link => {
  link.href = WHATSAPP_LINK;
  link.target = "_blank";
  link.rel = "noopener";
});

function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 3200);
}
