// Array de tarjetas iniciales
const initialCards = [
  { name: 'California', link: './images/card__image-california.webp' },
  { name: 'Chicago',    link: './images/card__image-chicago.webp' },
  { name: 'Las Vegas',  link: './images/card__image-lasvegas.webp' },
  { name: 'New York',   link: './images/card__image-newyork.webp' },
  { name: 'Orlando',    link: './images/card__image-orlando.webp' },
  { name: 'Washington', link: './images/card__image-washington.webp' }
];


// Selección del contenedor de tarjetas
const gallery = document.querySelector('.main__gallery');


// Función para crear una tarjeta

function createCard(data) {
  const cardElement = document.createElement('div');
  cardElement.classList.add('main__gallery-card');

  cardElement.innerHTML = `
    <img class="main__gallery-image" src="${data.link}" alt="${data.name}">
     <button
      type="button"
      class="main__button main__button_delete"
      aria-label="Eliminar tarjeta"
      title="Eliminar"
    >🗑️</button>
    <div class="main__gallery-content">
      <p class="main__gallery-paragraph">${data.name}</p>
      <button type="button" class="main__button main__button_like"></button>
    </div>
  `;

   // activar Like
  const likeButton = cardElement.querySelector('.main__button_like');
  likeButton.addEventListener('click', () => {
    likeButton.classList.toggle('main__button_like_active');
  });

  // Eliminar: remover la tarjeta del DOM
  const deleteButton = cardElement.querySelector('.main__button_delete');
  deleteButton.addEventListener('click', () => {
    cardElement.remove();
  });

   // Ampliar imagen al clic
  const img = cardElement.querySelector('.main__gallery-image');
  img.addEventListener('click', () => {
    openImagePopup(data.name, data.link);
  });


  return cardElement;
}

// Render inicial
function renderInitialCards() {
  // Limpia (por si acaso) y agrega todas las tarjetas
  gallery.innerHTML = '';
  initialCards.forEach((item) => {
    const card = createCard(item);
    gallery.append(card);
  });
}

renderInitialCards();



// Seleccionar elementos para popup de imagen

const imagePopup = document.querySelector('.popup_image');
const imageCloseButton = imagePopup.querySelector('.popup__button_close');
const imageTag = imagePopup.querySelector('.popup__image');
const imageCaption = imagePopup.querySelector('.popup__caption');

// Helpers genéricos
function openPopup(popupEl) {
  popupEl.classList.add('popup_opened');
}
function closePopup(popupEl) {
  popupEl.classList.remove('popup_opened');
}

// Abrir imagen
function openImagePopup(name, link) {
  imageTag.src = link;
  imageTag.alt = name;
  imageCaption.textContent = name;
  openPopup(imagePopup);
}

// Cerrar imagen por botón
imageCloseButton.addEventListener('click', () => closePopup(imagePopup));

////////


// Botón para abrir popup de nueva tarjeta (el de "+")
const addOpenButton = document.querySelector('.main__button_add');

// Popup y formulario de "nueva tarjeta"
const addPopup = document.querySelector('.popup_add');
const addCloseButton = addPopup.querySelector('.popup__button_close');
const addForm = addPopup.querySelector('.form-add');

// Inputs del formulario de "nueva tarjeta"
const titleInput = addForm.querySelector('.popup__input_title');
const urlInput   = addForm.querySelector('.popup__input_url');

// Abrir/cerrar popup de "nueva tarjeta"
function openAddPopup() {
  addPopup.classList.add('popup_opened');
}

function closeAddPopup() {
  addPopup.classList.remove('popup_opened');
}

// Listeners del popup "Añadir tarjeta"
addOpenButton.addEventListener('click', openAddPopup);
addCloseButton.addEventListener('click', closeAddPopup);
addForm.addEventListener('submit', handleAddFormSubmit);



// Controlador de envío del formulario "Añadir tarjeta"
function handleAddFormSubmit(evt) {
  evt.preventDefault();

  const newCardData = {
    name: titleInput.value,
    link: urlInput.value
  };

  const card = createCard(newCardData);
  // Insertar al inicio de la galería
  gallery.prepend(card);

  // Reset y cerrar
  addForm.reset();
  closeAddPopup();
}


// Cerrar por ESC cualquier popup abierto
document.addEventListener('keydown', (evt) => {
  if (evt.key === 'Escape') {
    const opened = document.querySelector('.popup_opened');
    if (opened) {
      opened.classList.remove('popup_opened');
    }
  }
});

// Cerrar por clic fuera del contenido (overlay)
document.querySelectorAll('.popup').forEach((popupEl) => {
  popupEl.addEventListener('mousedown', (evt) => {
    // Si haces clic directamente en el overlay (no dentro del container/form)
    if (evt.target === popupEl) {
      popupEl.classList.remove('popup_opened');
    }
  });
});
