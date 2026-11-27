// --- Perfil ---
const profileName = document.querySelector(".main__content_name");
const profileJob = document.querySelector(".main__content_job");
const editOpenButton = document.querySelector(".main__button_edit");
const addOpenButton = document.querySelector(".main__button_add");

// --- Popups ---
const popups = document.querySelectorAll(".popup");
const editPopup = document.querySelector(".popup_edit");
const addPopup = document.querySelector(".popup_add");
const imagePopup = document.querySelector(".popup_image");

// --- Formulario "Editar perfil" ---
const editForm = editPopup.querySelector(".form-edit");
const nameInput = editForm.querySelector(".popup__input_name");
const aboutInput = editForm.querySelector(".popup__input_about");

// --- Formulario "Nuevo lugar" ---
const addForm = addPopup.querySelector(".form-add");
const titleInput = addForm.querySelector(".popup__input_title");
const urlInput = addForm.querySelector(".popup__input_url");

// --- Popup de imagen ---
const imageElement = imagePopup.querySelector(".popup__image");
const imageCaption = imagePopup.querySelector(".popup__caption");

// --- Galería ---
const gallery = document.querySelector(".main__gallery");
const cardTemplate = document.querySelector("#card-template").content;

// Cierra el popup abierto al pulsar Esc
function handleEscClose(evt) {
  if (evt.key === "Escape") {
    const openedPopup = document.querySelector(".popup_opened");
    closePopup(openedPopup);
  }
}

// Abre un popup y empieza a escuchar la tecla Esc
function openPopup(popupElement) {
  popupElement.classList.add("popup_opened");
  document.addEventListener("keydown", handleEscClose);
}

// Cierra un popup y deja de escuchar la tecla Esc
function closePopup(popupElement) {
  popupElement.classList.remove("popup_opened");
  document.removeEventListener("keydown", handleEscClose);
}

// Cierra el popup al hacer clic en la superposición o en el botón de cerrar
function handlePopupMousedown(evt) {
  const popupElement = evt.currentTarget;
  const isOverlayClick =
    evt.target === popupElement || evt.target.classList.contains("popup__container");
  const isCloseButtonClick = evt.target.classList.contains("popup__button_close");

  if (isOverlayClick || isCloseButtonClick) {
    closePopup(popupElement);
  }
}

// Abre el popup de imagen ampliada
function openImagePopup(name, link) {
  imageElement.src = link;
  imageElement.alt = name;
  imageCaption.textContent = name;
  openPopup(imagePopup);
}

// Crea el elemento de una tarjeta a partir de sus datos
function getCardElement(name, link) {
  const cardElement = cardTemplate.querySelector(".main__gallery-card").cloneNode(true);
  const cardImage = cardElement.querySelector(".main__gallery-image");
  const cardTitle = cardElement.querySelector(".main__gallery-paragraph");
  const likeButton = cardElement.querySelector(".main__button_like");
  const deleteButton = cardElement.querySelector(".main__button_delete");

  cardImage.src = link;
  cardImage.alt = name;
  cardTitle.textContent = name;

  likeButton.addEventListener("click", () => {
    likeButton.classList.toggle("main__button_like_active");
  });

  deleteButton.addEventListener("click", () => {
    cardElement.remove();
  });

  cardImage.addEventListener("click", () => {
    openImagePopup(name, link);
  });

  return cardElement;
}

// Agrega las tarjetas iniciales a la galería
function renderInitialCards() {
  initialCards.forEach((card) => {
    gallery.append(getCardElement(card.name, card.link));
  });
}

// Abre el formulario "Editar perfil" con los datos actuales
function openEditPopup() {
  nameInput.value = profileName.textContent.trim();
  aboutInput.value = profileJob.textContent.trim();
  resetValidation(editForm, validationConfig);
  openPopup(editPopup);
}

// Abre el formulario "Nuevo lugar" vacío
function openAddPopup() {
  addForm.reset();
  resetValidation(addForm, validationConfig);
  openPopup(addPopup);
}

// Guarda los cambios del perfil
function handleProfileFormSubmit(evt) {
  evt.preventDefault();
  profileName.textContent = nameInput.value;
  profileJob.textContent = aboutInput.value;
  closePopup(editPopup);
}

// Agrega una tarjeta nueva al inicio de la galería
function handleAddFormSubmit(evt) {
  evt.preventDefault();
  gallery.prepend(getCardElement(titleInput.value, urlInput.value));
  closePopup(addPopup);
}

// --- Listeners ---
editOpenButton.addEventListener("click", openEditPopup);
addOpenButton.addEventListener("click", openAddPopup);
editForm.addEventListener("submit", handleProfileFormSubmit);
addForm.addEventListener("submit", handleAddFormSubmit);

popups.forEach((popupElement) => {
  popupElement.addEventListener("mousedown", handlePopupMousedown);
});

renderInitialCards();
