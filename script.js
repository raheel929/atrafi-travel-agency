const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
const languageToggle = document.getElementById("languageToggle");

menuToggle.addEventListener("click", () => {
  const open = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});

mainNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }
});

function setLanguage(language) {
  const isUrdu = language === "ur";
  document.body.classList.toggle("rtl", isUrdu);
  document.documentElement.lang = isUrdu ? "ur" : "en";
  document.querySelectorAll("[data-en][data-ur]").forEach((element) => {
    element.textContent = isUrdu ? element.dataset.ur : element.dataset.en;
  });
  languageToggle.textContent = isUrdu ? "English / EN" : "اردو / EN";
  try { localStorage.setItem("atrafi-language", language); } catch (_) {}
}

languageToggle.addEventListener("click", () => {
  const next = document.documentElement.lang === "ur" ? "en" : "ur";
  setLanguage(next);
});

try {
  const savedLanguage = localStorage.getItem("atrafi-language");
  if (savedLanguage === "ur") setLanguage("ur");
} catch (_) {}

document.getElementById("quickForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const destination = document.getElementById("quickDestination").value;
  const service = document.getElementById("quickService").value;
  const message = `Assalam o Alaikum, I would like to enquire about ${service} to ${destination}. Please share availability and the full cost.`;
  window.open(`https://wa.me/923259916676?text=${encodeURIComponent(message)}`, "_blank", "noopener");
});

document.getElementById("airportForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const place = document.getElementById("pickupPlace").value.trim();
  if (!place) {
    document.getElementById("pickupPlace").focus();
    return;
  }
  const airport = document.getElementById("airportDestination").value;
  const message = `Assalam o Alaikum, I need airport pick-up/drop. Pickup: ${place}. Airport: ${airport}. Please share the fare.`;
  window.open(`https://wa.me/923259916676?text=${encodeURIComponent(message)}`, "_blank", "noopener");
});

document.querySelectorAll(".faq-list details").forEach((details) => {
  details.addEventListener("toggle", () => {
    if (!details.open) return;
    document.querySelectorAll(".faq-list details").forEach((other) => {
      if (other !== details) other.open = false;
    });
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

if ("scrollRestoration" in history) history.scrollRestoration = "manual";
window.addEventListener("load", () => {
  if (!window.location.hash) {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }
});
