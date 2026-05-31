const header = document.querySelector("[data-header]");
const nav = document.querySelector("[data-nav]");
const navToggle = document.querySelector("[data-nav-toggle]");
const contactForm = document.querySelector("[data-contact-form]");
const formStatus = document.querySelector("[data-form-status]");
const bookingModal = document.querySelector("[data-booking-modal]");
const openBookingButton = document.querySelector("[data-open-booking]");
const closeBookingButton = document.querySelector("[data-close-booking]");
const bookingFrame = document.querySelector("[data-booking-frame]");
let bookingTrigger = null;

const setHeaderState = () => {
  const forceSolidHeader = header.hasAttribute("data-solid-header");
  header.classList.toggle("is-scrolled", forceSolidHeader || window.scrollY > 12);
};

if (header) {
  setHeaderState();
  window.addEventListener("scroll", setHeaderState, { passive: true });
}

if (navToggle && nav && header) {
  navToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
    header.classList.toggle("is-open", isOpen);
    document.body.classList.toggle("nav-open", isOpen);
  });
}

if (nav && navToggle && header) {
  nav.addEventListener("click", (event) => {
    if (!(event.target instanceof HTMLAnchorElement)) {
      return;
    }

    nav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    header.classList.remove("is-open");
    document.body.classList.remove("nav-open");
  });
}

if (contactForm && formStatus) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(contactForm);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const message = String(formData.get("message") || "").trim();
    const brand = contactForm.dataset.formBrand || "Enable IT";
    const recipient = contactForm.dataset.formEmail || "connect@enable-it.com.au";
    const subject = `${brand} enquiry from ${name || "website visitor"}`;
    const body = [
      `New enquiry from the ${brand} website`,
      "",
      `Name: ${name}`,
      `Email: ${email}`,
      "",
      "Message:",
      message
    ].join("\n");

    window.location.href = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    formStatus.textContent = `Your email app should open with the enquiry addressed to ${recipient}.`;
  });
}

const openBookingModal = () => {
  if (!bookingModal) {
    return;
  }

  bookingTrigger = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  bookingModal.classList.add("is-open");
  bookingModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("booking-open");

  if (bookingFrame instanceof HTMLIFrameElement && !bookingFrame.getAttribute("src")) {
    bookingFrame.src = bookingFrame.dataset.src || "";
  }

  closeBookingButton?.focus();
};

const closeBookingModal = () => {
  if (!bookingModal) {
    return;
  }

  bookingModal.classList.remove("is-open");
  bookingModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("booking-open");
  bookingTrigger?.focus();
};

if (openBookingButton && bookingModal && closeBookingButton) {
  openBookingButton.addEventListener("click", openBookingModal);
  closeBookingButton.addEventListener("click", closeBookingModal);

  bookingModal.addEventListener("click", (event) => {
    if (event.target === bookingModal) {
      closeBookingModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && bookingModal.classList.contains("is-open")) {
      closeBookingModal();
    }
  });
}
