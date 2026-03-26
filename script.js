const ctaButton = document.getElementById("ctaButton");
const message = document.getElementById("message");
const menuToggle = document.getElementById("menuToggle");
const siteNav = document.getElementById("siteNav");

if (menuToggle && siteNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

if (ctaButton && message) {
  ctaButton.addEventListener("click", () => {
    message.textContent =
      "Thanks for reaching out to Gemtech. Our team will connect with you for your panel or automation requirement.";
  });
}

document.querySelectorAll("[data-scroll-target]").forEach((button) => {
  button.addEventListener("click", () => {
    const targetId = button.getAttribute("data-scroll-target");
    const direction = button.getAttribute("data-scroll-direction");
    const target = targetId ? document.getElementById(targetId) : null;

    if (!target) {
      return;
    }

    const firstCard = target.querySelector(":scope > *");
    const cardWidth = firstCard ? firstCard.getBoundingClientRect().width : 280;
    const gap = 18;
    const delta = cardWidth + gap;

    target.scrollBy({
      left: direction === "prev" ? -delta : delta,
      behavior: "smooth",
    });
  });
});

const partnerDeck = document.getElementById("partnerDeck");
const partnerDeckNavButtons = document.querySelectorAll("[data-partner-deck-nav]");

if (partnerDeck && partnerDeckNavButtons.length > 0) {
  const partnerDeckCards = [...partnerDeck.querySelectorAll(".partner-deck-card")];
  let activePartnerIndex = Math.min(1, partnerDeckCards.length - 1);
  let partnerDeckAutoplay = null;

  const getWrappedPartnerIndex = (index) => {
    const length = partnerDeckCards.length;
    return ((index % length) + length) % length;
  };

  const syncPartnerDeck = () => {
    if (partnerDeckCards.length === 0) {
      return;
    }

    const previousIndex = getWrappedPartnerIndex(activePartnerIndex - 1);
    const nextIndex = getWrappedPartnerIndex(activePartnerIndex + 1);

    partnerDeckCards.forEach((card, index) => {
      card.classList.remove("is-active", "is-prev", "is-next", "is-hidden");

      if (index === activePartnerIndex) {
        card.classList.add("is-active");
        card.removeAttribute("aria-hidden");
      } else if (index === previousIndex) {
        card.classList.add("is-prev");
        card.setAttribute("aria-hidden", "true");
      } else if (index === nextIndex) {
        card.classList.add("is-next");
        card.setAttribute("aria-hidden", "true");
      } else {
        card.classList.add("is-hidden");
        card.setAttribute("aria-hidden", "true");
      }
    });
  };

  const movePartnerDeck = (direction) => {
    activePartnerIndex = getWrappedPartnerIndex(
      activePartnerIndex + (direction === "prev" ? -1 : 1),
    );
    syncPartnerDeck();
  };

  const stopPartnerDeckAutoplay = () => {
    if (partnerDeckAutoplay) {
      window.clearInterval(partnerDeckAutoplay);
      partnerDeckAutoplay = null;
    }
  };

  const startPartnerDeckAutoplay = () => {
    if (window.innerWidth <= 900 || partnerDeckCards.length < 2) {
      return;
    }

    stopPartnerDeckAutoplay();
    partnerDeckAutoplay = window.setInterval(() => {
      movePartnerDeck("next");
    }, 3200);
  };

  partnerDeckNavButtons.forEach((button) => {
    button.addEventListener("click", () => {
      movePartnerDeck(button.getAttribute("data-partner-deck-nav"));
      startPartnerDeckAutoplay();
    });
  });

  partnerDeck.addEventListener("mouseenter", stopPartnerDeckAutoplay);
  partnerDeck.addEventListener("mouseleave", startPartnerDeckAutoplay);
  partnerDeck.addEventListener("focusin", stopPartnerDeckAutoplay);
  partnerDeck.addEventListener("focusout", startPartnerDeckAutoplay);

  window.addEventListener("resize", startPartnerDeckAutoplay);

  syncPartnerDeck();
  startPartnerDeckAutoplay();
}

const certificatePreviewImages = document.querySelectorAll(".certificate-preview img");

if (certificatePreviewImages.length > 0 && window.matchMedia("(min-width: 981px)").matches) {
  const popup = document.createElement("div");
  popup.className = "certificate-hover-popup";

  const popupImage = document.createElement("img");
  const popupLabel = document.createElement("span");

  popup.append(popupImage, popupLabel);
  document.body.appendChild(popup);

  const setPopupPosition = (event) => {
    const offset = 24;
    const popupRect = popup.getBoundingClientRect();
    let left = event.clientX + offset;
    let top = event.clientY - 20;

    if (left + popupRect.width > window.innerWidth - 16) {
      left = event.clientX - popupRect.width - offset;
    }

    if (top + popupRect.height > window.innerHeight - 16) {
      top = window.innerHeight - popupRect.height - 16;
    }

    if (top < 16) {
      top = 16;
    }

    popup.style.left = `${left}px`;
    popup.style.top = `${top}px`;
  };

  certificatePreviewImages.forEach((image) => {
    const label =
      image.closest(".certificate-card")?.querySelector("h3")?.textContent?.trim() ||
      image.alt ||
      "Certificate Preview";

    image.addEventListener("mouseenter", (event) => {
      popupImage.src = image.src;
      popupImage.alt = image.alt;
      popupLabel.textContent = label;
      popup.classList.add("is-visible");
      setPopupPosition(event);
    });

    image.addEventListener("mousemove", (event) => {
      setPopupPosition(event);
    });

    image.addEventListener("mouseleave", () => {
      popup.classList.remove("is-visible");
    });
  });
}
