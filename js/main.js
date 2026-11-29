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

// Identidade visual e aprimoramentos da apresentação.
if (!document.querySelector('link[href="css/tech-enhancements.css"]')) {
  const enhancementStyles = document.createElement("link");
  enhancementStyles.rel = "stylesheet";
  enhancementStyles.href = "css/tech-enhancements.css";
  document.head.appendChild(enhancementStyles);
}

const oldName = "Ala Silva Santos";
const name = "Uallas Silva Santos";

function replaceTextContent(root) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach(node => {
    node.nodeValue = node.nodeValue.replaceAll(oldName, name);
    node.nodeValue = node.nodeValue.replace(/\bAla\b/g, "Uallas");
  });
}

replaceTextContent(document.body);
document.title = "Uallas Silva Santos | Desenvolvedor";
document.querySelector('meta[name="description"]')?.setAttribute("content", "Portfólio de Uallas Silva Santos, desenvolvedor de sistemas, aplicações web e soluções digitais.");
document.querySelector('meta[property="og:title"]')?.setAttribute("content", "Uallas Silva Santos | Desenvolvedor");
document.querySelector('meta[property="og:description"]')?.setAttribute("content", "Conheça projetos, habilidades e soluções digitais desenvolvidas por Uallas Silva Santos.");

const heroTitle = document.querySelector(".hero h1");
if (heroTitle) heroTitle.innerHTML = "Olá, eu sou Uallas.<br><em>Transformo ideias em soluções.</em>";

const artCore = document.querySelector(".art-core");
if (artCore) {
  const initials = artCore.querySelector("span");
  const fullName = artCore.querySelector("small");
  if (initials) initials.textContent = "US";
  if (fullName) fullName.textContent = "UALLAS SILVA SANTOS";
}

const brand = document.querySelector(".topbar .brand");
if (brand) brand.setAttribute("aria-label", "Uallas Silva Santos, início");

// Movimentos ilustrativos: entrada suave, destaque ao passar e paralaxe leve.
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const motionTargets = document.querySelectorAll(".section-heading, .intro-text, .timeline, .project-grid, .repo-grid, .testimonial-grid");

if (!prefersReducedMotion.matches && "IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -8%" });

  motionTargets.forEach(target => revealObserver.observe(target));
} else {
  motionTargets.forEach(target => target.classList.add("is-visible"));
}

const heroArt = document.querySelector(".hero-art");
if (heroArt && !prefersReducedMotion.matches && window.matchMedia("(pointer:fine)").matches) {
  heroArt.addEventListener("pointermove", event => {
    const rect = heroArt.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    heroArt.style.setProperty("--pointer-x", `${x * 10}px`);
    heroArt.style.setProperty("--pointer-y", `${y * 10}px`);
    const core = heroArt.querySelector(".art-core");
    if (core) core.style.transform = `translate3d(${x * 8}px, ${y * 8}px, 0)`;
  });

  heroArt.addEventListener("pointerleave", () => {
    const core = heroArt.querySelector(".art-core");
    if (core) core.style.transform = "translate3d(0,0,0)";
  });
}
