// Elementos del perfil
const profileName = document.querySelector('.main__content_name');
const profileJob  = document.querySelector('.main__content_job');

// Botón que abre el popup de editar
const editOpenButton = document.querySelector('.main__button_edit');

// Formulario de edición
const formEdit = document.querySelector('.form-edit');

// Inputs del formulario de edición
const nameInput  = document.querySelector('.popup__input_name');
const aboutInput = document.querySelector('.popup__input_about');

// Popup de edición (buscado de forma robusta a partir del form)
const editPopup = formEdit.closest('.popup');
// Botón de cerrar del popup de edición
const editCloseButton = editPopup.querySelector('.popup__button_close');

// --- Funciones ---

function openEditPopup() {
  // Pre-cargar valores actuales del perfil
  nameInput.value  = profileName.textContent.trim();
  aboutInput.value = profileJob.textContent.trim();
  editPopup.classList.add('popup_opened');
}

function closeEditPopup() {
  editPopup.classList.remove('popup_opened');
}

// Controlador de envío del formulario "Editar perfil"
function handleProfileFormSubmit(evt) {
  evt.preventDefault();
  profileName.textContent = nameInput.value;
  profileJob.textContent  = aboutInput.value;
  closeEditPopup();
}

// --- Listeners ---

editOpenButton.addEventListener('click', openEditPopup);
editCloseButton.addEventListener('click', closeEditPopup);
formEdit.addEventListener('submit', handleProfileFormSubmit);
