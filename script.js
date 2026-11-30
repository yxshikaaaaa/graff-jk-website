const jewelleryCards = document.querySelectorAll(".diamond-card");

const jewelleryModal = document.getElementById("jewelleryModal");
const modalImage = document.getElementById("modalImage");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
const modalClose = document.getElementById("modalClose");

// OPEN JEWELLERY POPUP
jewelleryCards.forEach(card => {
    card.addEventListener("click", () => {

        const image = card.querySelector("img");
        const title = card.querySelector("h3");
        const description = card.querySelector("p");

        modalImage.src = image.src;
        modalImage.alt = image.alt;
        modalTitle.textContent = title.textContent;
        modalDescription.textContent = description.textContent;

        jewelleryModal.style.display = "flex";
        document.body.style.overflow = "hidden";
    });
});

// CLOSE JEWELLERY POPUP
function closeJewelleryModal() {
    jewelleryModal.style.animation = "modalFadeOut 0.4s ease";

    setTimeout(() => {
        jewelleryModal.style.display = "none";
        document.body.style.overflow = "";
        jewelleryModal.style.animation = "";
    }, 400);
}

modalClose.addEventListener("click", closeJewelleryModal);

// CLOSE WHEN CLICKING OUTSIDE
jewelleryModal.addEventListener("click", event => {
    if (event.target === jewelleryModal) {
        closeJewelleryModal();
    }
});

// CLOSE WITH ESCAPE KEY
document.addEventListener("keydown", event => {
    if (event.key === "Escape" && jewelleryModal.style.display === "flex") {
        closeJewelleryModal();
    }
});
// CONTACT FORM
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    formMessage.textContent =
        "Thank you! Your enquiry has been received.";

    contactForm.reset();
});