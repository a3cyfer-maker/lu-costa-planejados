const config = window.LU_COSTA_CONFIG || {};
const configuredNumber = String(config.whatsappNumber || "");
const WHATSAPP_NUMBER = /^[1-9]\d{9,14}$/.test(configuredNumber) ? configuredNumber : "";
const META_PIXEL_ID = config.metaPixelId || "";

const header = document.querySelector("[data-header]");
const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector(".site-nav");
const leadForm = document.querySelector("#lead-form");
const formStatus = document.querySelector("#form-status");
const hero = document.querySelector(".hero");

const whatsappUrl = (message) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
document.querySelectorAll("[data-whatsapp]").forEach((link) => {
  if (WHATSAPP_NUMBER) link.href = whatsappUrl("Olá, Lu Costa. Quero falar sobre meu projeto de móveis planejados.");
});
leadForm.hidden = !WHATSAPP_NUMBER;
document.querySelector("#contact-unavailable").hidden = Boolean(WHATSAPP_NUMBER);

const safeUrl = (value, local = false) => {
  if (!value) return "";
  try {
    const url = new URL(value, window.location.href);
    return url.protocol === "https:" || (local && url.origin === window.location.origin) ? url.href : "";
  } catch { return ""; }
};
const signatureUrl = safeUrl(config.signatureImage, true);
if (signatureUrl) {
  const signature = document.createElement("img");
  signature.src = signatureUrl;
  signature.alt = "Assinatura de Lu Costa";
  signature.className = "signature";
  signature.loading = "lazy";
  document.querySelector("#signature-slot").append(signature);
}

const gallery = document.querySelector("#project-gallery");
(Array.isArray(config.projects) ? config.projects : []).forEach((project, index) => {
  const imageUrl = safeUrl(project.image, true);
  if (!imageUrl || !project.alt || !project.title) return;
  const figure = document.createElement("figure");
  figure.className = `project ${index === 0 ? "project-wide" : index === 1 ? "project-tall" : ""}`;
  figure.dataset.category = project.category || "Outros ambientes";
  const button = document.createElement("button");
  button.type = "button";
  button.className = "project-open";
  button.dataset.image = imageUrl;
  button.dataset.alt = project.alt;
  const img = document.createElement("img");
  img.src = imageUrl;
  img.alt = project.alt;
  img.width = project.width || 1200;
  img.height = project.height || 1600;
  img.loading = "lazy";
  const label = document.createElement("span");
  label.className = "project-label";
  const title = document.createElement("strong");
  title.textContent = project.title;
  const category = document.createElement("small");
  category.textContent = figure.dataset.category;
  label.append(title, category);
  button.append(img, label);
  figure.append(button);
  gallery.append(figure);
});
gallery.hidden = gallery.children.length === 0;
document.querySelector("#portfolio-empty").hidden = !gallery.hidden;

const businessUrl = safeUrl(config.googleBusinessUrl);
if (businessUrl) {
  const link = document.querySelector("#google-business-link");
  link.href = businessUrl;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.hidden = false;
}
const reviewsUrl = safeUrl(config.googleReviewsEmbedUrl);
if (reviewsUrl) {
  const widget = document.querySelector("#google-reviews");
  const iframe = document.createElement("iframe");
  iframe.src = reviewsUrl;
  iframe.title = "Avaliações reais de clientes da Lu Costa Planejados no Google";
  iframe.loading = "lazy";
  iframe.referrerPolicy = "strict-origin-when-cross-origin";
  widget.append(iframe);
  widget.hidden = false;
}

const track = (eventName, data = {}) => {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: eventName, ...data });
  if (typeof window.fbq === "function") window.fbq("trackCustom", eventName, data);
};

if (META_PIXEL_ID) {
  ((f, b, e, v, n, t, s) => {
    if (f.fbq) return;
    n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
    if (!f._fbq) f._fbq = n;
    n.push = n; n.loaded = true; n.version = "2.0"; n.queue = [];
    t = b.createElement(e); t.async = true; t.src = v;
    s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
  })(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
  window.fbq("init", META_PIXEL_ID);
  window.fbq("track", "PageView");
}

const setHeader = () => {
  header.classList.toggle("scrolled", window.scrollY > 32);
};
setHeader();
window.addEventListener("scroll", setHeader, { passive: true });

menuButton.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  nav.classList.toggle("open", !isOpen);
  document.body.classList.toggle("menu-open", !isOpen);
});

nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
  menuButton.setAttribute("aria-expanded", "false");
  nav.classList.remove("open");
  document.body.classList.remove("menu-open");
}));

document.querySelectorAll("[data-track]").forEach((link) => {
  link.addEventListener("click", () => track(link.hasAttribute("data-whatsapp") ? "contact_cta_click" : "portfolio_cta_click", { placement: link.dataset.track }));
});

const lightbox = document.querySelector("#lightbox");
const lightboxImage = lightbox.querySelector("img");
document.querySelectorAll(".project-open").forEach((button) => {
  button.addEventListener("click", () => {
    lightboxImage.src = button.dataset.image;
    lightboxImage.alt = button.dataset.alt;
    lightbox.showModal();
    track("portfolio_image_open", { image: button.dataset.image });
  });
});
lightbox.querySelector(".lightbox-close").addEventListener("click", () => lightbox.close());
lightbox.addEventListener("click", (event) => { if (event.target === lightbox) lightbox.close(); });

const params = new URLSearchParams(window.location.search);
const attribution = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"]
  .map((key) => [key, params.get(key)])
  .filter(([, value]) => value);

leadForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!WHATSAPP_NUMBER) {
    formStatus.textContent = "O atendimento pelo WhatsApp está temporariamente indisponível. Nenhuma solicitação foi enviada.";
    return;
  }
  leadForm.querySelectorAll("[aria-invalid]").forEach((field) => field.removeAttribute("aria-invalid"));
  if (!leadForm.checkValidity()) {
    [...leadForm.elements].filter((field) => !field.checkValidity()).forEach((field) => field.setAttribute("aria-invalid", "true"));
    leadForm.reportValidity();
    formStatus.textContent = "Revise os campos indicados para continuar.";
    return;
  }

  const data = new FormData(leadForm);
  const lines = [
    "Olá, Lu Costa. Gostaria de conversar sobre um projeto de móveis planejados.",
    "",
    `Nome: ${data.get("nome")}`,
    `WhatsApp: ${data.get("telefone")}`,
    `Cidade: ${data.get("cidade")}`,
    `Ambiente: ${data.get("ambiente")}`,
    `Investimento previsto: ${data.get("investimento")}`,
    `Sobre o projeto: ${data.get("mensagem") || "Não informado"}`,
  ];
  if (attribution.length) lines.push("", `Origem: ${attribution.map(([key, value]) => `${key}=${value}`).join(" | ")}`);
  const message = lines.join("\n");

  track("whatsapp_handoff", { placement: "lead_form" });
  window.location.href = whatsappUrl(message);
});

document.querySelector("#year").textContent = new Date().getFullYear();
