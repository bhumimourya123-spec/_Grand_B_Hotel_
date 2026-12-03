// Grand B Hotel website interactions
const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

document.querySelector("#year").textContent = new Date().getFullYear();

// Change this to the hotel's WhatsApp number, including country code, digits only.
// Example format: 919876543210. Do not include +, spaces or hyphens.
const HOTEL_WHATSAPP_NUMBER = "ADD_HOTEL_WHATSAPP_NUMBER";

document.querySelectorAll("[data-enquiry]").forEach(button => {
  button.addEventListener("click", () => {
    const type = document.querySelector('select[name="type"]');
    if (type) type.value = button.dataset.enquiry;
  });
});

const form = document.querySelector("#enquiryForm");
const error = document.querySelector("#formError");
form.addEventListener("submit", event => {
  event.preventDefault();
  error.textContent = "";
  if (!form.reportValidity()) return;

  if (!/^[0-9]{10,15}$/.test(HOTEL_WHATSAPP_NUMBER)) {
    error.textContent = "The hotel WhatsApp number has not been configured yet. Please add it in script.js before using this form.";
    return;
  }

  const data = new FormData(form);
  const message = [
    "Hello Grand B Hotel, I would like to make an enquiry.",
    "",
    `Name: ${data.get("name")}`,
    `Mobile: ${data.get("phone")}`,
    `Email: ${data.get("email") || "Not provided"}`,
    `Enquiry type: ${data.get("type")}`,
    `Message: ${data.get("message")}`
  ].join("\n");

  const url = `https://wa.me/${HOTEL_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
});
