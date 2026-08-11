const modal = document.querySelector("#project-modal");
const modalImage = document.querySelector("#modal-image");
const modalTitle = document.querySelector("#modal-title");
const modalCategory = document.querySelector("#modal-category");
const modalDescription = document.querySelector("#modal-description");

document.querySelectorAll(".project-card").forEach(card => {
  card.addEventListener("click", () => {
    modalTitle.textContent = card.dataset.title;
    modalCategory.textContent = card.dataset.category;
    modalDescription.textContent = card.dataset.description;
    modalImage.src = card.dataset.image;
    modalImage.alt = card.dataset.title;
    modal.showModal();
  });
});

document.querySelector(".modal-close").addEventListener("click", () => modal.close());

modal.addEventListener("click", event => {
  const rect = modal.getBoundingClientRect();
  const inside = event.clientX >= rect.left && event.clientX <= rect.right &&
                 event.clientY >= rect.top && event.clientY <= rect.bottom;
  if (!inside) modal.close();
});
